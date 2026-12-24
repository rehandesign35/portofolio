"use client";

import { useEffect, useState } from "react";

type CallMetrics = {
  count: number;
  qualificationRate: number;
  bookingRate: number;
  averageDurationSeconds: number | null;
};

const snapshot: CallMetrics = {
  count: 59,
  qualificationRate: 6 / 59,
  bookingRate: 2 / 59,
  averageDurationSeconds: 164,
};
const countFormat = new Intl.NumberFormat("en-US");
const rateFormat = new Intl.NumberFormat("en-US", { style: "percent" });

function formatDuration(seconds: number | null) {
  if (seconds === null) return "Unavailable";
  const minutes = Math.floor(seconds / 60);
  return minutes ? `${minutes}m ${seconds % 60}s` : `${seconds}s`;
}

export function SamCallMetrics() {
  const [liveMetrics, setLiveMetrics] = useState<CallMetrics | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadMetrics() {
      try {
        const response = await fetch("/api/sam-call-count", {
          signal: controller.signal,
        });

        if (response.ok) {
          const metrics: CallMetrics = await response.json();
          if (!controller.signal.aborted) setLiveMetrics(metrics);
        }
      } catch {
        // The dated snapshot is already visible.
      }
    }

    void loadMetrics();
    return () => controller.abort();
  }, []);

  const metrics = liveMetrics ?? snapshot;
  const rows = [
    { label: "Total calls", value: countFormat.format(metrics.count) },
    { label: "Qualification rate", value: rateFormat.format(metrics.qualificationRate) },
    {
      label: "Booking rate",
      value: rateFormat.format(metrics.bookingRate),
      note: "Test bookings use stubbed calendar slots.",
    },
    { label: "Average call duration", value: formatDuration(metrics.averageDurationSeconds) },
  ];

  return (
    <div className="mt-5 border-t border-surface-border pt-5" aria-live="polite">
      <p className="font-mono text-sm leading-relaxed text-accent">
        {liveMetrics ? "Live from Sam’s dashboard" : "Demo snapshot · September 4, 2026"}
      </p>
      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        {rows.map(({ label, value, note }) => (
          <div key={label}>
            <dt className="text-xs leading-snug text-text-muted">{label}</dt>
            <dd className="mt-1">
              <span className="font-mono text-sm font-medium text-text-primary">{value}</span>
              {note && <span className="mt-1 block text-xs leading-snug text-text-muted">{note}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
