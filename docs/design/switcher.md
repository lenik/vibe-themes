---
id: switcher
title: Theme switcher
nav: Design
section: design
order: 40
---

# Theme switcher

Corner control opens the panel (`variant: "fab"`, default). Use `variant: "inline"` for an always-visible list (also exposed as `ThemeList` in React/Vue packages).

## Options

| Option | Default | Values |
|--------|---------|--------|
| `outline` | `rounded` | `rounded` (round-rect tile), `circle`, `none` |
| `icon` | `palette` | `palette` (fixed Lucide palette), `theme` (active theme tile on the FAB) |
| `size` | `small` | `small`, `medium`, `large` |
| `variant` | `fab` | `fab` (floating), `inline` (embedded list) |

```js
createThemeSwitcher({
  corner: "bottom-right",
  outline: "rounded",
  icon: "palette",
  size: "small",
});
```

Framework wrappers: `vibe-themes-react`, `vibe-themes-vue` (`<ThemeSwitcher />`, `<ThemeList />`).

## Toolbar (one row)

1. **Search** — filter by label / id / family  
2. **Light / dark toggle** — always selects exactly one scheme (default **light**); click flips  
3. **List / icon toggle** — global view mode for all groups (default **icon**); remembers the user's chosen view in localStorage  

**Tab** (while the panel is focused) flips list ↔ icon. **Esc** closes.

## Groups

Listed **Persona → Vibe → Festival → Country**. Only themes matching the current scheme filter appear.

## Preview

Hover a theme row/icon to preview. Preview **sticks across gaps** inside the same list; it restores the committed theme when the pointer moves to **group gaps** or **outside** the theme list.
