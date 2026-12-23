"use client";

import { useState } from "react";
import { AnimatedButton } from "@/registry/sprints/animated-button/animated-button";
import { useDebounce } from "@/registry/sprints/use-debounce/use-debounce";

function Panel({
  label,
  value,
  onChange,
  requests,
  tone,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  requests: number;
  tone: "bad" | "good";
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-zinc-900 p-4">
      <p className="m-0 font-mono text-xs text-zinc-400">{label}</p>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search…"
        className="w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-indigo-500"
      />
      <p className={`m-0 text-2xl font-semibold tabular-nums ${tone === "bad" ? "text-red-400" : "text-lime-300"}`}>
        {requests} {requests === 1 ? "request" : "requests"}
      </p>
    </div>
  );
}

export function UseDebounceDemo() {
  const [before, setBefore] = useState("");
  const [beforeCount, setBeforeCount] = useState(0);

  const [after, setAfter] = useState("");
  const [afterCount, setAfterCount] = useState(0);
  const debounced = useDebounce(after);

  // Count a "request" only when the debounced value changes (and isn't empty)
  const [lastSent, setLastSent] = useState(debounced);
  if (debounced !== lastSent) {
    setLastSent(debounced);
    if (debounced) setAfterCount((c) => c + 1);
  }

  const reset = () => {
    setBefore("");
    setBeforeCount(0);
    setAfter("");
    setAfterCount(0);
  };

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-6">
      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
        <Panel
          label="Before"
          value={before}
          onChange={(v) => {
            setBefore(v);
            setBeforeCount((c) => c + 1);
          }}
          requests={beforeCount}
          tone="bad"
        />
        <Panel label="After · useDebounce" value={after} onChange={setAfter} requests={afterCount} tone="good" />
      </div>
      <AnimatedButton onClick={reset}>Reset</AnimatedButton>
    </div>
  );
}
