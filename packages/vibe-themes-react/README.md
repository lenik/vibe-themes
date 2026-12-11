# vibe-themes-react

React wrappers around [`vibe-themes`](https://www.npmjs.com/package/vibe-themes) theme controls.

## Install

```bash
pnpm add vibe-themes vibe-themes-react
# peer: react, react-dom
```

```js
import "vibe-themes/web/base.css";
import "vibe-themes/web/switcher.css";
import { ThemeSwitcher, ThemeList, applyWebTheme } from "vibe-themes-react";
```

## Components

### `<ThemeSwitcher />`

Corner FAB + dropdown (default), or inline panel.

```jsx
<ThemeSwitcher
  corner="bottom-right"
  outline="rounded"   // rounded | circle | none
  icon="palette"      // palette | theme
  size="small"        // small | medium | large
  onChange={(id, meta) => console.log(id, meta)}
/>
```

### `<ThemeList />`

Always-visible list/grid (same options; forces `variant="inline"`).

```jsx
<ThemeList size="medium" outline="circle" icon="theme" />
```

## Options

| Prop | Default | Values |
|------|---------|--------|
| `outline` | `rounded` | `rounded` (round-rect), `circle`, `none` |
| `icon` | `palette` | `palette` (FAB glyph), `theme` (active theme tile) |
| `size` | `small` | `small`, `medium`, `large` |
| `variant` | `fab` | `fab`, `inline` |
| `corner` | `bottom-right` | four corners (fab only) |

Also accepts `storageKey`, `defaultThemeId`, `stylesheetMode`, and `options` (passed through to `createThemeSwitcher`).

Re-exports: `applyWebTheme`, `setWebThemeId`, `getWebThemeGroups`, `listWebThemes`, `getThemeIconSvg`, `createThemeSwitcher`.
