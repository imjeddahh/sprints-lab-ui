import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/code-block";
import { ProjectCard } from "@/components/brand";
import { DEMOS, USAGE } from "@/demos";
import { getItem, getItems, getSource, installCommand, sourceUrl } from "@/lib/registry";

export function generateStaticParams() {
  return getItems().map((item) => ({ slug: item.name }));
}

export async function generateMetadata({ params }: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) return {};
  return { title: item.title, description: item.description };
}

export default async function ComponentPage({ params }: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) notFound();

  const Demo = DEMOS[item.name];
  const related = getItems()
    .filter((i) => i.name !== item.name)
    .slice(0, 3);

  return (
    <article className="flex flex-col gap-12 pt-8 pb-24">
      <div className="flex flex-col gap-4">
        <Link href="/components" className="nav-link font-mono text-xs">
          ← All components
        </Link>
        <h1 className="m-0 font-display text-[clamp(40px,5vw,64px)] leading-none font-bold tracking-[-0.03em]">
          {item.title}
        </h1>
        <p className="m-0 max-w-[36em] text-lg leading-7 text-ink-muted">{item.description}</p>
      </div>

      {/* Live demo */}
      <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-line bg-[#0f1312] p-8">
        {Demo ? <Demo /> : null}
      </div>

      {/* Install */}
      <section className="flex flex-col gap-4">
        <h2 className="m-0 font-display text-[28px] leading-[34px] font-semibold">Install</h2>
        <CodeBlock label="terminal" code={installCommand(item)} />
        <p className="m-0 text-sm text-ink-muted">Or copy the component into your project:</p>
        <CodeBlock label={item.files[0].path.split("/").pop()} code={getSource(item)} />
      </section>

      {/* Usage */}
      {USAGE[item.name] ? (
        <section className="flex flex-col gap-4">
          <h2 className="m-0 font-display text-[28px] leading-[34px] font-semibold">Usage</h2>
          <CodeBlock label="usage" code={USAGE[item.name]} />
        </section>
      ) : null}

      <div className="flex flex-wrap gap-6 text-[15px]">
        <a href={sourceUrl(item)} target="_blank" rel="noreferrer" className="nav-link">
          View source on GitHub →
        </a>
      </div>

      {related.length ? (
        <section className="flex flex-col gap-4 border-t border-line pt-12">
          <h2 className="m-0 font-display text-[28px] leading-[34px] font-semibold">More components</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4">
            {related.map((r) => (
              <ProjectCard
                key={r.name}
                compact
                href={`/components/${r.name}`}
                title={r.title}
                description={r.description}
              />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
