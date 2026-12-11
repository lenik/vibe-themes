# Design documentation

Canonical **design language** for Vibe Themes. Compiled ahead of time into JSON for the home site:

```bash
pnpm run generate:docs
# → home/src/data/docs.json
# → home/src/data/themes.json
```

| Path | Content |
|------|---------|
| [`design/`](design/) | Model, CSS contract, styleclasses, switcher |
| [`groups/`](groups/) | Persona / Vibe / Festival / Country |
| [`themes/{group}/{themeId}.md`](themes/) | **One Markdown file per theme id** (light and dark are separate files) |

## Per-theme docs

Each theme is a full, independently authored design. Example:

- `docs/themes/persona/innocent.md` — light Innocent  
- `docs/themes/persona/dark-innocent.md` — dark Innocent  

Missing files are bootstrapped from `scripts/theme-guide-prose.mjs` on first generate. Existing files are **kept** (hand edits win). Force rewrite all:

```bash
VIBE_DOCS_FORCE_SYNC=1 pnpm run generate:docs
```
