export const views = [
  { label: "Today", unit: "Daily", length: 7 },
  { label: "This week", unit: "Weekly", length: 5 },
  { label: "This month", unit: "Monthly", length: 6 },
];

export const metrics = [
  { id: "prs-closed", label: "PRs closed", noun: "PRs", singular: "PR", kind: "pr", event: "closed" },
  { id: "issues-opened", label: "Issues opened", noun: "issues", singular: "issue", kind: "issue", event: "created" },
  { id: "issues-closed", label: "Issues closed", noun: "issues", singular: "issue", kind: "issue", event: "closed" },
] as const;
export type Metric = typeof metrics[number];
// Metric-specific keys prevent old creation counts from appearing as closures.
export const readingKey = (metric: Metric, period: Period) => `${metric.id}:${period.key}`;

export type Period = { start: number; end: number | null; key: string };
export type Reading = { count: number; at: number };
export type Snapshot = {
  source: string;
  readings: Record<string, Reading>;
  problem: "access" | "unavailable" | null;
};

// Calendar arithmetic, not 24-hour offsets: a local day can be 23 or 25 hours.
// Periods run newest first, starting at local midnight. Weeks start on Monday.
export function periods(now: Date): Period[][] {
  const y = now.getFullYear(), m = now.getMonth(), d = now.getDate();
  const monday = d - (now.getDay() + 6) % 7;
  const starts = [
    (i: number) => new Date(y, m, d - i),
    (i: number) => new Date(y, m, monday - 7 * i),
    (i: number) => new Date(y, m - i, 1),
  ];
  return starts.map((startOf, view) => Array.from({ length: views[view].length }, (_, i) => {
    const start = startOf(i).getTime();
    const end = i === 0 ? null : startOf(i - 1).getTime();
    return { start, end, key: `${start}:${end ?? "now"}` };
  }));
}

export function searchPath(period: Period, author: string, metric: Metric) {
  const stamp = (at: number) => new Date(at).toISOString().replace(".000Z", "Z");
  // Search ranges include both endpoints; GitHub records events to the second.
  const range = period.end === null
    ? `>=${stamp(period.start)}`
    : `${stamp(period.start)}..${stamp(period.end - 1000)}`;
  // Keep the authored scope; closed includes merged and unmerged PRs.
  const query = `is:${metric.kind} author:${author} ${metric.event}:${range}`;
  return `/search/issues?q=${encodeURIComponent(query)}&per_page=1`;
}
