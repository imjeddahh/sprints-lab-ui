"use client";

import { useEffect, useState } from "react";

export function useCountUp(end: number, ms = 1000) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let start: number | undefined;
    let id: number;
    const step = (t: number) => {
      start ??= t;
      const p = Math.min((t - start) / ms, 1);
      setN(Math.round(end * p));
      if (p < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [end, ms]);
  return n;
}
