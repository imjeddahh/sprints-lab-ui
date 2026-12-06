import { Wordmark } from "./brand";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 pb-10 text-sm leading-5 text-ink-muted">
      <div className="flex flex-wrap items-center gap-4">
        <Wordmark size={18} />
        <span>Build. Experiment. Evolve.</span>
      </div>
      <nav aria-label="Elsewhere" className="flex flex-wrap gap-5">
        <a href={SITE.youtube} className="nav-link" target="_blank" rel="noreferrer">
          YouTube @sprintslab
        </a>
        <a href={SITE.github} className="nav-link" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <span>© 2026 SPRINTS Lab</span>
      </nav>
    </footer>
  );
}
