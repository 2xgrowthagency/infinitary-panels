import type { PanelProps } from "@infinitary/contracts";
import { metrics, periods, readingKey, searchPath } from "./periods";
import type { Snapshot } from "./periods";

type Store = PanelProps["store"];
type Integrations = PanelProps["integrations"];
type State = Snapshot & { session: string; asked: boolean };
const minute = 60_000;
const key = "score";
const empty = (source: string): State => ({
  source, session: crypto.randomUUID(), readings: {}, problem: "access", asked: false,
});

async function identity(integrations: Integrations) {
  const matches = (await integrations.list()).filter(row => row.id === "github");
  // A missing sign-in invalidates the session. Startup health and transient
  // roster errors only hide it until the host can verify the binding again.
  if (!matches.length) return null;
  if (matches.length !== 1) return undefined;
  const row = matches[0];
  if (row.health === "needs_reauth") return null;
  if (row.held || row.paused) return undefined;
  if (row.health !== "ok") throw new Error("GitHub connection unverified");
  if (typeof row.connection !== "string" || !row.connection ||
      typeof row.account !== "string" || !/^[a-z0-9][a-z0-9-]{0,38}$/i.test(row.account) ||
      !Array.isArray(row.actions)) return undefined;
  const rule = row.actions.find(action => action.name === "read")?.rule;
  if (rule !== "allow" && rule !== "ask") return undefined;
  // The local binding must change on both reconnection and account switch,
  // without keeping the login or the connection name in the snapshot.
  const bytes = new TextEncoder().encode(JSON.stringify([row.connection, row.account, rule]));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const source = Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2, "0")).join("");
  return {source, rule, author: row.account};
}

function nextSearch(state: State, author: string) {
  const now = Date.now();
  const groups = periods(new Date(now));
  // Fill all current summaries before history; a completed period has a
  // different key from its live counterpart and needs its own final count.
  const current = groups.map(group => group[0]);
  const past = groups.flatMap(group => group.slice(1));
  const readings: Snapshot["readings"] = {};
  let next: {id: string; path: string} | undefined;
  for (const ranges of [current, past]) {
    for (const metric of metrics) {
      for (const range of ranges) {
        const id = readingKey(metric, range);
        const cached = state.readings[id];
        if (cached && cached.at <= now) readings[id] = cached;
        const lifetime = range.end === null ? 5 * minute : 24 * 60 * minute;
        if (!next && (!readings[id] || now - cached.at >= lifetime)) {
          next = {id, path: searchPath(range, author, metric)};
        }
      }
    }
  }
  return next && {...next, readings};
}

// The profile store serializes operations, not get/set pairs. Publish a unique
// claim first: two simultaneous contenders see each other or the later one
// sees the winner. Count by the store clock, not a remote window’s clock.
// Keep seven claims for 62s, with a 1s dispatch deadline. The eighth search
// is reserved for the host running an earlier approval when the user clicks.
async function reserve(store: Store) {
  const start = Date.now();
  const prefix = "slot:";
  const id = prefix + crypto.randomUUID();
  await store.set(id, true);
  const slots = await store.list(prefix);
  const own = slots.find(slot => slot.key === id);
  if (!own) return;
  const recent = slots.filter(slot => own.updatedAt - slot.updatedAt < 62_000);
  if (recent.length > 7 || recent.some(slot => slot.key !== id && own.updatedAt - slot.updatedAt < 2000)) {
    await store.delete(id);
    return;
  }
  for (const slot of slots) {
    if (!recent.includes(slot)) await store.delete(slot.key);
  }
  return start;
}

function parse(text: string) {
  const answer = JSON.parse(text);
  const limited = answer.status === 429 || answer.rateLimit?.remaining === 0 || answer.retryAfterSeconds > 0;
  const revoked = answer.status === 401 || (answer.status === 403 && !limited);
  const until = limited ? Math.max(Date.now() + minute,
    Date.parse(answer.rateLimit?.resetAt) || 0,
    Date.now() + (Number(answer.retryAfterSeconds) || 0) * 1000) : 0;
  const total = answer.body?.total_count;
  const count = answer.status === 200 && answer.ok === true &&
    answer.body?.incomplete_results === false && Number.isSafeInteger(total) && total >= 0
    ? total as number : null;
  return {count, until, revoked};
}

export function watchScorecard(store: Store, integrations: Integrations, show: (score: Snapshot) => void) {
  let stopped = false;
  let busy = false;
  let revision = 0;
  let wakeAt = 0;
  const read = async () => await store.get(key) as State | undefined;

  async function refresh(state: State, user: NonNullable<Awaited<ReturnType<typeof identity>>>) {
    if (state.asked || stopped || Date.now() < wakeAt) return;
    const search = nextSearch(state, user.author);
    if (!search || stopped) return;
    const retry = Number(await store.get("retry"));
    if (retry > Date.now()) {
      wakeAt = retry;
      return;
    }
    const start = await reserve(store);
    if (start === undefined) {
      wakeAt = Date.now() + 10_000;
      return;
    }
    if (stopped || (await read())?.session !== state.session) return;
    if ((await identity(integrations))?.source !== state.source || stopped ||
        Date.now() < start || Date.now() - start > 1000) return;
    let count: number | null = null;
    let until = 0;
    let denied = false;
    let revoked = false;
    try {
      const answer = await integrations.call("github", "read", {method: "GET", path: search.path});
      denied = Boolean(answer.refused);
      if (!denied) ({count, until, revoked} = parse(answer.text));
    } catch {
      // A transport failure or a non-JSON envelope is not a zero.
      count = null;
    }
    if (stopped) return;
    if (until || (count === null && user.rule === "allow")) {
      await store.set("retry", Math.max(until, Date.now() + minute));
    }
    if ((await identity(integrations))?.source !== state.source || stopped) return;
    const latest = await read();
    if (stopped || latest?.session !== state.session) return;
    if (denied || revoked || user.rule === "ask") {
      // The host runs a kept approval separately. A one-time approval cannot
      // authorize polling; wait for a rule change instead of asking in a loop.
      await store.set(key, {...empty(state.source), asked: user.rule === "ask"});
      return;
    }
    const readings = {...latest.readings};
    for (const id of Object.keys(readings)) {
      if (!(id in search.readings) && readings[id].at < start) delete readings[id];
    }
    if (count === null) delete readings[search.id];
    else readings[search.id] = {count, at: Date.now()};
    await store.set(key, {...latest, readings, problem: count === null ? "unavailable" : null});
  }

  // Check the roster independently of slow searches. Never paint a saved
  // snapshot, including its rail summary, before verifying its binding.
  async function sync() {
    const turn = ++revision;
    const current = () => !stopped && turn === revision;
    try {
      const saved = await read();
      const user = await identity(integrations);
      if (!current()) return;
      if (user === undefined) {
        show(empty(""));
        return;
      }
      const source = user?.source ?? "";
      if (saved?.source !== source) {
        const next = empty(source);
        if (user?.rule === "allow") next.problem = null;
        show(next);
        await store.set(key, next);
        return;
      }
      show(saved);
      if (user && !busy) {
        busy = true;
        try { await refresh(saved, user); } finally { busy = false; }
      }
    } catch {
      if (current()) show({source: "", readings: {}, problem: "unavailable"});
    }
  }
  const unsubscribe = store.subscribe(changed => { if (changed === key) void sync(); });
  const timer = setInterval(sync, 3000 + Math.random() * 500);
  void sync();
  return () => { stopped = true; clearInterval(timer); unsubscribe(); };
}
