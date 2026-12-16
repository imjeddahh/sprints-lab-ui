"use client";

import * as React from "react";

export function useToast() {
  const [msg, setMsg] = React.useState<React.ReactNode>(null);

  const show = (text: React.ReactNode) => {
    setMsg(text);
    setTimeout(() => setMsg(null), 2000);
  };

  const toast = msg && (
    <div className="fixed top-6 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-white/15 bg-zinc-800 px-4 py-3 text-white shadow-lg shadow-black/40">
      {msg}
    </div>
  );

  return { show, toast };
}
