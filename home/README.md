# vibe-themes home

Public site for **Vibe Themes**: React + Vite + Tailwind, consuming `vibe-themes` styleclasses and the corner theme switcher.

## Routes

| Path | Role |
|------|------|
| `/` | Brand hero + group overview |
| `/studio` | Figma-like prototype board (Unsplash frames) |
| `/catalog` | Theme guide (Persona → Vibe → Festival → Country) |
| `/docs/:id` | Design docs (from repo `docs/*.md`) |
| `/demo/:scene` | Styleclass demo (migrated scene playground) |

## Scripts

```bash
# from repo root
pnpm run home          # generate web/docs/lookfeel data, then vite
pnpm --filter vibe-themes-home build
```

Generated (gitignored) under `src/data/` and `public/{lookfeel,lookfeel-div,composites}/` via `pnpm run generate` / `pnpm run home`.
