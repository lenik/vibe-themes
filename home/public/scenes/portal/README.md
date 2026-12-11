# Portal scene (modular)

Persona Study board markup lives here as ordered HTML parts. `demo.js` loads
`manifest.json` and concatenates `parts` into the `#scene-portal` panel.

| Part | Contents |
|------|----------|
| `00-shell-open` / `12-shell-close` | `.ps-frame` / `.ps-site` wrappers |
| `01-nav` | Academy sidebar |
| `02-body-open` / `10-board-close` | `.ps-body` / `.ps-board` open+close |
| `03-hero` | Campus hero |
| `05-pin-residence` … `09-pin-study` | Five `[data-atmos-pin]` contexts (keep each pin’s before/gallery/after together) |
| `11-footer` | Full-width footer |

Keep each atmosphere pin (open tag → gallery → trailing woven → close) inside one
file so GSAP pin targets stay intact when editing.
