import { GlowCard } from "@/registry/sprints/glow-card/glow-card";

export function GlowCardDemo() {
  return (
    <GlowCard className="w-full max-w-sm">
      <p className="m-0 font-mono text-xs text-zinc-400">hover me</p>
      <h3 className="mt-2 mb-1 text-xl font-semibold text-zinc-50">Glow Card</h3>
      <p className="m-0 text-sm leading-6 text-zinc-400">
        The light follows your cursor. One component, zero dependencies.
      </p>
    </GlowCard>
  );
}
