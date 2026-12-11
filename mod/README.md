# mod/ — related packages for Kate menu grouping

Local checkouts of KDE frameworks used by Vibe Themes’ Kate integration.
Full trees live under `build/mod/` (gitignored); `mod/<name>` are symlinks
so `zfr detect` stays on the packaging language instead of scanning KF C++.

| Directory | Role |
|-----------|------|
| `kcolorscheme` | `GroupRole` / `[General] Group=` on color schemes |
| `kconfigwidgets` | Window Color Scheme menu groups by `Group=` |
| `ktexteditor` | Editor Color Theme menu groups by `metadata.group` |
| `kate` | Upstream Kate app reference (optional; keep outside this tree) |

Build overlays with CMake under each tree’s own `build/`, then package as
`vibe-kf6*` debs. Do not commit these checkouts into vibe-themes.

Window Color Scheme submenus need `vibe-kf6configwidgets` (and
`vibe-kf6colorscheme`) at runtime. If Kate still shows a flat list, check
`ldd $(which kate) | grep ConfigWidgets` — a `/usr/local/...` lib shadows the
vibe `.so` in `/usr/lib` (move the local copy aside, then restart Kate).
