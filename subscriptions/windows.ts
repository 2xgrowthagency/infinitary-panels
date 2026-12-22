import type { PanelQuotaWindow } from "@infinitary/contracts";

const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });
const day = new Intl.DateTimeFormat("en-US", { weekday: "short" });
const date = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
const fullDate = new Intl.DateTimeFormat("en-US", {
  weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
});

export function windowLabel(window: PanelQuotaWindow) {
  // Keep qualifiers on provider-specific windows, e.g. weekly by model.
  const label = window.label.trim();
  if (/^5[ -]?h(?:(?:ou)?rs?)?$/i.test(label) ||
      (window.windowSeconds === 18000 && /^session$/i.test(label))) return "5 hr";
  if (/^(weekly|week|7[ -]?d(ays?)?)$/i.test(label)) return "Weekly";
  return label.replace(/ weekly$/i, " 7d");
}

// Model lists change independently of the window. Keep every name out of the narrow meter column.
export function windowHeading(window: PanelQuotaWindow) {
  const label = windowLabel(window);
  const weekly = /^weekly\s*\((.+)\)$/i.exec(label);
  if (weekly) return { label: "Weekly", models: weekly[1] };
  return { label: label.replace(/^product\s+(\d+)$/i, "Prod. $1") };
}

export function windowOrder(window: PanelQuotaWindow) {
  const label = windowLabel(window);
  return label === "5 hr" ? 0 : label === "Weekly" ? 1 : 2;
}

export function resetTime(window: PanelQuotaWindow, now: number) {
  const at = window.resetsAtMs;
  if (at == null || !Number.isFinite(at)) {
    const text = window.resetText?.trim();
    return { short: text?.replace(/^resets?\s+/i, "") || "–", full: text };
  }
  const today = new Date(at).toDateString() === new Date(now).toDateString();
  const prefix = at >= now && at - now < 7 * 86400000 ? day.format(at) : date.format(at);
  const short = today ? time.format(at) : `${prefix} ${time.format(at)}`;
  return { short, full: `Resets ${fullDate.format(at)}` };
}

function validTime(at: number | undefined): at is number {
  return at != null && at > 0 && Number.isFinite(new Date(at).getTime());
}

// fetchedAt dates the shared check, not the readings carried over from earlier checks.
export function lastChecked(fetchedAt: number | undefined, now: number) {
  if (!validTime(fetchedAt)) return "Unavailable";
  const today = new Date(fetchedAt).toDateString() === new Date(now).toDateString();
  return today ? time.format(fetchedAt) : `${date.format(fetchedAt)} ${time.format(fetchedAt)}`;
}

export function readingAge(measuredAt: number | undefined, now: number) {
  if (!validTime(measuredAt)) return "Stale · age unknown";
  const minutes = Math.max(0, Math.floor((now - measuredAt) / 60000));
  if (!minutes) return "As of less than 1m ago";
  if (minutes < 60) return `As of ${minutes}m ago`;
  if (minutes < 1440) return `As of ${Math.floor(minutes / 60)}h ago`;
  return `As of ${Math.floor(minutes / 1440)}d ago`;
}

export function clockPercent(window: PanelQuotaWindow, now: number) {
  if (!window.pace || window.pace === "unknown" || !window.windowSeconds ||
      window.resetsAtMs == null || window.percentRemaining == null) return undefined;
  return 100 * (window.resetsAtMs - now) / (window.windowSeconds * 1000);
}
