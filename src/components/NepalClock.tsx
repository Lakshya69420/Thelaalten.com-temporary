import { useEffect, useState } from "react";

import { formatNepalDateTime, type NepalDateTime } from "@/lib/nepal-time";

export function NepalClock() {
  const [now, setNow] = useState<NepalDateTime | null>(null);

  useEffect(() => {
    const tick = () => setNow(formatNepalDateTime(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div data-testid="nepal-clock" className="min-w-0 leading-none text-strip-foreground">
      <p className="font-mono text-xs font-bold tabular-nums tracking-wide sm:text-base">
        {now?.hours ?? "--"}
        <span className="clock-colon text-primary-bright">:</span>
        {now?.minutes ?? "--"}
        <span className="clock-colon text-primary-bright">:</span>
        {now?.seconds ?? "--"}
        <span className="ml-1 align-middle text-[0.5rem] font-medium tracking-widest text-muted-foreground sm:text-[0.6rem]">
          NPT
        </span>
      </p>
      <p className="mt-1 min-h-[1em] truncate text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:text-[0.65rem]">
        {now?.date ?? ""}
      </p>
    </div>
  );
}
