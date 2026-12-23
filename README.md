# SPRINTS Lab UI

Free, animated React + Tailwind components from [SPRINTS Lab](https://sprintslab.xyz) Shorts. Copy the code or install any component with one command.

**Live demos:** https://sprintslab.xyz/components · **YouTube:** [@sprintslab](https://www.youtube.com/@sprintslab)

## Install a component

```bash
npx shadcn@latest add https://sprintslab.xyz/r/glow-card.json
```

| Component | Install |
| --- | --- |
| [Animated Button](https://sprintslab.xyz/components/animated-button) | `npx shadcn@latest add https://sprintslab.xyz/r/animated-button.json` |
| [Glow Card](https://sprintslab.xyz/components/glow-card) | `npx shadcn@latest add https://sprintslab.xyz/r/glow-card.json` |
| [Skeleton](https://sprintslab.xyz/components/skeleton) | `npx shadcn@latest add https://sprintslab.xyz/r/skeleton.json` |
| [Toast](https://sprintslab.xyz/components/toast) | `npx shadcn@latest add https://sprintslab.xyz/r/toast.json` |
| [Stat Counter](https://sprintslab.xyz/components/stat-counter) | `npx shadcn@latest add https://sprintslab.xyz/r/stat-counter.json` |
| [Command Menu](https://sprintslab.xyz/components/command-menu) | `npx shadcn@latest add https://sprintslab.xyz/r/command-menu.json` |
| [Animated Tabs](https://sprintslab.xyz/components/animated-tabs) | `npx shadcn@latest add https://sprintslab.xyz/r/animated-tabs.json` |
| [useDebounce](https://sprintslab.xyz/components/use-debounce) | `npx shadcn@latest add https://sprintslab.xyz/r/use-debounce.json` |

## Run the site locally

```bash
npm install
npm run dev
```

`npm run build` runs `shadcn build` first, which writes the registry files to `public/r/`.

## Add a new component

1. Add the component file under `registry/sprints/<name>/<name>.tsx`.
2. Add a demo in `demos/<name>.tsx` and register it in `demos/index.tsx` (plus a usage snippet).
3. Add an item to `registry.json`.

The page `/components/<name>` and the install file `/r/<name>.json` are created automatically.

## Project structure

```
app/                  Next.js pages (homepage, /components, /components/[slug])
components/           Site UI (brand components, header, footer, code block)
registry/sprints/     The free components people install
demos/                Demos shown on the website
lib/                  Site config, homepage content, registry helpers
registry.json         List of all components (source of truth)
```

## License

MIT
