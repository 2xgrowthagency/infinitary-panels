import { useEffect, useState } from "react";
import type { PanelProps, PanelQuotaProvider, PanelQuotaSnapshot } from "@infinitary/contracts";
import { Empty, MicroLabel, QuotaMicroMeter } from "@infinitary/ui";
import { clockPercent, lastChecked, readingAge, resetTime, windowHeading, windowOrder } from "./windows";
import styles from "./usage.css";

function Account({ account, now }: { account: PanelQuotaProvider; now: number }) {
  const { label, accountLabel, windows, stale, detail, status } = account;
  const accountName = accountLabel !== label ? accountLabel : undefined;
  const name = accountName ? `${label} · ${accountName}` : label;
  const fallback = status === "auth_required" ? "Sign in again to see usage."
    : status === "not_measured" ? "No usage reading for this account." : "Usage not available yet.";
  return (
    <section aria-label={name} className="su-account">
      <div className="su-heading">
        <MicroLabel>{label}</MicroLabel>
        {accountName && <span>{accountName}</span>}
      </div>
      {windows.length === 0 && <Empty>{detail || fallback}</Empty>}
      {[...windows].sort((a, b) => windowOrder(a) - windowOrder(b)).map(window => {
        const reset = resetTime(window, now);
        const heading = windowHeading(window);
        return (
          <div key={window.id} className="su-window">
            {heading.models && <span className="su-models">{heading.models}</span>}
            <QuotaMicroMeter
              label={heading.label}
              percentRemaining={window.percentRemaining}
              pace={window.pace}
              clockPercent={stale ? undefined : clockPercent(window, now)}
              resetText={[heading.models, reset.full].filter(Boolean).join(" · ") || undefined}
              stale={stale}
              style={{
                display: "grid",
                gridTemplateColumns: "61px minmax(0, 1fr) 32px",
                columnGap: "var(--space-1)",
              }}
            />
            <span className="su-time">{reset.short}</span>
          </div>
        );
      })}
      {stale && <span className="su-age">{readingAge(account.measuredAt, now)}</span>}
    </section>
  );
}

export default function Panel({ reads, rail }: PanelProps) {
  const [snapshot, setSnapshot] = useState<PanelQuotaSnapshot>(null);
  const [now, setNow] = useState(Date.now);
  useEffect(() => reads.subscribe("quota.snapshot", setSnapshot), [reads]);
  useEffect(() => {
    // Only the local clock moves; the app pushes all new readings.
    const timer = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  const accounts = snapshot?.providers ?? [];
  const count = accounts.length;
  const low = accounts.filter(a => !a.stale && a.windows.some(w =>
    w.percentRemaining != null && w.percentRemaining <= 10)).length;
  useEffect(() => {
    rail?.show(count > 0, "No subscription readings yet");
    rail?.summarize(count === 0 ? null : [
      ...(low ? [{ text: `${low} low`, strong: true }] : []),
      { text: `${count} account${count === 1 ? "" : "s"}` },
    ]);
  }, [rail, count, low]);

  if (!count) return null;
  return (
    <div className="su-list">
      <style>{styles}</style>
      {accounts.some(a => a.windows.length > 0) && (
        <div className="su-columns"><span>Allowance left</span><span>Resets</span></div>
      )}
      {accounts.map((account, i) => (
        <Account key={`${account.provider}-${i}`} account={account} now={now} />
      ))}
      <div className="su-columns">
        <span>Last checked</span>
        <span className="su-time">{lastChecked(snapshot?.fetchedAt, now)}</span>
      </div>
    </div>
  );
}
