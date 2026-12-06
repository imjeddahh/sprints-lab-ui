import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  href?: string;
  className?: string;
  children: ReactNode;
};

function cx(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function Button({ variant = "secondary", size = "md", href, className, children }: ButtonProps) {
  const cls = cx("sl-btn", `sl-btn-${variant}`, size === "lg" && "sl-btn-lg", className);
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={cls}>
      {children}
    </button>
  );
}

export type TagTone = "software" | "ai" | "product" | "experiment" | "creative" | "neutral";

const TAG_LABELS: Record<TagTone, string> = {
  software: "Software & Apps",
  ai: "AI & Automation",
  product: "Digital Products",
  experiment: "Experiment",
  creative: "Creative",
  neutral: "Other",
};

export function Tag({ tone = "neutral", children }: { tone?: TagTone; children?: ReactNode }) {
  return <span className={cx("sl-tag", `sl-tag-${tone}`)}>{children ?? TAG_LABELS[tone]}</span>;
}

type ProjectCardProps = {
  title: string;
  meta?: string;
  description?: string;
  tags?: TagTone[];
  href?: string;
  compact?: boolean;
};

export function ProjectCard({ title, meta, description, tags, href, compact }: ProjectCardProps) {
  const cls = cx("sl-card", compact && "sl-card-compact");
  const body = (
    <>
      {meta ? <span className="sl-card-meta">{meta}</span> : null}
      <h3 className="sl-card-title">{title}</h3>
      {description ? <p className="sl-card-body">{description}</p> : null}
      {tags?.length ? (
        <div className="sl-card-tags">
          {tags.map((t) => (
            <Tag key={t} tone={t} />
          ))}
        </div>
      ) : null}
    </>
  );
  if (href) {
    const external = href.startsWith("http");
    return external ? (
      <a href={href} className={cls} target="_blank" rel="noreferrer">
        {body}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {body}
      </Link>
    );
  }
  return <article className={cls}>{body}</article>;
}

export function Wordmark({ size = 32 }: { size?: number }) {
  return (
    <span className="sl-wordmark" style={{ fontSize: size }} role="img" aria-label="SPRINTS Lab">
      <b>SPRINTS</b>
      <span>Lab</span>
      <i aria-hidden="true" />
    </span>
  );
}
