"use client";

import { useId, useState } from "react";
import { LayoutGroup, motion } from "motion/react";

type AnimatedTabsProps = {
  tabs: string[];
  defaultTab?: string;
  onChange?: (tab: string) => void;
};

export function AnimatedTabs({ tabs, defaultTab, onChange }: AnimatedTabsProps) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]);

  const select = (tab: string) => {
    setActive(tab);
    onChange?.(tab);
  };

  return (
    // LayoutGroup keeps the pill of each tab bar separate when there are several on a page
    <LayoutGroup id={useId()}>
      <div className="inline-flex rounded-full border border-white/10 bg-zinc-900 p-1 text-sm font-medium text-zinc-100">
        {tabs.map((tab) => (
          <button key={tab} onClick={() => select(tab)} className="relative px-4 py-2">
            {active === tab && (
              <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-indigo-500" />
            )}
            <span className="relative z-10">{tab}</span>
          </button>
        ))}
      </div>
    </LayoutGroup>
  );
}
