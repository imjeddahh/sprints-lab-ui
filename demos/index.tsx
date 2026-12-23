import type { ComponentType } from "react";
import { AnimatedButtonDemo } from "./animated-button";
import { AnimatedTabsDemo } from "./animated-tabs";
import { CommandMenuDemo } from "./command-menu";
import { GlowCardDemo } from "./glow-card";
import { SkeletonDemo } from "./skeleton";
import { StatCounterDemo } from "./stat-counter";
import { ToastDemo } from "./toast";
import { UseDebounceDemo } from "./use-debounce";

export const DEMOS: Record<string, ComponentType> = {
  "animated-button": AnimatedButtonDemo,
  "glow-card": GlowCardDemo,
  skeleton: SkeletonDemo,
  "stat-counter": StatCounterDemo,
  toast: ToastDemo,
  "command-menu": CommandMenuDemo,
  "animated-tabs": AnimatedTabsDemo,
  "use-debounce": UseDebounceDemo,
};

export const USAGE: Record<string, string> = {
  "animated-button": `import { AnimatedButton } from "@/components/animated-button";

<AnimatedButton>Get started</AnimatedButton>`,
  "glow-card": `import { GlowCard } from "@/components/glow-card";

<GlowCard>
  <h3>Glow Card</h3>
  <p>Move your cursor over me.</p>
</GlowCard>`,
  skeleton: `import { Skeleton } from "@/components/skeleton";

<div className="flex items-center gap-4">
  <Skeleton className="h-12 w-12 rounded-full" />
  <div className="space-y-2">
    <Skeleton className="h-4 w-40" />
    <Skeleton className="h-4 w-64" />
  </div>
</div>`,
  toast: `import { useToast } from "@/components/toast";

export function SaveButton() {
  const { show, toast } = useToast();

  return (
    <>
      <button onClick={() => show("Saved ✓")}>Save</button>
      {toast}
    </>
  );
}`,
  "stat-counter": `import { useCountUp } from "@/components/stat-counter";

export function Stat() {
  const n = useCountUp(12480);

  return <p>{n.toLocaleString()}</p>;
}`,
  "command-menu": `import { CommandMenu } from "@/components/command-menu";

const commands = [
  { label: "Home", onSelect: () => router.push("/") },
  { label: "Settings", onSelect: () => router.push("/settings") },
];

// Press ⌘K / Ctrl+K to open
<CommandMenu commands={commands} />`,
  "animated-tabs": `import { AnimatedTabs } from "@/components/animated-tabs";

<AnimatedTabs
  tabs={["Home", "Pricing", "Docs"]}
  onChange={(tab) => console.log(tab)}
/>`,
  "use-debounce": `import { useDebounce } from "@/hooks/use-debounce";

export function Search() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  useEffect(() => {
    if (debouncedQuery) fetch(\`/api/search?q=\${debouncedQuery}\`);
  }, [debouncedQuery]);

  return <input value={query} onChange={(e) => setQuery(e.target.value)} />;
}`,
};
