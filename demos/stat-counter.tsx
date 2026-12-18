"use client";

import { useState } from "react";
import { AnimatedButton } from "@/registry/sprints/animated-button/animated-button";
import { useCountUp } from "@/registry/sprints/stat-counter/stat-counter";

const STATS = [
  { label: "Users", end: 12480, suffix: "" },
  { label: "Uptime", end: 98, suffix: "%" },
  { label: "Projects", end: 340, suffix: "" },
];

function StatCard({ label, end, suffix }: (typeof STATS)[number]) {
  const n = useCountUp(end, 1200);

  return (
    <div className="rounded-xl border border-white/10 bg-zinc-900 px-5 py-4">
      <p className="m-0 font-mono text-xs text-zinc-400">{label}</p>
      <p className="m-0 mt-1 text-3xl font-semibold tabular-nums text-zinc-50">
        {n.toLocaleString("en-US")}
        {suffix}
      </p>
    </div>
  );
}

export function StatCounterDemo() {
  const [run, setRun] = useState(0);

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-6">
      <div key={run} className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
        {STATS.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>
      <AnimatedButton onClick={() => setRun((r) => r + 1)}>Replay</AnimatedButton>
    </div>
  );
}
