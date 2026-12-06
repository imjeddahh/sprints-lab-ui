"use client";

import * as React from "react";

export function GlowCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <div
      onMouseMove={onMove}
      className={`rounded-2xl border border-white/10 p-6 ${className}`}
      style={{
        background:
          "radial-gradient(300px circle at var(--x, 50%) var(--y, 50%), rgba(197, 243, 107, 0.18), transparent 70%), #18181b",
      }}
    >
      {children}
    </div>
  );
}
