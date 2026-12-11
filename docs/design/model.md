---
id: model
title: Design model
nav: Design
section: design
order: 10
---

# Design model

Vibe Themes is a **shared color library** with four groups — **Persona → Vibe → Festival → Country**. Every theme is a complete, hand-authored palette for one scheme (light *or* dark).

## Independent light and dark

Light and dark of the same family are **not** automatic inversions or contrast flips of one another. Each is a **full, independently coded design**:

- Different shell atmospheres (paper vs dusk, prairie vs prairie-night)
- Different accent roles and emotional register
- Shared *family meaning*, separate *craft*

Treat `Innocent` and `Dark Innocent` as sibling products that share a name, not as one theme with a brightness knob.

## Groups

| Group | Role |
|-------|------|
| **Persona** | Mood shells and identity atmospheres |
| **Vibe** | Film, terminal, and story atmospheres |
| **Festival** | Calendar months as seasonal palettes |
| **Country** | Cultural landscape / craft / ritual — not flags, not i18n tiers |

Preferred switcher and docs order: Persona → Vibe → Festival → Country. Within a group listing for a given scheme filter: families in catalog order.

## Token layers

| Layer | Prefix | Purpose |
|-------|--------|---------|
| UiTheme roles | `--vibe-*` | Window, panel, surface, action, git, quote, … |
| Syntax tokens | `--vibe-token-*` | Keyword, string, comment, … |
| Web styleclasses | `--vibe-web-*` | Product-UI shadcn-like roles |
| Biz styleclasses | `--vibe-biz-*` | Enterprise screen semantics |

Style the UI with these variables after applying a theme (`applyWebTheme` or `data-vibe-theme` + stylesheet).

## Source of truth

- **Design writing** lives under [`docs/`](../) as Markdown — **one file per theme id** in `docs/themes/{group}/{themeId}.md`.
- **Palette numbers** live under `scripts/*-palettes.mjs` and generate into `themes/` and `web/`.
- `pnpm run generate:docs` compiles Markdown → `home/src/data/docs.json` + `themes.json` for the home site.
