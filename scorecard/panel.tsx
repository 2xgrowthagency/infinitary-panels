import { watchScorecard } from "./refresh";
import type { PanelProps } from "@infinitary/contracts";
import { Empty, focusWithRing } from "@infinitary/ui";
import { useEffect, useRef, useState } from "react";
import { metrics, periods, readingKey, views } from "./periods";
import type { Metric, Period, Snapshot } from "./periods";
import styles from "./scorecard.css";

const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short" });
const month = new Intl.DateTimeFormat("en-US", { month: "short" });
const clock = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
const display = (n: number | undefined) => n === undefined ? "–" : n < 10000 ? String(n) : compact.format(n);

function History({ ranges, index, readings, metric }: {
  ranges: Period[];
  index: number;
  readings: Snapshot["readings"];
  metric: Metric;
}) {
  const maximum = Math.max(1, ...ranges.map(p => readings[readingKey(metric, p)]?.count ?? 0));
  return (
    <div className="sc-plot" role="list" aria-label={`${views[index].unit} ${metric.label.toLowerCase()}`}
      style={{ gridTemplateColumns: `repeat(${ranges.length}, minmax(0, 1fr))` }}>
      {ranges.slice().reverse().map(range => {
        const { key, start, end } = range;
        const count = readings[readingKey(metric, range)]?.count;
        const date = (index === 2 ? month : shortDate).format(start);
        const period = index === 1 ? `Week of ${date}` : date;
        const label = `${period}, ${new Date(start).getFullYear()}: ${count ?? "unknown"} ${count === 1 ? metric.singular : metric.noun} ${metric.event === "created" ? "opened" : "closed"}${end ? "" : " so far"}`;
        return (
          <div role="listitem" key={key} className="sc-column" title={label} aria-label={label}>
            <span>{display(count)}</span>
            <span className="sc-track">
              <span className="sc-bar" style={{ height: count ? `${100 * count / maximum}%` : 0 }} />
            </span>
            <span>{index === 0 ? weekday.format(start) : date}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function Scorecard({ store, integrations, asks, rail }: PanelProps) {
  const [snapshot, setSnapshot] = useState<Snapshot>();
  const [now, setNow] = useState(() => new Date());
  const [active, setActive] = useState(0);
  const [metricIndex, setMetricIndex] = useState(0);
  const metric = metrics[metricIndex];
  const pages = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);

  useEffect(() => watchScorecard(store, integrations, score => {
    setNow(new Date());
    setSnapshot(score);
  }), [store, integrations]);

  useEffect(() => asks.onFocus(() => {
    const tab = tabs.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
    if (tab) focusWithRing(tab);
  }), [asks]);

  const groups = periods(now);
  const readings = snapshot?.readings ?? {};
  const current = groups.map(group => readings[readingKey(metric, group[0])]);
  const today = current[0]?.count, week = current[1]?.count, thisMonth = current[2]?.count;
  const asOf = Math.min(...current.filter(Boolean).map(value => value.at));
  const stale = Boolean(snapshot?.problem) || now.getTime() - asOf > 10 * 60_000;
  const problem = snapshot?.problem === "access" ? "GitHub access needed" : "GitHub counts unavailable";

  useEffect(() => {
    const parts = [];
    if (today) parts.push({ text: `${display(today)} ${metric.label.toLowerCase()} today` });
    if (week) parts.push({ text: `${display(week)}${parts.length ? "" : ` ${metric.label.toLowerCase()}`} this week` });
    if (thisMonth && parts.length < 2) parts.push({ text: `${display(thisMonth)}${parts.length ? "" : ` ${metric.label.toLowerCase()}`} this month` });
    rail?.summarize(!stale && parts.length ? parts : null);
  }, [rail, today, week, thisMonth, stale, metric]);

  function select(index: number, focus = false) {
    const strip = pages.current;
    if (strip) strip.scrollLeft = strip.clientWidth * index;
    setActive(index);
    const tab = tabs.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[index];
    if (focus && tab) focusWithRing(tab);
  }

  return (
    <div className="scorecard">
      <style>{styles}</style>
      <div className="sc-caption">
        <button type="button" className="sc-metric"
          aria-label={`${metric.label}. Show ${metrics[(metricIndex + 1) % metrics.length].label.toLowerCase()}`}
          title={`Authored by you · Next: ${metrics[(metricIndex + 1) % metrics.length].label}`}
          onClick={() => setMetricIndex((metricIndex + 1) % metrics.length)}>
          {metric.label}<span aria-hidden="true"> · ›</span>
        </button>
        {Number.isFinite(asOf) && (
          <time title="Last GitHub count" dateTime={new Date(asOf).toISOString()}>
            {stale ? "As of " : ""}{new Date(asOf).toDateString() !== now.toDateString() ? shortDate.format(asOf) : clock.format(asOf)}
          </time>
        )}
      </div>
      <div ref={tabs} role="tablist" aria-label={`${metric.label} history`}>
        {views.map(({ label, unit }, i) => (
          <button type="button" role="tab" key={unit} id={`sc-tab-${i}`} aria-controls={`sc-view-${i}`}
            aria-selected={active === i} tabIndex={active === i ? 0 : -1}
            title={`${unit} ${metric.label.toLowerCase()}${i === 1 ? " · Weeks start Monday" : ""}`}
            onClick={() => select(i)}
            onKeyDown={event => {
              const keys: Record<string, number> = { ArrowLeft: (i + 2) % 3, ArrowRight: (i + 1) % 3, Home: 0, End: 2 };
              const target = keys[event.key];
              if (target !== undefined) { event.preventDefault(); select(target, true); }
            }}>
            {label}<span className="sc-number">{display(current[i]?.count)}</span>
          </button>
        ))}
      </div>
      <div ref={pages} className="sc-pages" onScroll={event => {
        const strip = event.currentTarget;
        if (strip.clientWidth) setActive(Math.round(strip.scrollLeft / strip.clientWidth));
      }}>
        {groups.map((ranges, i) => (
          <div key={i} className="sc-page" role="tabpanel" id={`sc-view-${i}`}
            aria-labelledby={`sc-tab-${i}`} aria-hidden={i !== active}>
            {ranges.some(range => readings[readingKey(metric, range)])
              ? <History ranges={ranges} index={i} readings={readings} metric={metric} />
              : <Empty>{snapshot?.problem ? problem : "Waiting for GitHub counts"}</Empty>}
          </div>
        ))}
      </div>
    </div>
  );
}
