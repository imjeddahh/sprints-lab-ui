"use client";

import { useState } from "react";
import { AnimatedTabs } from "@/registry/sprints/animated-tabs/animated-tabs";

const CONTENT: Record<string, { title: string; body: string }> = {
  Home: { title: "Welcome home", body: "Start here: a quick tour of everything in the app." },
  Pricing: { title: "Simple pricing", body: "Free for side projects. $9/month when you ship to real users." },
  Docs: { title: "Read the docs", body: "Guides, API reference and copy-paste examples." },
};

const TABS = Object.keys(CONTENT);

export function AnimatedTabsDemo() {
  const [tab, setTab] = useState(TABS[0]);

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <AnimatedTabs tabs={TABS} onChange={setTab} />
      <div className="w-full rounded-xl border border-white/10 bg-zinc-900 px-5 py-4">
        <p className="m-0 text-lg font-semibold text-zinc-50">{CONTENT[tab].title}</p>
        <p className="m-0 mt-1 text-sm text-zinc-400">{CONTENT[tab].body}</p>
      </div>
    </div>
  );
}
