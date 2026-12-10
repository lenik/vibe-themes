# `web/` — how to use Vibe Themes on the web

`web/` is the **browser-facing** surface of `vibe-themes`: CSS variables, optional full stylesheet, corner theme switcher, and the official guideline.

## What lives here

| Path | Role |
|------|------|
| `base.css` | Semantic classes (`.vibe-panel`, `.vibe-quote`, `.vibe-git-modified`, …) on top of `--vibe-*` |
| `switcher.css` | Styles for `createThemeSwitcher` |
| `themes.css` | **Generated** — one `[data-vibe-theme="id"] { --vibe-… }` block per theme |
| `themes-data.mjs` / `.json` | **Generated** — grouped catalog + resolved vars |
| `browser.mjs` | **Generated** — browser ESM: `applyWebTheme`, `createThemeSwitcher` (no Node deps) |
| `GUIDELINE.md` | **Generated** — human-readable contract |

Generate the starred files: `pnpm run generate:web`.

## Two ways to consume

### A) App with a bundler (recommended)

```js
import {
  WEB_GUIDELINE,
  getWebGuidelineMarkdown,
  getWebThemeGroups,
  applyWebTheme,
  createThemeSwitcher,
} from "vibe-themes/web";

import "vibe-themes/web/base.css";
import "vibe-themes/web/switcher.css";

applyWebTheme(document.documentElement, "dark-innocent");
createThemeSwitcher({ corner: "bottom-right" });
```

`applyWebTheme` sets inline `--vibe-*` on the root (and `data-vibe-theme` / `data-vibe-scheme`). Style your UI with those vars or the `.vibe-*` classes from `base.css`.

### B) Static HTML (no bundler)

```html
<link rel="stylesheet" href="node_modules/vibe-themes/web/base.css" />
<link rel="stylesheet" href="node_modules/vibe-themes/web/switcher.css" />
<script type="module">
  import { applyWebTheme, createThemeSwitcher } from "vibe-themes/web/browser";
  applyWebTheme(document.documentElement, "innocent");
  createThemeSwitcher({ corner: "bottom-right" });
</script>
```

Or use the stylesheet mode (needs generated `themes.css`):

```html
<link rel="stylesheet" href="…/web/themes.css" />
<script type="module">
  import { createThemeSwitcher } from "vibe-themes/web/browser";
  createThemeSwitcher({ stylesheetMode: true });
</script>
```

`stylesheetMode` only flips `data-vibe-theme`; colors come from `themes.css`.

## Guideline for your product

```js
import { WEB_GUIDELINE, getWebGuidelineMarkdown } from "vibe-themes/web";

// Structured contract (switcher rules, var prefixes, steps)
JSON.stringify(WEB_GUIDELINE, null, 2);

// Markdown for docs / README injection
getWebGuidelineMarkdown();
```

Rules encoded there:

1. Drive UI with `--vibe-*` / `--vibe-token-*`
2. Corner switcher icon → grouped list **Persona → Vibe → Country**
3. Within each group: **lights first, then darks**

## Variable → class cheat sheet

See `base.css`. Highlights:

| Token / var | Class / usage |
|-------------|----------------|
| `windowBg` / `windowFg` | page root |
| `panelBg` | `.vibe-panel` |
| `surfaceBg` | `.vibe-surface` |
| `cardBg` | `.vibe-card` |
| `selectedBg` | `.vibe-selected` |
| `intervalBg` / `intervalFg` | `.vibe-interval` (chips, muted strips) |
| `promptBg` / `promptFg` | `.vibe-prompt` (command / search bar) |
| `quote*` | `.vibe-quote` |
| `rating*` | `.vibe-rating` |
| `todayBg` | `.vibe-today` |
| `gitModified` / `Deleted` / `Untracked` | `.vibe-git-*` |
| `chartHighlight` | `.vibe-chart` |
| `token-*` | `.vibe-token-*` |

## Demo

Rich scenario playground: [`../demo/`](../demo/) — `pnpm run demo` → http://127.0.0.1:4173/demo/
