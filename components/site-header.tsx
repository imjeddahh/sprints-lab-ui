import Link from "next/link";
import { Wordmark } from "./brand";

const NAV = [
  { href: "/components", label: "Components" },
  { href: "/#projects", label: "Projects" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 py-6">
      <Link href="/" aria-label="SPRINTS Lab home" className="no-underline">
        <Wordmark size={22} />
      </Link>
      <nav aria-label="Main" className="flex flex-wrap gap-7 text-[15px] font-medium">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className="nav-link">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
