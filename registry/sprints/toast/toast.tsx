"use client";

import * as React from "react";

export function useToast() {
  const [msg, setMsg] = React.useState<React.ReactNode>(null);

  const show = (text: React.ReactNode) => {
    setMsg(text);
    setTimeout(() => setMsg(null), 2000);
  };

  const toast = msg && (
    <div className="fixed bottom-6 right-6 rounded-lg bg-zinc-900 px-4 py-3 text-white shadow-lg">
      {msg}
    </div>
  );

  return { show, toast };
}
