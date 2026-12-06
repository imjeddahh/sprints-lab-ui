import { Button } from "@/components/brand";

export default function NotFound() {
  return (
    <section className="flex flex-col items-start gap-6 py-24">
      <span className="font-mono text-xs text-ink-muted">404</span>
      <h1 className="m-0 font-display text-[clamp(40px,5vw,64px)] leading-none font-bold tracking-[-0.03em]">
        This experiment didn&apos;t make it.
      </h1>
      <p className="m-0 text-lg leading-7 text-ink-muted">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Button variant="primary" href="/components">
        Browse components
      </Button>
    </section>
  );
}
