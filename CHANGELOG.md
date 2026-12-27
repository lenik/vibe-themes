# Changelog

All notable changes to this project are documented in this file.

## [Unreleased]

## [1.3.0] — 2026-12-28

### Fixed

- Debian packaging CI now generates the gitignored theme and app trees before building, so release jobs can produce the editor, office, and template packages from a clean checkout.
- i386 Debian packaging CI runs the build container without the default seccomp profile, so qemu-i386 can open sockets for apt.
- Release packaging no longer fails the workflow when the UCRT matrix is empty.
- Core and all satellite packages move to **1.3.0**.

## [1.2.0] — 2026-12-28

### Changed

- Theme switcher now opens in icon view by default. Previously saved view preferences are preserved.
- Core and all satellite packages move to **1.2.0**.

### Fixed

- Release packaging now builds without the `zfr` development tool and uses updated CI scripts to address previous Debian, RPM, and Windows build and upload failures.

## [1.1.0] — 2026-12-11

Core **1.1.0** (`major.minor.0`). Satellites on the same line:
`vibe-themes-react` / `vibe-themes-vue` / `vibe-themes-vscode` / `minor-themes`
**1.1.0**.

### Added

- Version policy: core `major.minor.0`; satellites `major.minor.patch` (patch
  owned per package); core upgrades sync all satellites via
  `scripts/sync-versions.mjs` (`pnpm versions:check` / `versions:sync`).
- Zephyr packaging alignment: Meson build (man page, bash completion, docs),
  `VERSION`, `packaging/`, `completions/`, GitHub `release-packages` workflow
  and `scripts/ci/*`.
- `mod/` symlinks to `build/mod/{kcolorscheme,kconfigwidgets,ktexteditor}` for
  local Kate grouping forks (not part of the published tree).
- Debian metapackage `vibe-themes` for man/completion/docs.
- Home site production deploy on [vibe-themes.vercel.app](https://vibe-themes.vercel.app)
  (`.vercelignore` keeps uploads small).

### Changed

- Kate window schemes / editor themes use separate `Group=` / `metadata.group`
  plus leaf `Name` (light bare, dark `Name (Dark)`, e.g. `Tomboy` /
  `Tomboy (Dark)`) instead of embedding `Group/` in the display name.
- `debian/rules` uses `dh --buildsystem=meson` while still installing generated
  `app/*` theme trees into the per-target binary packages.

## [1.0.17] — 2026-12-11

### Added

- Theme switcher options: `outline`, `icon`, and `size` (plus inline list layout); documented in web README / design notes.
- npm packages **`vibe-themes-react`** (`1.0.18`) and **`vibe-themes-vue`** (`1.0.19`) wrapping the web switcher.
- Kate color schemes + editor themes named `Group/Name (Light|Dark)` (e.g. `Persona/Tomboy (Light)`), with Debian install paths.
- Office / LaTeX / OpenDocument packaging paths alongside existing app debs.
- Trusted Publisher configure script covers core + React/Vue; clearer guidance when trust APIs `404` until the package exists.

### Changed

- VS Code theme picker labels are `Group: Name (Light|Dark)` so light/dark siblings stay distinct (e.g. `Persona: Innocent (Light)`). Extension **`vibe-themes-vscode` `1.0.19`**.
- Opposite-scheme icon plate colors shared via `web/icon-plates` (`#ddd` / `#222`) so home and `src/web` stay aligned.
- npm CI publish: drop `NODE_AUTH_TOKEN` for OIDC Trusted Publishing, retry without provenance when needed, treat already-published versions as success.

### Fixed

- Ignore generated home/lookfeel/web icon outputs so generate runs do not churn the tree.

## [1.0.16] — 2026-12-11

### Changed

- Theme family Lucide icons are unique (no shared glyphs across families).
- Opposite-scheme switcher tiles use soft plates `#eee` / `#111` instead of mid-gray or raw windowBg.
- Selecting a theme syncs the scheme filter and rebuilds the list so the active item and icon plates catch up immediately; opening the panel also refreshes.

## [1.0.15] — 2026-12-11

### Added

- Debian packaging (`debian/*`) for `vibe-themes-{gtk,vim,emacs,eclipse,intellij}` (`pnpm run package:debs`).
- VS Code extension publish helper (`pnpm run package:vscode:publish` → Marketplace + Open VSX).
- **Festival** group (after Vibe): Jan–Dec months as seasonal light/dark pairs.
- **Web + Biz** styleclass palettes: `webPalettes` / `bizPalettes`, CSS vars `--vibe-web-*` and `--vibe-biz-*`.
- Persona hormone-tone families: **Tycoon**, **Rugged**, **Agent**, **Heir**, **Lolita** (light/dark).
- Vibe: **Windows 95** and **MS-DOS** light/dark pairs; **OSX** light/dark; **Resident Evil** (dark); **Ballet**; **Perfume / Makeup / Watermelon / Grape / Tomato / 杨枝甘露**.
- Home locale switcher: English / 简体中文 / 日本語 — chrome, catalog/docs/switcher labels, portal nav/hero.
- Theme switcher scheme filter is exact (dark-only themes only under dark; light-only only under light).
- Vibe: Only Yesterday is light-only; Game of Thrones is dark-only.
- Switcher / catalog labels drop Light / Dark / Country prefixes.
- Lookfeel / composite previews for each theme id on the home Docs pages.

### Changed

- Theme docs upgraded to full **design-language briefs** (pillars, color roles, product-line fit, do/don’t, materials, mood references); home Catalog surfaces the same.
- Group order is now **Persona → Vibe → Festival → Country**.
- Renamed styleclass set **erp → biz** (`--vibe-biz-*`, `BIZ_STYLECLASSES`).
- `pnpm run sync` is an **optional** worldman re-pull (not required for day-to-day edits); remaps months into Festival.
- **Country** trimmed to populous / distinctive families only (`scripts/country-keep.mjs`) — no longer aligned to zfr i18n tiers (122 themes).
- Removed named festival extras and prior persona extras (Scholar / Hacker / Artist / Zen / Noir / Cottage / Y2K).
- Per-theme SVG icons (`getThemeIconSvg` / `web/icons-data.*`).
- Theme switcher: fixed palette FAB; one-row toolbar (search + light/dark toggle + list/icon toggle); compact lists; preview sticks across icon/row gaps. Light/dark filter is exclusive (default light).
- Replaced `index/` + old `demo/` with flagship [`home/`](home/) (React + Tailwind + vibe-themes): Studio, Catalog, Docs, Demo.
- Design docs under [`docs/`](docs/) (Markdown → `generate:docs` → home Docs); **one file per theme id** in `docs/themes/{group}/{id}.md` → `themes.json`; Catalog left pane for groups.
- Theme switcher panel: width fits **8 icons/row**; fixed frame height across list/icon modes.
- Switcher FAB / toolbar use **Lucide** monochrome stroke icons (`currentColor`); theme tiles use Lucide marks tinted with theme colors.
- Preview label shows on the active group header (`PERSONA · Light Lesbian`), not the site topbar.
- Docs navigation no longer applies the selected theme to the site chrome — only the corner switcher changes theme; lookfeel embeds stay in page content.

## [1.0.14] — 2026-12-10

### Changed

- Renamed theme group **Minor** → **Persona** end-to-end (`themes/persona/`, catalog `group: "persona"`, switcher label, docs, portal “Academy of Personas”). Worldman sync still reads upstream `minor/` and maps it locally.
- Persona Study demo portal: editorial scroll order, modular `scenes/portal/*`, GSAP atmosphere pins, Trusted Publishing workflow for `lenik/vibe-themes`.

## [1.0.10] — 2026-09-10

### Added

- Extension icon refreshed (`assets/image-512.png`).

### Changed

- Reorganized themes into **Persona / Vibe / Country** groups end-to-end:
  - Generated JSON under `themes/{persona,vibe,country}/`
  - Token palettes split into `*-token-palettes.mjs` per group
  - Manifest and `theme-catalog.mjs` ordered persona → vibe → country
- README (EN/ZH) documents the three-group layout.

All notable changes to this extension are documented in this file.

## [1.0.9] — 2026-09-10

### Added

- Synced full palette set from worldman SOP `themes/` (UI + syntax tokens): **112** registered themes.
- Persona: **Lady**, **Gal**, **Tomboy**, **Gym Bro**, **Femboy**, **Moe Girl** (light/dark).
- Vibe: **Liaozhai**, **Game of Thrones**, plus **Aroma**.
- Country: expanded from 15 to **39** regions (France, Korea, Arab, Bengal, Hebrew, Swahili, …), each light/dark.
- `pnpm run sync` → `scripts/sync-from-worldman.mjs` to re-pull palettes from the SOP path.

### Changed

- Workbench palettes live in `scripts/persona-ui-palettes.mjs`, `vibe-ui-palettes.mjs`, and `country-palettes.mjs` (no longer inlined in `generate-themes.mjs`).
- Theme registry driven by `scripts/theme-catalog.mjs` (from worldman `catalog.tsv`).
- README theme guides (English and Chinese) regenerated from SOP catalog prose.
- Contrast-tuned foregrounds from worldman (e.g. near-black / near-white body text where SOP updated them).

### Removed

- **Light Girl** / **Dark Girl** — dropped upstream; use **Gal** / **Moe Girl** / **Lady** instead.

## [1.0.8] — 2026-09-10

### Added

- **Light Aroma** and **Dark Aroma** — warm cream / terracotta clay botanical vibe (Ibvjahst Botanica), with caramel glow and sage intervals; evening diffuser dark pair.
- Hand-crafted syntax token palettes for both Aroma theme JSON files.

### Changed

- README theme guides (English and Chinese): new Aroma section under vibe themes.
- Extension manifest registers **50 themes** (version **1.0.8**).

All notable changes to this extension are documented in this file.

## [1.0.7] — 2026-07-01

### Added

- **Dark Innocent** — lavender-twilight shell with lilac-mist text, dusty rose cursor, and periwinkle glow; paired with the existing Innocent light theme.
- **Light X-Files** and **Dark X-Files** — manila-folder fluorescent bureaucracy (light) and forest-night CRT / flashlight investigation (dark), inspired by *The X-Files*.
- **Light Only Yesterday** and **Dark Only Yesterday** — sun-washed Yamagata memory (light) and tatami-dusk safflower lantern (dark), inspired by *Omohide Poro Poro* (1991).
- Hand-crafted syntax token palettes for all six new theme JSON files.

### Changed

- Redesigned dark workbench and token color language for **Maiden**, **Girl**, **Morandi**, **LGBTQ**, and **Lesbian** — each dark palette now expresses the theme’s essence (ink-and-vellum, coral screen-glow, painter’s studio umber, rain-slick pride neon, terracotta skin-warmth) instead of generic wine-plum or magenta nights.
- README theme guides (English and Chinese): Innocent light/dark pair; revised dark descriptions for aesthetic themes; new X-Files and Only Yesterday sections.
- Extension manifest registers **48 themes** (version **1.0.7**).

## [1.0.6] — 2026-07-01

### Added

- Country themes **Thai**, **Viet**, and **Taiwan** — each with hand-crafted light and dark palettes in `scripts/country-palettes.mjs`, plus syntax token palettes.
- Dark country variants for all fifteen regions (`dark-country-{slug}`), registered alongside existing light `country-{slug}` entries — **43 themes** total.
- Shared `scripts/color-utils.mjs` and one-shot HSL refactor scripts for palette maintenance.
- Hand-crafted syntax token palettes (`scripts/token-palettes.mjs`, `scripts/country-token-palettes.mjs`) with ~32 scoped categories per theme.

### Changed

- Theme generation refactor: workbench palettes use `hsl()` strings; git decoration colors are defined inline per palette instead of via `withGit()` / `countryGit()`.
- Light and dark shells are fully independent palettes — `darkVariant()` derivation removed for Maiden, Girl, Morandi, LGBTQ, Lesbian, and all country themes.
- Country workbench colors are hand-designed in `scripts/country-palettes.mjs` (no `countryPalette()` algorithm).
- **Japan** workbench and token palettes redesigned around paper (**washi**), ink (**sumi**), indigo dye (**ai**), vermillion accent (**beni**), moss, and seasonal restraint.
- **Norway** and **German**: `country-norway` / `country-german` are now light; former dark shells are `dark-country-norway` / `dark-country-german`.
- Generated `themes/*.json` files are no longer tracked in git; `vscode:prepublish` runs `pnpm run generate`.
- README theme guides (English and Chinese): country table lists all fifteen regions alphabetically with Light/Dark columns; paired theme sections describe both variants.

## [1.0.5] — 2026-06-30

### Added

- Hand-crafted git decoration foreground colors (`modified`, `deleted`, `untracked`) for all 25 themes on `panel.background`. Each palette uses amber-gold, red, and green (or a theme-specific accent such as Ukraine blue), tuned for contrast and cultural fit. Values live in `gitDecorations` inside `scripts/generate-themes.mjs`.

## [1.0.4] — 2026-06-25

### Fixed

- Extension marketplace icon display.

## [1.0.3] — 2026-06-25

### Changed

- Added alpha channel to the extension icon.

## [1.0.2] — 2026-06-25

### Added

- English and Chinese README theme guides (`README.md`, `README-zh_CN.md`).

### Changed

- Regenerated all theme JSON files with contrast-adjusted editor token and UI colors.

## [1.0.1] — 2026-06-25

### Added

- Registered 25 themes in the extension manifest: Innocent; Light/Dark Maiden, Girl, Morandi, LGBTQ, and Lesbian; MS-DOS; Matrix II; and twelve Country themes.

### Changed

- Extended the theme generator with contrast enforcement and new palette families (LGBTQ, Lesbian, Matrix II, country palettes).

## [1.0.0] — 2026-06-25

### Added

- Initial VS Code extension with seven generated color themes from UiTheme.cpp-derived palettes.
- Theme generator script, `vsce` packaging, AGPL-3.0 license.
