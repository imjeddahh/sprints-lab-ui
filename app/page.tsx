import { BlockGrid } from "@/components/block-grid";
import { Button, ProjectCard } from "@/components/brand";
import { EXPERIMENTS, PROJECTS, SERVICES } from "@/lib/content";
import { getItems } from "@/lib/registry";
import { SITE } from "@/lib/site";

const h2 = "m-0 font-display text-[44px] leading-[48px] font-bold tracking-[-0.02em]";
const section = "border-t border-line py-16 sm:py-24";

export default function HomePage() {
  const components = getItems();

  return (
    <>
      {/* Hero */}
      <section className="flex flex-wrap items-center gap-14 pt-12 pb-16 sm:pt-[72px] sm:pb-24">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-7">
          <h1 className="m-0 font-display text-[clamp(44px,6.2vw,80px)] leading-[0.95] font-bold tracking-[-0.035em]">
            Build weird things. Make cool stuff.
          </h1>
          <p className="m-0 max-w-[34em] text-lg leading-7 text-ink-muted">
            SPRINTS Lab is an independent digital product studio. We explore ideas, experiment with technology, and
            build digital products that make life a little more interesting.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" size="lg" href="/components">
              Explore components
            </Button>
            <Button size="lg" href="/#contact">
              Get in touch
            </Button>
          </div>
        </div>
        <BlockGrid />
      </section>

      {/* What we do */}
      <section className={`flex flex-wrap gap-12 ${section}`}>
        <h2 className={`flex-[1_1_260px] ${h2}`}>What we do</h2>
        <div className="flex min-w-0 flex-[2_1_560px] flex-col">
          {SERVICES.map((s) => (
            <div key={s.title} className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-line py-6">
              <h3 className="m-0 flex-[0_0_240px] font-display text-[22px] leading-7 font-semibold">{s.title}</h3>
              <p className="m-0 flex-[1_1_260px] text-base leading-[26px] text-ink-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Free components */}
      <section id="components" className={`flex flex-col gap-10 ${section}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div className="flex flex-col gap-3">
            <h2 className={h2}>Free components</h2>
            <p className="m-0 max-w-[34em] text-lg leading-7 text-ink-muted">
              Animated React + Tailwind components from our Shorts. Copy the code or install with one command.
            </p>
          </div>
          <Button variant="ghost" href="/components">
            All components
          </Button>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4">
          {components.map((c) => (
            <ProjectCard
              key={c.name}
              compact
              href={`/components/${c.name}`}
              meta={`npx shadcn add · ${c.categories[0]}`}
              title={c.title}
              description={c.description}
            />
          ))}
        </div>
      </section>

      {/* Selected projects */}
      <section id="projects" className={`flex flex-col gap-10 ${section}`}>
        <h2 className={h2}>Selected projects</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-6">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </section>

      {/* Experiments (shown once there are some) */}
      {EXPERIMENTS.length > 0 ? (
        <section id="experiments" className={`flex flex-col gap-10 ${section}`}>
          <div className="flex flex-col gap-3">
            <h2 className={h2}>Experiments</h2>
            <p className="m-0 max-w-[34em] text-lg leading-7 text-ink-muted">
              Small projects, prototypes and things we found along the way. Some work. Some don&apos;t. All of them
              taught us something.
            </p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4">
            {EXPERIMENTS.map((p) => (
              <ProjectCard key={p.title} compact {...p} />
            ))}
          </div>
        </section>
      ) : null}

      {/* About */}
      <section id="about" className={`flex flex-wrap gap-12 ${section}`}>
        <h2 className={`flex-[1_1_260px] ${h2}`}>About</h2>
        <div className="flex min-w-0 flex-[2_1_560px] flex-col gap-4 text-lg leading-[30px]">
          <p className="m-0 max-w-[36em]">
            SPRINTS Lab is an independent digital product studio exploring software, technology, AI, creative
            experiments and everything in between.
          </p>
          <p className="m-0 max-w-[36em] text-ink-muted">
            We build things because we&apos;re curious. We turn curiosity into experiments, and experiments into
            products.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="flex flex-col gap-6 border-t border-line py-20 sm:py-28">
        <p className="m-0 text-lg leading-7 text-ink-muted">Got a weird idea? Let&apos;s build it.</p>
        <a
          href={`mailto:${SITE.email}`}
          className="font-display text-[clamp(32px,6vw,72px)] leading-none font-bold tracking-[-0.03em] text-ink underline decoration-brand-lime decoration-[6px] underline-offset-[10px] [overflow-wrap:anywhere]"
        >
          {SITE.email}
        </a>
      </section>
    </>
  );
}
