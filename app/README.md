# App theme packages

Generated theme plugins/extensions for editors and desktops.
Source of truth remains the shared HSL palettes under `scripts/`.
The VS Code extension lives in `app/vscode/` and depends on the `vibe-themes` library.

| App | Layout | Package script | Artifact |
|-----|--------|----------------|----------|
| **Web** | CSS vars + corner switcher (`vibe-themes/web`, `demo/`) | `pnpm run demo` | static `web/` + demo site |
| **VS Code** | Extension (`vibe-themes-vscode`) | `pnpm run package:vscode` | `app/vscode/*.vsix` |
| **Eclipse** | e4 CSS plug-in + `.epf` syntax prefs | `pnpm run package:eclipse` | `dist/vibe-themes-eclipse.jar` |
| **IntelliJ** | `bundledColorScheme` plugin | `pnpm run package:intellij` | `dist/vibe-themes-intellij.jar` |
| **Emacs** | `deftheme` `.el` files | `pnpm run package:emacs` | `dist/vibe-themes-emacs.zip` |
| **Vim** | `colors/*.vim` schemes | `pnpm run package:vim` | `dist/vibe-themes-vim.zip` |
| **GTK** | GTK 3/4 CSS theme trees | `pnpm run package:gtk` | `dist/vibe-themes-gtk.zip` |

```bash
pnpm run generate:apps   # regenerate app/{eclipse,intellij,emacs,vim,gtk}/
pnpm run package:apps    # generate + package eclipse/intellij/emacs/vim/gtk into dist/
```

Trees under `app/eclipse`, `app/intellij`, `app/emacs`, `app/vim`, and `app/gtk` are **generated** — edit palettes, not these files.
