---
id: styleclasses
title: Web & Biz styleclasses
nav: Design
section: design
order: 30
---

# Web & Biz styleclasses

Emitted beside UiTheme variables when themes are generated. Import the name lists from the package:

```js
import { WEB_STYLECLASSES, BIZ_STYLECLASSES } from "vibe-themes";
```

## Web (`--vibe-web-*`)

Product-facing roles (background, primary, card, accent, destructive, success, warning, …). Suitable for marketing shells and component libraries that expect a small semantic set.

## Biz (`--vibe-biz-*`)

Enterprise screen semantics: page / panel / header / toolbar, buttons, status chips, table chrome, form focus, amount-in / amount-out. Former name: **erp** (renamed to **biz**).

## Relationship to UiTheme

Web and Biz palettes are **derived or authored per theme** in the script layer (`webPalettes` / `bizPalettes`). They are not a second theme system — they re-express the same family atmosphere for different UI dialects.
