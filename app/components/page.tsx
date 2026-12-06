import type { Metadata } from "next";
import { ProjectCard } from "@/components/brand";
import { getItems } from "@/lib/registry";

export const metadata: Metadata = {
  title: "Free React components",
  description: "Animated React + Tailwind components from SPRINTS Lab Shorts. Copy the code or install with the shadcn CLI.",
};

export default function ComponentsPage() {
  const items = getItems();

  return (
    <section className="flex flex-col gap-10 pt-12 pb-24">
      <div className="flex flex-col gap-4">
        <span className="font-mono text-xs text-ink-muted">{items.length} components · free · MIT</span>
        <h1 className="m-0 font-display text-[clamp(40px,5vw,64px)] leading-none font-bold tracking-[-0.03em]">
          Free components
        </h1>
        <p className="m-0 max-w-[36em] text-lg leading-7 text-ink-muted">
          Every component comes from one of our Shorts. Open one to play with the demo, copy the code, or install it
          with one command.
        </p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4">
        {items.map((c) => (
          <ProjectCard
            key={c.name}
            href={`/components/${c.name}`}
            meta={c.categories.join(" · ")}
            title={c.title}
            description={c.description}
          />
        ))}
      </div>
    </section>
  );
}
