# Vibe Themes — web demo

Rich scenario lab for the web guideline: corner theme switcher + dense screens that exercise `--vibe-*` / `.vibe-*` style classes.

This folder is a **real workspace package** (`vibe-themes-demo`) so it can depend on npm libs (currently **GSAP** for atmosphere pin/scrub) and on `vibe-themes` via `workspace:*`.

How `web/` is consumed: see [`../web/README.md`](../web/README.md).

## Run

From the repo root:

```bash
pnpm install
pnpm run demo          # generate web assets + Vite → http://127.0.0.1:4173/
```

Or only the demo package (after `generate:web`):

```bash
pnpm --filter vibe-themes-demo start
```

Portal “atmosphere” galleries (Personas / Library) use **GSAP ScrollTrigger**: the **window scrollbar** pins the 1.5-row frame at mid-viewport and scrubs the grid; the rest of the page stays put until the scrub finishes.

Moon icon (bottom-right): **Persona → Vibe → Country**, lights then darks. Hover a theme to preview; click to keep.

## Scenarios

Tab content lives in `./scenes/<id>.html`, or a modular folder `./scenes/<id>/` with `manifest.json` + HTML parts (Portal). The URL hash is `#<tab>` (and `#portal/<section>` inside Portal). Refresh keeps the current tab.

| Tab | File | Exercises |
|-----|------|-----------|
| Portal | `scenes/portal/` | Persona Study **website**; offline `media/` + `fonts/`; headlines → 5 atmos galleries with woven blocks → enroll |
| HTML5 controls | `scenes/controls.html` | form validation, chips, rating, quote, calendar, swatches, stateful table, prompt |
| Shell App | `scenes/desktop.html` | Classic desktop chrome: people desk, tasks, activity log, docs |
| Text editor | `scenes/editor.html` | explorer, tabs, find prompt, gutter, full token legend, minimap, status |
| Preferences | `scenes/prefs.html` | search, toggles, ratings, danger validation, sticky actions |
| ERP screen | `scenes/erp.html` | ribbon, filter chips, dense grid, detail tabs, timeline, quote |
| Statistics | `scenes/statistics.html` | Tech charts + math art: Fourier waves, polar rose, Lissajous, radar, heatmap, scatter, gauges |

## Linked styles

- `vibe-themes/web/base.css` — semantic classes (imported from `demo.js`)
- `vibe-themes/web/switcher.css` — corner switcher
- `./demo.css` — scenario layout only (still token-driven)
