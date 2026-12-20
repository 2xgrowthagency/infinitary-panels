import type { PanelComputerResources, PanelProps } from "@infinitary/contracts";
import { Empty, IconButton, StatusDot, focusWithRing } from "@infinitary/ui";
import { useEffect, useRef, useState } from "react";
import styles from "./panel.css";
import { displayLabel, selectedIndex } from "./computers";

type Computers = PanelComputerResources["computers"];

const unavailable = {
  missing: "Waiting for a reading",
  stale: "No recent reading",
  "out-of-reach": "Computer out of reach",
  unsupported: "Usage not supported",
  unavailable: "Reading unavailable",
  invalid: "Reading unavailable",
  timeout: "Reading timed out",
};

function gib(bytes: number) {
  const amount = bytes / 1024 ** 3;
  return amount > 0 && amount < 0.05 ? "<0.1" : String(Math.round(amount * 10) / 10);
}

function Meter({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="usage" role="meter" aria-label={`${label} used`} aria-valuenow={value} aria-valuemax={100}>
      <span>{label}</span>
      <div className="track"><div className="fill" style={{ width: `${value}%`, background: color }} /></div>
      <span className="value">{value}%</span>
    </div>
  );
}

export default function Panel({ reads, rail, asks }: PanelProps) {
  const [computers, setComputers] = useState<Computers>([]);
  const [selected, select] = useState<string | null>(null);
  const nextButton = useRef<HTMLButtonElement>(null);

  useEffect(() => reads.subscribe("computers.resources", data => setComputers(data.computers)), [reads]);
  useEffect(() => asks.onFocus(() => {
    if (nextButton.current) focusWithRing(nextButton.current);
  }), [asks]);

  const count = computers.length;
  const index = selectedIndex(computers, selected);
  const current = computers[index];
  const currentId = current?.computerId ?? null;
  // Adopt the fallback ID on removal so the next reorder cannot switch machines again.
  useEffect(() => select(currentId), [currentId]);

  const label = current && displayLabel(current);
  const reading = current?.reading;
  const message = reading?.status === "unknown" ? unavailable[reading.reason] : undefined;
  const sample = reading?.status === "fresh" ? reading : undefined;
  const cpu = sample && Math.round((1 - sample.observation.cpu.idleFraction) * 100);
  const busy = cpu != null && cpu >= 90;
  const memory = sample?.observation.memory;
  const used = sample?.memoryUsedBytes;
  const total = memory?.totalBytes;
  const ram = total != null && total > 0 && used != null && used >= 0 && used <= total
    ? Math.round(100 * used / total) : undefined;
  const pressure = memory?.memoryPressure;
  const alert = pressure === "critical" ? "danger" : pressure === "warning" ? "warn" : undefined;

  useEffect(() => rail?.show(count > 0), [rail, count]);
  useEffect(() => {
    if (label == null) return rail?.summarize(null);
    const computer = { text: label.slice(0, 32), onRest: true };
    rail?.summarize(message ? [{ text: message }, computer] : [
      { text: `CPU ${cpu}%`, strong: busy },
      { text: ram == null ? "RAM unavailable" : `RAM ${ram}%`, strong: !!alert },
      computer,
    ]);
  }, [rail, label, message, cpu, ram, busy, alert]);

  if (!current) return null;
  const previous = computers[(index + count - 1) % count];
  const next = computers[(index + 1) % count];

  return (
    <div className="cpu-and-ram">
      <style>{styles}</style>
      <div className="machine">
        <span className="machine-name" aria-live="polite" title={label}>{label}</span>
        {count > 1 && (
          <div className="pager" onKeyDown={event => {
            if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            event.stopPropagation();
            select(event.key === "ArrowLeft" ? previous.computerId : next.computerId);
          }}>
            <IconButton size={28} label={`Previous computer: ${displayLabel(previous)}`} onClick={() => select(previous.computerId)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
            </IconButton>
            <span>{index + 1}/{count}</span>
            <IconButton ref={nextButton} size={28} label={`Next computer: ${displayLabel(next)}`} onClick={() => select(next.computerId)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
            </IconButton>
          </div>
        )}
      </div>
      {message ? <Empty>{message}</Empty> : <>
        {cpu != null && <Meter label="CPU" value={cpu} color={busy ? "var(--warn)" : "var(--accent)"} />}
        {ram != null && total != null && used != null ? <>
          <Meter label="RAM" value={ram} color={alert ? `var(--${alert})` : "var(--fg-2)"} />
          <div className="details">
            <span><span className="amount">{gib(used)} / {gib(total)} GiB</span> used</span>
            <span><span className="amount">{gib(total - used)} GiB</span> free</span>
          </div>
        </> : <Empty>RAM unavailable</Empty>}
        {pressure && <div className="details">
          <span>Memory pressure</span>
          <span className="pressure">
            {alert && <StatusDot tone={alert} label={pressure} nativeTitle={false} />}
            {pressure[0].toUpperCase() + pressure.slice(1)}
          </span>
        </div>}
      </>}
    </div>
  );
}
