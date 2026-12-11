---
id: css-contract
title: CSS contract
nav: Design
section: design
order: 20
---

# CSS contract

## Root attributes

| Attribute | Values | Role |
|-----------|--------|------|
| `data-vibe-theme` | theme id (e.g. `innocent`, `dark-maiden`) | Selects palette |
| `data-vibe-scheme` | `light` \| `dark` | Mirrors the theme’s scheme |

## Variable prefixes

- `--vibe-*` — UiTheme roles (`window-bg`, `panel-bg`, `action-fg`, …)
- `--vibe-token-*` — syntax highlighting
- `--vibe-web-*` — web styleclasses
- `--vibe-biz-*` — biz / enterprise semantics

## Applying a theme

**Inline vars (recommended for apps):**

```js
import { applyWebTheme, createThemeSwitcher } from "vibe-themes/web/browser";
applyWebTheme(document.documentElement, "innocent");
createThemeSwitcher({ corner: "bottom-right" });
```

**Stylesheet mode:** link generated `web/themes.css` and call `setWebThemeId(el, id)`.

## Surfaces (base.css)

Use packaged classes so prototypes stay honest to shipping UI:

| Class | Token |
|-------|--------|
| `.vibe-window` | window bg/fg |
| `.vibe-panel` | panelBg |
| `.vibe-surface` | surfaceBg |
| `.vibe-card` | cardBg |
| `.vibe-interval` | interval chip |
| `.vibe-prompt` | command / search |
| `.vibe-quote` | quote block |
| `.vibe-rating` | rating marks |
| `.vibe-selected` / `.vibe-today` | selection / today |
| `.vibe-git-*` | git decoration colors |
| `.vibe-input` / `.vibe-select` / `.vibe-textarea` | form controls |
