# App theme packages

Generated theme plugins/extensions for editors and desktops.
Source of truth remains the shared HSL palettes under `scripts/`.
The VS Code extension lives in `app/vscode/` and depends on the `vibe-themes` library.

These trees are **generated** (`pnpm run generate:apps`) and gitignored — edit palettes, not these files.

| App | Layout | Package script | Artifact |
|-----|--------|----------------|----------|
| **Web** | CSS vars + corner switcher (`vibe-themes/web`, `home/`) | `pnpm run home` | static `web/` + home site |
| **VS Code** | Extension (`vibe-themes-vscode`) | `pnpm run package:vscode` | `app/vscode/*.vsix` |
| **Eclipse** | e4 CSS plug-in + `.epf` syntax prefs | `pnpm run package:eclipse` | `dist/vibe-themes-eclipse.jar` |
| **IntelliJ** | `bundledColorScheme` plugin | `pnpm run package:intellij` | `dist/vibe-themes-intellij.jar` |
| **Emacs** | `deftheme` `.el` files | `pnpm run package:emacs` | `dist/vibe-themes-emacs.zip` |
| **Vim** | `colors/*.vim` schemes | `pnpm run package:vim` | `dist/vibe-themes-vim.zip` |
| **GTK** | GTK 3/4 CSS theme trees | `pnpm run package:gtk` | `dist/vibe-themes-gtk.zip` |
| **Kate** | KSyntaxHighlighting `.theme` + KDE `.colors` | `pnpm run package:kate` | `dist/vibe-themes-kate.zip` |
| **Helix** | Helix `.toml` themes | `pnpm run package:helix` | `dist/vibe-themes-helix.zip` |
| **bat** | TextMate `.tmTheme` | `pnpm run package:bat` | `dist/vibe-themes-bat.zip` |
| **LaTeX** | TeX Live `.sty` / Beamer | `pnpm run package:latex` | `dist/vibe-themes-latex.zip` |
| **Office** | Word `.dotx` + PowerPoint `.potx` | `pnpm run package:office` | `dist/vibe-themes-office.zip` |
| **OpenDocument** | Writer `.ott` + Impress `.otp` | `pnpm run package:opendocument` | `dist/vibe-themes-opendocument.zip` |

```bash
pnpm run generate:apps        # editor/desktop color schemes
pnpm run generate:templates   # latex + office + opendocument
pnpm run package:apps         # zip/jar into dist/
pnpm run package:ide          # eclipse.jar + intellij.jar/zip
pnpm run package:debs         # Debian packages
```

LaTeX / Office / OpenDocument trees are produced by `scripts/generate-templates.mjs` (also gitignored).
