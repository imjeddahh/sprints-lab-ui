import type { TagTone } from "@/components/brand";

export const SERVICES = [
  { title: "Software & apps", body: "Web and mobile apps, from a weekend prototype to something people use every day." },
  { title: "AI & automation", body: "Tools that use AI to take the boring parts off your plate." },
  { title: "Digital products", body: "Templates, kits and small products you can pick up and use today." },
  { title: "Creative experiments", body: "Things we build just to see what happens. Some of them grow up." },
];

type Project = {
  title: string;
  meta: string;
  description: string;
  tags: TagTone[];
  href?: string;
};

// Real work only. Add a project here and it shows up on the homepage.
export const PROJECTS: Project[] = [
  {
    title: "SPRINTS Lab UI",
    meta: "react · tailwind · 2026",
    description: "Free, animated React components you can copy or install with one command.",
    tags: ["product", "software"],
    href: "/components",
  },
  {
    title: "SPRINTS Lab Shorts",
    meta: "youtube · 2026",
    description: "React and Tailwind tricks in 30 seconds. Every clip ships with free code.",
    tags: ["creative"],
    href: "https://www.youtube.com/@sprintslab",
  },
];

// Experiments section stays hidden until this list has items.
export const EXPERIMENTS: Project[] = [];
