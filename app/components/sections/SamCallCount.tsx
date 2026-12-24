"use client";

import { useEffect, useState } from "react";

const countFormat = new Intl.NumberFormat("en-US");

export function SamCallCount({ snapshot }: { snapshot: string }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCount() {
      try {
        const response = await fetch("/api/sam-call-count", {
          signal: controller.signal,
        });

        if (response.ok) {
          const { count } = await response.json();
          if (!controller.signal.aborted) setCount(count);
        }
      } catch {
        // The dated snapshot is already visible.
      }
    }

    void loadCount();
    return () => controller.abort();
  }, []);

  return (
    <span aria-live="polite">
      {count === null
        ? snapshot
        : `${countFormat.format(count)} ${count === 1 ? "call" : "calls"} logged · live from Sam’s dashboard`}
    </span>
  );
}
