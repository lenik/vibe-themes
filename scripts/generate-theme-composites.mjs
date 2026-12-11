#!/usr/bin/env node
/**
 * Per-theme understanding composites — unique HTML layout DNA per family,
 * scheme-tuned copy/chrome for each theme id. Not the Demo portal scenes.
 *
 * Output: home/public/composites/{themeId}.html
 *         home/src/data/composites.json
 */

import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { themeCatalog } from "./theme-catalog.mjs";
import { FAMILY_PROSE } from "./theme-guide-prose.mjs";
import { DESIGN_LANGUAGE } from "./theme-design-language.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "..", "home", "public", "composites");
const dataOut = join(__dirname, "..", "home", "src", "data", "composites.json");

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

/** @param {string} s */
function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Stable small hash for layout variant */
function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/**
 * Family-specific layout builders — each returns { className, html }.
 * Styles rely on --vibe-* tokens so applying the theme recolors the composite.
 */
const LAYOUTS = {
  /** Vertical flacon + layered top/heart/base note bands */
  perfume: (ctx) => ({
    className: "tc tc--perfume",
    html: `
<style>
.tc--perfume{display:grid;grid-template-columns:1fr 1.15fr;gap:1.25rem;min-height:22rem}
.tc--perfume .flacon{position:relative;border-radius:2.2rem 2.2rem .9rem .9rem;background:linear-gradient(165deg,color-mix(in srgb,var(--vibe-surface-bg) 85%,var(--vibe-interval-bg)),var(--vibe-card-bg));border:1px solid var(--vibe-border);box-shadow:0 16px 36px color-mix(in srgb,var(--vibe-window-shadow) 18%,transparent);padding:1.35rem 1rem 1.75rem;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}
.tc--perfume .collar{width:40%;height:.45rem;border-radius:999px;background:linear-gradient(90deg,var(--vibe-quote-glow),color-mix(in srgb,var(--vibe-quote-glow) 55%,var(--vibe-action-fg)));margin-bottom:.65rem}
.tc--perfume .neck{width:16%;height:1.45rem;background:color-mix(in srgb,var(--vibe-panel-bg) 75%,var(--vibe-border));border-radius:.15rem}
.tc--perfume .body{width:64%;flex:1;min-height:7.5rem;margin-top:.35rem;border-radius:1.2rem;background:linear-gradient(180deg,color-mix(in srgb,var(--vibe-interval-bg) 40%,transparent),color-mix(in srgb,var(--vibe-action-fg) 8%,var(--vibe-card-bg)));border:1px solid color-mix(in srgb,var(--vibe-border) 65%,transparent)}
.tc--perfume .notes{display:grid;gap:.55rem;align-content:center}
.tc--perfume .note{display:grid;grid-template-columns:4.5rem 1fr;gap:.55rem;align-items:center}
.tc--perfume .note b{font-size:.62rem;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.tc--perfume .note i{display:block;height:.5rem;border-radius:999px}
.tc--perfume .note.top i{background:color-mix(in srgb,var(--vibe-interval-fg) 35%,var(--vibe-panel-bg));width:72%}
.tc--perfume .note.heart i{background:color-mix(in srgb,var(--vibe-action-fg) 40%,var(--vibe-panel-bg));width:90%}
.tc--perfume .note.base i{background:color-mix(in srgb,var(--vibe-quote-glow) 50%,var(--vibe-panel-bg));width:58%}
.tc--perfume .caption{font-size:.78rem;color:var(--vibe-muted-fg);line-height:1.45;margin:0}
.tc--perfume h3{margin:0 0 .4rem;font-size:1.15rem;color:var(--vibe-window-fg)}
@media(max-width:640px){.tc--perfume{grid-template-columns:1fr}}
</style>
<div class="flacon" aria-hidden="true"><div class="collar"></div><div class="neck"></div><div class="body"></div></div>
<div class="notes">
  <h3>${esc(ctx.title)}</h3>
  <p class="caption">${esc(ctx.craft)}</p>
  <div class="note top"><b>top</b><i></i></div>
  <div class="note heart"><b>heart</b><i></i></div>
  <div class="note base"><b>base</b><i></i></div>
  <p class="caption">${esc(ctx.meaningShort)}</p>
</div>`,
  }),

  /** Compact + lipstick strip */
  makeup: (ctx) => ({
    className: "tc tc--makeup",
    html: `
<style>
.tc--makeup{display:grid;gap:1rem}
.tc--makeup .tray{display:grid;grid-template-columns:1.2fr .8fr;gap:1rem}
.tc--makeup .compact{border-radius:1rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);padding:1rem;min-height:10rem;display:grid;grid-template-columns:1fr 1fr;gap:.75rem}
.tc--makeup .pan{border-radius:50%;border:1px solid var(--vibe-border);background:radial-gradient(circle at 35% 30%,color-mix(in srgb,var(--vibe-quote-glow) 55%,white),var(--vibe-interval-bg))}
.tc--makeup .pan.b{background:radial-gradient(circle at 40% 35%,color-mix(in srgb,var(--vibe-action-fg) 45%,white),var(--vibe-panel-bg))}
.tc--makeup .bullet{border-radius:.35rem .35rem 1.2rem 1.2rem;background:linear-gradient(180deg,var(--vibe-action-fg),color-mix(in srgb,var(--vibe-action-fg) 55%,black));min-height:10rem;box-shadow:0 12px 28px color-mix(in srgb,var(--vibe-window-shadow) 25%,transparent);position:relative}
.tc--makeup .bullet::after{content:"";position:absolute;inset:12% 28% auto;height:18%;border-radius:50% 50% 40% 40%;background:color-mix(in srgb,var(--vibe-action-fg) 70%,white)}
.tc--makeup .copy{padding:.25rem .1rem}
.tc--makeup h3{margin:0 0 .4rem;font-size:1.15rem}
.tc--makeup p{margin:0;font-size:.78rem;color:var(--vibe-muted-fg);line-height:1.45}
@media(max-width:640px){.tc--makeup .tray{grid-template-columns:1fr}}
</style>
<div class="tray">
  <div class="compact" aria-hidden="true"><div class="pan"></div><div class="pan b"></div></div>
  <div class="bullet" aria-hidden="true"></div>
</div>
<div class="copy"><h3>${esc(ctx.title)}</h3><p>${esc(ctx.craft)}</p><p style="margin-top:.55rem">${esc(ctx.meaningShort)}</p></div>`,
  }),

  /** Mangosteen — purple rind cap + white flesh wedges */
  mangosteen: (ctx) => ({
    className: "tc tc--mangosteen",
    html: `
<style>
.tc--mangosteen{display:grid;grid-template-columns:auto 1fr;gap:1.25rem;align-items:center}
.tc--mangosteen .fruit{width:7.5rem;height:7.5rem;border-radius:50%;background:
  radial-gradient(circle at 50% 18%,var(--vibe-interval-fg) 0 8%,transparent 9%),
  radial-gradient(circle at 50% 50%,var(--vibe-surface-bg) 0 38%,var(--vibe-action-fg) 40%);
  border:1px solid var(--vibe-border);box-shadow:0 14px 32px color-mix(in srgb,var(--vibe-window-shadow) 22%,transparent);position:relative}
.tc--mangosteen .fruit::after{content:"";position:absolute;inset:28% 22% 22%;border-radius:40%;background:color-mix(in srgb,var(--vibe-interval-bg) 70%,var(--vibe-surface-bg));border:1px dashed color-mix(in srgb,var(--vibe-border) 60%,transparent)}
.tc--mangosteen h3{margin:0 0 .4rem;font-size:1.15rem}
.tc--mangosteen p{margin:0;font-size:.78rem;color:var(--vibe-muted-fg);line-height:1.45}
.tc--mangosteen .chips{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.85rem}
.tc--mangosteen .chip{font-size:.65rem;padding:.25rem .55rem;border-radius:999px;background:var(--vibe-interval-bg);color:var(--vibe-interval-fg);border:1px solid color-mix(in srgb,var(--vibe-border) 70%,transparent)}
@media(max-width:640px){.tc--mangosteen{grid-template-columns:1fr}}
</style>
<div class="fruit" aria-hidden="true"></div>
<div><h3>${esc(ctx.title)}</h3><p>${esc(ctx.craft)}</p>
<div class="chips"><span class="chip">rind</span><span class="chip">flesh</span><span class="chip">aril</span></div>
<p style="margin-top:.75rem">${esc(ctx.meaningShort)}</p></div>`,
  }),

  /** Cluster of circles */
  grape: (ctx) => ({
    className: "tc tc--grape",
    html: `
<style>
.tc--grape{display:grid;grid-template-columns:.9fr 1.1fr;gap:1.25rem;align-items:center}
.tc--grape .cluster{display:grid;grid-template-columns:repeat(3,1fr);gap:.45rem;padding:1rem;background:color-mix(in srgb,var(--vibe-panel-bg) 80%,transparent);border-radius:1.25rem;border:1px solid var(--vibe-border)}
.tc--grape .berry{aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 30% 28%,color-mix(in srgb,var(--vibe-action-fg) 35%,white),var(--vibe-action-fg));opacity:.92}
.tc--grape .berry:nth-child(3n){background:radial-gradient(circle at 30% 28%,color-mix(in srgb,var(--vibe-interval-fg) 40%,white),var(--vibe-interval-fg))}
.tc--grape .leaf{height:.7rem;grid-column:1/-1;border-radius:999px;background:var(--vibe-interval-fg);opacity:.55;margin:0 15%}
.tc--grape h3{margin:0 0 .4rem;font-size:1.15rem}
.tc--grape p{margin:0;font-size:.78rem;color:var(--vibe-muted-fg);line-height:1.45}
@media(max-width:640px){.tc--grape{grid-template-columns:1fr}}
</style>
<div class="cluster" aria-hidden="true"><div class="berry"></div><div class="berry"></div><div class="berry"></div><div class="berry"></div><div class="berry"></div><div class="berry"></div><div class="leaf"></div></div>
<div><h3>${esc(ctx.title)}</h3><p>${esc(ctx.craft)}</p><p style="margin-top:.65rem">${esc(ctx.meaningShort)}</p></div>`,
  }),

  /** Cutting board + fruit */
  tomato: (ctx) => ({
    className: "tc tc--tomato",
    html: `
<style>
.tc--tomato{display:grid;gap:1rem}
.tc--tomato .board{border-radius:1rem;background:linear-gradient(135deg,var(--vibe-panel-bg),var(--vibe-card-bg));border:1px solid var(--vibe-border);padding:1.25rem;display:flex;gap:1rem;align-items:center;min-height:11rem}
.tc--tomato .fruit{width:6.5rem;height:6.5rem;border-radius:45% 55% 48% 52%;background:radial-gradient(circle at 35% 30%,color-mix(in srgb,var(--vibe-action-fg) 40%,white),var(--vibe-action-fg));box-shadow:inset -10px -12px 0 color-mix(in srgb,var(--vibe-action-fg) 70%,black);position:relative}
.tc--tomato .fruit::before{content:"";position:absolute;top:-.35rem;left:42%;width:1rem;height:.7rem;background:var(--vibe-interval-fg);border-radius:40%}
.tc--tomato .gel{flex:1;height:2.2rem;border-radius:999px;background:color-mix(in srgb,var(--vibe-quote-glow) 45%,var(--vibe-interval-bg));border:1px dashed color-mix(in srgb,var(--vibe-border) 80%,transparent)}
.tc--tomato h3{margin:0 0 .35rem;font-size:1.15rem}
.tc--tomato p{margin:0;font-size:.78rem;color:var(--vibe-muted-fg);line-height:1.45}
</style>
<div class="board" aria-hidden="true"><div class="fruit"></div><div class="gel"></div></div>
<h3>${esc(ctx.title)}</h3><p>${esc(ctx.craft)}</p><p style="margin-top:.55rem">${esc(ctx.meaningShort)}</p>`,
  }),

  /** Stage + barre — refined, quiet geometry */
  ballet: (ctx) => ({
    className: "tc tc--ballet",
    html: `
<style>
.tc--ballet{display:grid;gap:1rem}
.tc--ballet .stage{min-height:12rem;border-radius:.35rem;background:
  linear-gradient(180deg,var(--vibe-card-bg) 0 62%,color-mix(in srgb,var(--vibe-quote-glow) 18%,var(--vibe-panel-bg)) 62% 64%,var(--vibe-panel-bg) 64%),
  var(--vibe-card-bg);
  border:1px solid var(--vibe-border);position:relative;overflow:hidden}
.tc--ballet .barre{position:absolute;left:10%;right:10%;top:36%;height:.28rem;background:color-mix(in srgb,var(--vibe-interval-fg) 85%,var(--vibe-border));border-radius:1px;box-shadow:0 2.4rem 0 color-mix(in srgb,var(--vibe-interval-fg) 40%,transparent)}
.tc--ballet .tulle{position:absolute;left:44%;bottom:16%;width:2.6rem;height:4.6rem;border-radius:50% 50% 42% 42%;background:color-mix(in srgb,var(--vibe-surface-bg) 82%,var(--vibe-action-fg));border:1px solid color-mix(in srgb,var(--vibe-border) 55%,transparent);opacity:.92}
.tc--ballet .spot{position:absolute;left:50%;top:8%;width:42%;height:28%;transform:translateX(-50%);background:radial-gradient(ellipse,color-mix(in srgb,var(--vibe-quote-glow) 28%,transparent),transparent 70%)}
.tc--ballet h3{margin:0 0 .35rem;font-size:1.15rem;letter-spacing:.02em}
.tc--ballet p{margin:0;font-size:.78rem;color:var(--vibe-muted-fg);line-height:1.45}
</style>
<div class="stage" aria-hidden="true"><div class="spot"></div><div class="barre"></div><div class="tulle"></div></div>
<h3>${esc(ctx.title)}</h3><p>${esc(ctx.craft)}</p><p style="margin-top:.55rem">${esc(ctx.meaningShort)}</p>`,
  }),

  /** Knit — yarn ball + stitch rows */
  knit: (ctx) => ({
    className: "tc tc--knit",
    html: `
<style>
.tc--knit{display:grid;grid-template-columns:auto 1fr;gap:1.2rem;align-items:center}
.tc--knit .yarn{width:6.2rem;height:6.2rem;border-radius:50%;background:
  repeating-conic-gradient(from 20deg,var(--vibe-action-fg) 0 12deg,color-mix(in srgb,var(--vibe-action-fg) 70%,var(--vibe-interval-fg)) 12deg 24deg);
  box-shadow:inset 0 0 0 .55rem color-mix(in srgb,var(--vibe-panel-bg) 55%,transparent),0 12px 28px color-mix(in srgb,var(--vibe-window-shadow) 22%,transparent);border:1px solid var(--vibe-border)}
.tc--knit .stitches{display:grid;gap:.35rem;margin-top:.75rem}
.tc--knit .stitches i{display:block;height:.45rem;border-radius:999px;background:color-mix(in srgb,var(--vibe-interval-fg) 35%,var(--vibe-panel-bg))}
.tc--knit .stitches i:nth-child(2){width:85%;background:color-mix(in srgb,var(--vibe-action-fg) 28%,var(--vibe-panel-bg))}
.tc--knit .stitches i:nth-child(3){width:70%;background:color-mix(in srgb,var(--vibe-quote-glow) 40%,var(--vibe-panel-bg))}
.tc--knit h3{margin:0 0 .35rem;font-size:1.15rem}
.tc--knit p{margin:0;font-size:.78rem;color:var(--vibe-muted-fg);line-height:1.45}
@media(max-width:640px){.tc--knit{grid-template-columns:1fr}}
</style>
<div class="yarn" aria-hidden="true"></div>
<div><h3>${esc(ctx.title)}</h3><p>${esc(ctx.craft)}</p>
<div class="stitches" aria-hidden="true"><i></i><i></i><i></i></div>
<p style="margin-top:.65rem">${esc(ctx.meaningShort)}</p></div>`,
  }),

  /** CRT / terminal */
  terminal: (ctx) => ({
    className: "tc tc--term",
    html: `
<style>
.tc--term{border-radius:.75rem;border:1px solid var(--vibe-border);background:var(--vibe-window-bg);overflow:hidden;box-shadow:0 16px 36px color-mix(in srgb,var(--vibe-window-shadow) 24%,transparent)}
.tc--term .bar{display:flex;gap:.4rem;padding:.55rem .75rem;background:var(--vibe-panel-bg);border-bottom:1px solid var(--vibe-border)}
.tc--term .dot{width:.55rem;height:.55rem;border-radius:50%;background:var(--vibe-action-fg)}
.tc--term .dot:nth-child(2){background:var(--vibe-quote-glow)}
.tc--term .dot:nth-child(3){background:var(--vibe-interval-fg)}
.tc--term pre{margin:0;padding:1rem 1.1rem 1.25rem;font:0.78rem/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--vibe-window-fg);white-space:pre-wrap}
.tc--term .prompt{color:var(--vibe-action-fg)}
.tc--term .cyan{color:var(--vibe-interval-fg)}
.tc--term .dim{color:var(--vibe-muted-fg)}
</style>
<div class="bar" aria-hidden="true"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>
<pre><span class="prompt">${esc(ctx.title)}</span> <span class="dim">· ${esc(ctx.scheme)}</span>
<span class="cyan">${esc(ctx.craft.slice(0, 120))}${ctx.craft.length > 120 ? "…" : ""}</span>

<span class="dim">${esc(ctx.meaningShort)}</span></pre>`,
  }),

  /** Manuscript / ink */
  ink: (ctx) => ({
    className: "tc tc--ink",
    html: `
<style>
.tc--ink{display:grid;gap:.85rem;padding:1.25rem;border-radius:0;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);box-shadow:4px 4px 0 color-mix(in srgb,var(--vibe-window-shadow) 18%,transparent)}
.tc--ink .seal{width:2.4rem;height:2.4rem;background:var(--vibe-action-fg);color:var(--vibe-surface-bg);display:grid;place-items:center;font-size:.7rem;font-weight:700;margin-left:auto}
.tc--ink h3{margin:0;font-size:1.2rem;letter-spacing:.04em}
.tc--ink .rule{height:1px;background:color-mix(in srgb,var(--vibe-border) 80%,transparent)}
.tc--ink p{margin:0;font-size:.8rem;line-height:1.55;color:var(--vibe-muted-fg)}
.tc--ink .glow{color:var(--vibe-interval-fg)}
</style>
<div class="seal" aria-hidden="true">印</div>
<h3>${esc(ctx.title)}</h3><div class="rule"></div>
<p>${esc(ctx.craft)}</p>
<p class="glow">${esc(ctx.meaningShort)}</p>`,
  }),

  /** Gallery still-life cards */
  gallery: (ctx) => ({
    className: "tc tc--gallery",
    html: `
<style>
.tc--gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:.65rem}
.tc--gallery .tile{aspect-ratio:3/4;border-radius:.35rem;border:1px solid var(--vibe-border);background:linear-gradient(160deg,var(--vibe-panel-bg),var(--vibe-card-bg));position:relative}
.tc--gallery .tile:nth-child(2){background:linear-gradient(160deg,var(--vibe-interval-bg),var(--vibe-card-bg))}
.tc--gallery .tile:nth-child(3){background:linear-gradient(160deg,color-mix(in srgb,var(--vibe-action-fg) 18%,var(--vibe-panel-bg)),var(--vibe-card-bg))}
.tc--gallery .tile span{position:absolute;left:.5rem;right:.5rem;bottom:.5rem;font-size:.62rem;color:var(--vibe-muted-fg)}
.tc--gallery .foot{grid-column:1/-1;margin-top:.35rem}
.tc--gallery h3{margin:0 0 .35rem;font-size:1.1rem}
.tc--gallery p{margin:0;font-size:.78rem;color:var(--vibe-muted-fg);line-height:1.45}
@media(max-width:640px){.tc--gallery{grid-template-columns:1fr 1fr}.tc--gallery .tile:nth-child(3){grid-column:1/-1;aspect-ratio:16/7}}
</style>
<div class="tile" aria-hidden="true"><span>shell</span></div>
<div class="tile" aria-hidden="true"><span>interval</span></div>
<div class="tile" aria-hidden="true"><span>action</span></div>
<div class="foot"><h3>${esc(ctx.title)}</h3><p>${esc(ctx.craft)}</p><p style="margin-top:.5rem">${esc(ctx.meaningShort)}</p></div>`,
  }),

  /** Calendar / festival strip */
  festival: (ctx) => ({
    className: "tc tc--fest",
    html: `
<style>
.tc--fest{display:grid;gap:.85rem}
.tc--fest .ribbon{display:flex;gap:.4rem}
.tc--fest .ribbon i{flex:1;height:2.4rem;border-radius:.4rem;background:var(--vibe-action-fg)}
.tc--fest .ribbon i:nth-child(2){background:var(--vibe-quote-glow)}
.tc--fest .ribbon i:nth-child(3){background:var(--vibe-interval-fg)}
.tc--fest .ribbon i:nth-child(4){background:color-mix(in srgb,var(--vibe-action-fg) 40%,var(--vibe-panel-bg))}
.tc--fest .card{padding:1rem;border-radius:.85rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.tc--fest h3{margin:0 0 .35rem;font-size:1.15rem}
.tc--fest p{margin:0;font-size:.78rem;color:var(--vibe-muted-fg);line-height:1.45}
</style>
<div class="ribbon" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<div class="card"><h3>${esc(ctx.title)}</h3><p>${esc(ctx.craft)}</p><p style="margin-top:.55rem">${esc(ctx.meaningShort)}</p></div>`,
  }),

  /** Landscape band for country */
  country: (ctx) => ({
    className: "tc tc--land",
    html: `
<style>
.tc--land{display:grid;gap:.85rem}
.tc--land .horizon{height:9.5rem;border-radius:1rem;overflow:hidden;border:1px solid var(--vibe-border);background:
  linear-gradient(180deg,var(--vibe-interval-bg) 0 42%,var(--vibe-action-fg) 42% 44%,var(--vibe-panel-bg) 44% 70%,var(--vibe-card-bg) 70%);
  position:relative}
.tc--land .horizon::after{content:"";position:absolute;left:12%;bottom:22%;width:28%;height:28%;background:var(--vibe-quote-glow);opacity:.35;border-radius:50%;filter:blur(1px)}
.tc--land h3{margin:0 0 .35rem;font-size:1.15rem}
.tc--land p{margin:0;font-size:.78rem;color:var(--vibe-muted-fg);line-height:1.45}
</style>
<div class="horizon" aria-hidden="true"></div>
<h3>${esc(ctx.title)}</h3><p>${esc(ctx.craft)}</p><p style="margin-top:.55rem">${esc(ctx.meaningShort)}</p>`,
  }),

  /** Soft persona dossier */
  persona: (ctx) => ({
    className: "tc tc--persona",
    html: `
<style>
.tc--persona{display:grid;grid-template-columns:auto 1fr;gap:1rem;padding:1rem;border-radius:1.15rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.tc--persona .avatar{width:4.5rem;height:4.5rem;border-radius:50%;background:
  radial-gradient(circle at 35% 30%,color-mix(in srgb,var(--vibe-quote-glow) 50%,white),var(--vibe-action-fg));
  border:3px solid color-mix(in srgb,var(--vibe-interval-bg) 70%,transparent)}
.tc--persona .meta{display:flex;flex-wrap:wrap;gap:.35rem;margin:.55rem 0 .15rem}
.tc--persona .meta span{font-size:.62rem;padding:.2rem .45rem;border-radius:999px;background:var(--vibe-interval-bg);color:var(--vibe-interval-fg)}
.tc--persona h3{margin:0;font-size:1.15rem}
.tc--persona p{margin:0;font-size:.78rem;color:var(--vibe-muted-fg);line-height:1.45}
@media(max-width:640px){.tc--persona{grid-template-columns:1fr}.tc--persona .avatar{width:3.6rem;height:3.6rem}}
</style>
<div class="avatar" aria-hidden="true"></div>
<div>
  <h3>${esc(ctx.title)}</h3>
  <div class="meta"><span>${esc(ctx.scheme)}</span><span>${esc(ctx.family)}</span></div>
  <p>${esc(ctx.craft)}</p>
  <p style="margin-top:.55rem">${esc(ctx.meaningShort)}</p>
</div>`,
  }),

  /** Default editorial split */
  default: (ctx) => ({
    className: "tc tc--default",
    html: `
<style>
.tc--default{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.tc--default .swatch-col{display:grid;gap:.45rem}
.tc--default .sw{height:2.4rem;border-radius:.45rem;border:1px solid color-mix(in srgb,var(--vibe-border) 70%,transparent)}
.tc--default .sw.a{background:var(--vibe-window-bg)}
.tc--default .sw.b{background:var(--vibe-action-fg)}
.tc--default .sw.c{background:var(--vibe-interval-bg)}
.tc--default .sw.d{background:var(--vibe-quote-glow)}
.tc--default h3{margin:0 0 .4rem;font-size:1.15rem}
.tc--default p{margin:0;font-size:.78rem;color:var(--vibe-muted-fg);line-height:1.45}
@media(max-width:640px){.tc--default{grid-template-columns:1fr}}
</style>
<div class="swatch-col" aria-hidden="true"><div class="sw a"></div><div class="sw b"></div><div class="sw c"></div><div class="sw d"></div></div>
<div><h3>${esc(ctx.title)}</h3><p>${esc(ctx.craft)}</p><p style="margin-top:.55rem">${esc(ctx.meaningShort)}</p></div>`,
  }),
};

const FAMILY_LAYOUT = {
  Perfume: "perfume",
  Makeup: "makeup",
  Grape: "grape",
  Tomato: "tomato",
  Mangosteen: "mangosteen",
  Ballet: "ballet",
  Knit: "knit",
  "MS-DOS": "terminal",
  "Matrix-II": "terminal",
  "Windows-95": "terminal",
  OSX: "terminal",
  Liaozhai: "ink",
  Thrones: "ink",
  "Resident-Evil": "ink",
  "X-Files": "ink",
  Morandi: "gallery",
  Aroma: "gallery",
  Yesterday: "gallery",
};

function layoutKey(entry) {
  if (FAMILY_LAYOUT[entry.family]) return FAMILY_LAYOUT[entry.family];
  if (entry.group === "persona") return "persona";
  if (entry.group === "festival") return "festival";
  if (entry.group === "country") return "country";
  const variants = ["gallery", "default", "persona", "ink"];
  return variants[hash(entry.family) % variants.length];
}

/** @type {Record<string, { family: string, layout: string }>} */
const index = {};

for (const entry of themeCatalog) {
  const prose = FAMILY_PROSE[entry.family] || {};
  const lang = DESIGN_LANGUAGE[entry.family] || {};
  const craft =
    (entry.type === "dark" ? lang.dark || prose.dark : lang.light || prose.light) ||
    prose.meaning ||
    "";
  const meaning = lang.meaning || prose.meaning || "";
  const ctx = {
    title: entry.label,
    family: entry.family,
    scheme: entry.type,
    craft,
    meaningShort: meaning.length > 180 ? `${meaning.slice(0, 177)}…` : meaning,
  };
  const key = layoutKey(entry);
  // Scheme-specific layout tweak: dark terminal vs light uses same builder but class suffix
  const built = (LAYOUTS[key] || LAYOUTS.default)(ctx);
  const html = `<div class="${built.className}" data-theme-composite="${esc(entry.id)}" data-family="${esc(entry.family)}" data-scheme="${esc(entry.type)}">${built.html}</div>`;
  writeFileSync(join(outDir, `${entry.id}.html`), html);
  index[entry.id] = { family: entry.family, layout: key };
}

writeFileSync(dataOut, JSON.stringify({ generatedAt: new Date().toISOString(), themes: index }, null, 2) + "\n");
console.log(`wrote ${Object.keys(index).length} composites → home/public/composites/`);
