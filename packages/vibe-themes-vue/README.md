# vibe-themes-vue

Vue 3 wrappers around [`vibe-themes`](https://www.npmjs.com/package/vibe-themes) theme controls.

## Install

```bash
pnpm add vibe-themes vibe-themes-vue
# peer: vue@^3
```

```js
import "vibe-themes/web/base.css";
import "vibe-themes/web/switcher.css";
import { ThemeSwitcher, ThemeList, applyWebTheme } from "vibe-themes-vue";
```

## Components

### `<ThemeSwitcher />`

```vue
<script setup>
import { ThemeSwitcher } from "vibe-themes-vue";
</script>

<template>
  <ThemeSwitcher
    corner="bottom-right"
    outline="rounded"
    icon="palette"
    size="small"
    @vue:mounted="() => {}"
    :on-change="(id, meta) => console.log(id, meta)"
  />
</template>
```

Props use camelCase in script (`onChange`) or kebab-case in templates where applicable. Pass the change handler as `:on-change` / `onChange` prop (not a Vue emit).

### `<ThemeList />`

Always-visible list (`variant="inline"`).

```vue
<ThemeList size="medium" outline="circle" icon="theme" />
```

## Options

| Prop | Default | Values |
|------|---------|--------|
| `outline` | `rounded` | `rounded`, `circle`, `none` |
| `icon` | `palette` | `palette`, `theme` |
| `size` | `small` | `small`, `medium`, `large` |
| `variant` | `fab` | `fab`, `inline` |

Re-exports: `applyWebTheme`, `setWebThemeId`, `getWebThemeGroups`, `listWebThemes`, `getThemeIconSvg`, `createThemeSwitcher`.
