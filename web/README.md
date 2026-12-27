# `web/` — how to use Vibe Themes on the web

`web/` is the **browser-facing** surface of `vibe-themes`: CSS variables, optional full stylesheet, corner theme switcher, and the official guideline.

## What lives here

| Path | Role |
|------|------|
| `base.css` | Semantic classes (`.vibe-panel`, `.vibe-quote`, `.vibe-git-modified`, …) on top of `--vibe-*` |
| `switcher.css` | Styles for `createThemeSwitcher` |
| `themes.css` | **Generated** (gitignored) — one `[data-vibe-theme="id"] { --vibe-… }` block per theme |
| `themes-data.mjs` / `.json` | **Generated** (gitignored) — grouped catalog + resolved vars |
| `icons-data.mjs` / `.json` | **Generated** (gitignored) — Lucide marks + theme colors |
| `browser.mjs` | **Generated** (gitignored) — browser ESM: `applyWebTheme`, `createThemeSwitcher` |
| `GUIDELINE.md` | **Generated** (gitignored) — human-readable contract |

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
createThemeSwitcher({
  corner: "bottom-right",
  outline: "rounded", // rounded | circle | none
  icon: "palette", // palette | theme
  size: "small", // small | medium | large
});
```

`applyWebTheme` sets inline `--vibe-*` on the root (and `data-vibe-theme` / `data-vibe-scheme`). Style your UI with those vars or the `.vibe-*` classes from `base.css`.

### React / Vue 3

```bash
pnpm add vibe-themes vibe-themes-react   # or vibe-themes-vue
```

```jsx
import "vibe-themes/web/base.css";
import "vibe-themes/web/switcher.css";
import { ThemeSwitcher, ThemeList } from "vibe-themes-react";
// Vue 3: import { ThemeSwitcher, ThemeList } from "vibe-themes-vue";

<ThemeSwitcher outline="rounded" icon="palette" size="small" />
<ThemeList size="medium" /> {/* always-visible list */}
```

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
2. Icon-only corner control → dropdown grouped **Persona → Vibe → Festival → Country** (`outline` / `icon` / `size` options)
3. Within each group: **lights first, then darks**
4. One-row toolbar: search + light/dark toggle (exclusive, default light) + list/icon toggle (default icon); FAB is palette or active theme; **Tab** toggles view
5. Framework packages: `vibe-themes-react`, `vibe-themes-vue` (`ThemeSwitcher`, `ThemeList`)

## Theme icons

Every theme has an SVG tile (Lucide mark + theme colors). The switcher FAB uses a font glyph (🎨), not a theme SVG:

```js
import { getThemeIconSvg } from "vibe-themes/web";
// or from browser bundle:
import { getThemeIconSvg } from "vibe-themes/web/browser";

document.body.insertAdjacentHTML("beforeend", getThemeIconSvg("dark-innocent", 32));
```

Generated data: `web/icons-data.mjs` / `.json`.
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

### Web / Biz styleclasses

Emitted alongside UiTheme vars:

| Prefix | Examples |
|--------|----------|
| `--vibe-web-*` | `background`, `foreground`, `primary`, `primary-foreground`, `card`, `accent`, `destructive`, `success`, `warning` |
| `--vibe-biz-*` | `page`, `panel`, `button`, `status-active`, `amount-in`, `amount-out`, … |

```js
import { WEB_STYLECLASSES, BIZ_STYLECLASSES } from "vibe-themes";
```

## Demo

Site + lab: [live](https://vibe-themes.vercel.app/) — [`../home/`](../home/) — `pnpm run home` → http://127.0.0.1:4173/
