"use client";

import { useMemo, useState } from "react";

const TONES = [
  "lime", "lime", "lime", "lime", "lime", "lime", "lime", "lime",
  "gold", "gold", "gold",
  "sage", "sage", "sage",
  "violet", "violet", "violet",
  "clay",
];
const TOTAL = 48;

function makeCells(seed: number): Array<string | null> {
  let s = (seed * 2654435761) >>> 0;
  const rnd = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const idx = Array.from({ length: TOTAL }, (_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  const cells: Array<string | null> = Array(TOTAL).fill(null);
  TONES.forEach((tone, k) => {
    cells[idx[k]] = tone;
  });
  return cells;
}

export function BlockGrid() {
  const [build, setBuild] = useState(1);
  const cells = useMemo(() => makeCells(build), [build]);

  return (
    <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
      <div aria-hidden="true" className="grid grid-cols-8 gap-2">
        {cells.map((tone, i) => (
          <div
            key={i}
            className="cell aspect-square rounded-lg"
            style={tone ? { background: `var(--${tone})` } : { boxShadow: "inset 0 0 0 1px var(--line)" }}
          />
        ))}
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs leading-4 text-ink-muted">
          build #{String(build).padStart(3, "0")} · {TONES.length} of {TOTAL} blocks placed
        </span>
        <button type="button" className="sl-btn sl-btn-ghost" onClick={() => setBuild((b) => b + 1)}>
          Rebuild
        </button>
      </div>
    </div>
  );
}
