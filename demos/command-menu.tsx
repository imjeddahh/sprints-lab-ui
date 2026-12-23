"use client";

import { useState } from "react";
import { AnimatedButton } from "@/registry/sprints/animated-button/animated-button";
import { CommandMenu } from "@/registry/sprints/command-menu/command-menu";

const LABELS = ["Home", "Settings", "Profile", "Billing", "Log out"];

export function CommandMenuDemo() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);

  const commands = LABELS.map((label) => ({ label, onSelect: () => setPicked(label) }));

  return (
    <div className="flex flex-col items-center gap-4">
      <AnimatedButton onClick={() => setOpen(true)}>
        Press <kbd className="font-mono">⌘K</kbd>
      </AnimatedButton>
      <p className="m-0 font-mono text-xs text-zinc-400">
        {picked ? (
          <>
            Selected: <span className="text-zinc-100">{picked}</span>
          </>
        ) : (
          "or press ⌘K / Ctrl+K anywhere"
        )}
      </p>
      <CommandMenu commands={commands} open={open} onOpenChange={setOpen} />
    </div>
  );
}
