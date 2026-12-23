"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";

export type Command = {
  label: string;
  onSelect: () => void;
};

type CommandMenuProps = {
  commands: Command[];
  placeholder?: string;
  /** Optional: control the menu from outside (e.g. a "Press ⌘K" button). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function CommandMenu({ commands, placeholder = "Type a command…", open: openProp, onOpenChange }: CommandMenuProps) {
  const [innerOpen, setInnerOpen] = useState(false);
  const open = openProp ?? innerOpen;
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const setOpen = React.useCallback(
    (next: boolean | ((o: boolean) => boolean)) => {
      const value = typeof next === "function" ? next(openRef.current) : next;
      if (openProp === undefined) setInnerOpen(value);
      onOpenChange?.(value);
    },
    [openProp, onOpenChange],
  );

  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Cmd+K / Ctrl+K toggles the menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  // Start fresh every time the menu opens
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setQuery("");
      setActive(0);
    }
  }

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const results = commands.filter((c) => c.label.toLowerCase().includes(query.trim().toLowerCase()));

  const choose = (cmd: Command | undefined) => {
    if (!cmd) return;
    setOpen(false);
    cmd.onSelect();
  };

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[20vh] backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        className="w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-zinc-900 text-zinc-100 shadow-2xl shadow-black/50"
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKey}
          placeholder={placeholder}
          role="combobox"
          aria-expanded="true"
          aria-controls="command-menu-list"
          aria-activedescendant={results[active] ? `command-menu-item-${active}` : undefined}
          className="w-full border-b border-white/10 bg-transparent px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
        />
        <ul id="command-menu-list" role="listbox" className="m-0 max-h-72 list-none overflow-y-auto p-2">
          {results.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-zinc-500">No results</li>
          ) : (
            results.map((cmd, i) => (
              <li
                key={cmd.label}
                id={`command-menu-item-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => choose(cmd)}
                className={`cursor-pointer rounded-lg px-3 py-2 text-sm ${
                  i === active ? "bg-indigo-500 text-white" : "text-zinc-300"
                }`}
              >
                {cmd.label}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
