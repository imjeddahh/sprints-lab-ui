import fs from "node:fs";
import path from "node:path";
import registry from "@/registry.json";
import { SITE } from "./site";

export type RegistryItem = (typeof registry.items)[number];

export function getItems(): RegistryItem[] {
  return registry.items;
}

export function getItem(name: string): RegistryItem | undefined {
  return registry.items.find((item) => item.name === name);
}

export function getSource(item: RegistryItem): string {
  const file = item.files[0];
  const rel = file.path.replace(/^registry\//, "");
  return fs.readFileSync(path.join(process.cwd(), "registry", rel), "utf8");
}

export function installCommand(item: RegistryItem): string {
  return `npx shadcn@latest add ${SITE.url}/r/${item.name}.json`;
}

export function sourceUrl(item: RegistryItem): string {
  return `${SITE.github}/blob/main/${item.files[0].path}`;
}
