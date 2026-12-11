# Vibe Themes

Shared color themes in four groups: **Persona → Vibe → Festival → Country**.

| Package | Path | Role |
|---------|------|------|
| `vibe-themes` | `/` | Node library — catalog, palettes, web switcher, VS Code theme JSON |
| `vibe-themes-react` | [`packages/vibe-themes-react/`](packages/vibe-themes-react/) | React `ThemeSwitcher` / `ThemeList` |
| `vibe-themes-vue` | [`packages/vibe-themes-vue/`](packages/vibe-themes-vue/) | Vue 3 `ThemeSwitcher` / `ThemeList` |
| `vibe-themes-vscode` | [`app/vscode/`](app/vscode/) | VS Code / Cursor extension (`Group: Name (Light|Dark)` labels) |

Web usage: [`web/README.md`](web/README.md). Other editor packs: [`app/`](app/README.md).

## How to read themes

- **README** — short overview only (this file).
- **Design docs** — color understanding + per-theme atmosphere writeups under [`docs/themes/`](docs/themes/).
- **Lookfeel** — per-theme static sites (`home/public/lookfeel/`) and Docs composites (`home/public/lookfeel-div/`).
- Model: [`docs/design/model.md`](docs/design/model.md).

Light/dark siblings are **independently authored**, never auto-inverted. Generate with `pnpm run generate`.

## Catalog (names only)

### Persona

Mood and identity shells — character atmospheres with independent light/dark craft.

- Innocent
- Maiden
- LGBTQ
- Lesbian
- Lady
- Gal
- Tomboy
- Gym-Bro
- Femboy
- Moe-Girl
- Tycoon
- Rugged
- Agent
- Heir
- Lolita

### Vibe

Film, terminal, beauty, fruit, knit craft, and story atmospheres.

- MS-DOS
- Matrix-II
- Resident-Evil
- Windows-95
- OSX
- X-Files
- Yesterday
- Morandi
- Aroma
- Ballet
- Perfume
- Makeup
- Grape
- Tomato
- Mangosteen
- Knit
- Liaozhai
- Thrones

### Festival

Calendar months as seasonal light/dark pairs.

- January
- February
- March
- April
- May
- June
- July
- August
- September
- October
- November
- December

### Country

Cultural landscape / craft / ritual palettes — not flags, not locale checklists.

- Brasil
- Canada
- China
- German
- India
- Italy
- Japan
- Russia
- Taiwan
- Thai
- UK
- Ukraine
- USA
- Viet
- France
- Mexico
- Korea
- Arab
- Indonesia
- Turkey
- Greece
- Philippines

## Develop

```bash
pnpm install
pnpm run generate
pnpm --filter vibe-themes-home run preview
```

See [`docs/`](docs/) for the design model and CSS contract.
