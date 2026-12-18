import type { ComponentType } from "react";
import { AnimatedButtonDemo } from "./animated-button";
import { GlowCardDemo } from "./glow-card";
import { SkeletonDemo } from "./skeleton";
import { StatCounterDemo } from "./stat-counter";
import { ToastDemo } from "./toast";

export const DEMOS: Record<string, ComponentType> = {
  "animated-button": AnimatedButtonDemo,
  "glow-card": GlowCardDemo,
  skeleton: SkeletonDemo,
  "stat-counter": StatCounterDemo,
  toast: ToastDemo,
};

export const USAGE: Record<string, string> = {
  "animated-button": `import { AnimatedButton } from "@/components/animated-button";

<AnimatedButton>Get started</AnimatedButton>`,
  "glow-card": `import { GlowCard } from "@/components/glow-card";

<GlowCard>
  <h3>Glow Card</h3>
  <p>Move your cursor over me.</p>
</GlowCard>`,
  skeleton: `import { Skeleton } from "@/components/skeleton";

<div className="flex items-center gap-4">
  <Skeleton className="h-12 w-12 rounded-full" />
  <div className="space-y-2">
    <Skeleton className="h-4 w-40" />
    <Skeleton className="h-4 w-64" />
  </div>
</div>`,
  toast: `import { useToast } from "@/components/toast";

export function SaveButton() {
  const { show, toast } = useToast();

  return (
    <>
      <button onClick={() => show("Saved ✓")}>Save</button>
      {toast}
    </>
  );
}`,  "stat-counter": `import { useCountUp } from "@/components/stat-counter";

export function Stat() {
  const n = useCountUp(12480);

  return <p>{n.toLocaleString()}</p>;
}`,
};
