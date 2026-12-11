/** X-Files (Dark) — fringe-watch sightings dashboard and tape hotline. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Oswald:wght@400;500;600&family=Overpass+Mono:wght@400;600",
  fontVars: `--font-display:"Oswald","Arial Narrow",sans-serif;--font-body:"Overpass Mono",ui-monospace,monospace;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:13.5px/1.6 var(--font-body)}
.fw{max-width:72rem;margin:0 auto;padding:1.2rem clamp(1rem,3vw,2rem) 2.5rem}
.fw-top{display:flex;justify-content:space-between;align-items:flex-end;gap:1rem;border-bottom:1px solid var(--vibe-border);padding-bottom:.8rem}
.fw-top h1{margin:0;font:600 2rem/1 var(--font-display);letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-action-fg)}
.fw-top h1 span{color:var(--vibe-chart-highlight)}
.fw-top p{margin:0;font-size:.75rem;color:var(--vibe-muted-fg);text-align:right}
.fw-live{display:inline-block;width:.55rem;height:.55rem;border-radius:50%;background:var(--vibe-chart-highlight);margin-right:.4rem;animation:fw-p 1.4s infinite}
@keyframes fw-p{50%{opacity:.25}}
.fw-grid{display:grid;grid-template-columns:1.6fr 1fr;gap:1rem;margin-top:1rem}
.fw-map{position:relative;min-height:22rem;border:1px solid var(--vibe-border);background:linear-gradient(var(--vibe-border) 1px,transparent 1px) 0 0/100% 2.4rem,linear-gradient(90deg,var(--vibe-border) 1px,transparent 1px) 0 0/3rem 100%,var(--vibe-surface-bg);overflow:hidden}
.fw-map::after{content:"US-EAST / CASCADES / PLAINS";position:absolute;left:.8rem;bottom:.6rem;font-size:.68rem;letter-spacing:.2em;color:var(--vibe-muted-fg)}
.fw-pin{position:absolute;width:.9rem;height:.9rem;border-radius:50%;background:var(--vibe-chart-highlight);box-shadow:0 0 0 4px var(--vibe-quote-bg),0 0 14px var(--vibe-chart-highlight)}
.fw-pin.g{background:var(--vibe-action-fg);box-shadow:0 0 0 4px var(--vibe-quote-bg),0 0 14px var(--vibe-action-fg)}
.fw-pin b{position:absolute;left:1.3rem;top:-.1rem;white-space:nowrap;font:500 .72rem var(--font-display);letter-spacing:.1em;color:var(--vibe-window-fg);text-transform:uppercase}
.fw-log{border:1px solid var(--vibe-border);background:var(--vibe-card-bg)}
.fw-log h2{margin:0;padding:.55rem .8rem;font:500 .85rem var(--font-display);letter-spacing:.2em;text-transform:uppercase;background:var(--vibe-prompt-bg);border-bottom:1px solid var(--vibe-border);color:var(--vibe-interval-fg)}
.fw-ev{padding:.7rem .8rem;border-bottom:1px dashed var(--vibe-border)}
.fw-ev time{font-size:.68rem;color:var(--vibe-muted-fg)}
.fw-ev b{display:block;font:500 1rem var(--font-display);letter-spacing:.05em}
.fw-ev span{font-size:.78rem;color:var(--vibe-muted-fg)}
.fw-ev em{font-style:normal;float:right;color:var(--vibe-quote-glow);font-size:.72rem}
.fw-tapes{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-top:1rem}
.fw-tape{padding:1rem;border:1px solid var(--vibe-border);background:var(--vibe-quote-bg);color:var(--vibe-quote-text)}
.fw-tape i{display:block;height:3rem;margin-bottom:.6rem;background:repeating-linear-gradient(90deg,var(--vibe-quote-glow) 0 2px,transparent 2px 5px);mask-image:linear-gradient(90deg,transparent,var(--vibe-window-fg) 20%,var(--vibe-window-fg) 80%,transparent);opacity:.7}
.fw-tape b{font:500 1rem var(--font-display);letter-spacing:.1em;text-transform:uppercase}
.fw-tape p{margin:.3rem 0 0;font-size:.78rem}
.fw-hot{margin-top:1rem;padding:.8rem 1rem;border:1px solid var(--vibe-action-fg);display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;color:var(--vibe-action-fg)}
.fw-hot b{font:600 1.3rem var(--font-display);letter-spacing:.12em}
@media(max-width:800px){.fw-grid,.fw-tapes{grid-template-columns:1fr}}
`,
  body: () => `
<main class="fw">
  <header class="fw-top">
    <h1>Fringe<span>Watch</span> Network</h1>
    <p><span class="fw-live"></span>live · 38 reports in the last 24h<br>data-quality: questionable, by design</p>
  </header>
  <section class="fw-grid">
    <div class="fw-map" aria-label="Sightings map">
      <div class="fw-pin" style="left:18%;top:26%"><b>Spokane · lights</b></div>
      <div class="fw-pin g" style="left:46%;top:48%"><b>Roswell Rd · hum</b></div>
      <div class="fw-pin" style="left:71%;top:30%"><b>Bellefleur · fog</b></div>
      <div class="fw-pin g" style="left:62%;top:68%"><b>Tunnel 9 · static</b></div>
      <div class="fw-pin" style="left:30%;top:72%"><b>Skyland · triangle</b></div>
    </div>
    <aside class="fw-log">
      <h2>Signal log</h2>
      <div class="fw-ev"><time>02:14 · Tue</time><em>CONF 61%</em><b>Triangle over reservoir</b><span>Silent, three lights, 40 seconds.</span></div>
      <div class="fw-ev"><time>00:51 · Tue</time><em>CONF 34%</em><b>Ham radio, ch. 7</b><span>A counting voice, in Latin, again.</span></div>
      <div class="fw-ev"><time>23:20 · Mon</time><em>CONF 78%</em><b>Barn, no cattle</b><span>Circle flattened overnight. Smell of ozone.</span></div>
    </aside>
  </section>
  <section class="fw-tapes">
    <article class="fw-tape"><i></i><b>Tape 112 · Hum</b><p>Four minutes of 60Hz that wasn't coming from the mains.</p></article>
    <article class="fw-tape"><i></i><b>Tape 087 · Dispatch</b><p>Sheriff's office, unedited. Operator asks the caller to repeat the color.</p></article>
    <article class="fw-tape"><i></i><b>Tape 030 · Elevator</b><p>Doors open on the wrong floor. It was quiet. Too quiet.</p></article>
  </section>
  <div class="fw-hot"><b>HOTLINE 555-0147</b><span>Leave a message after the tone. Say what you saw. Say it once.</span></div>
</main>`,
  div: () => `
<div class="lf-fw" data-lookfeel-div="dark-x-files">
<style>
.lf-fw{font:12.5px/1.55 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.9rem}
.lf-fw-t{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid var(--vibe-border);padding-bottom:.5rem}
.lf-fw-t b{font:600 1.3rem var(--font-display);letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-fw-t span{font-size:.68rem;color:var(--vibe-muted-fg)}
.lf-fw-g{display:grid;grid-template-columns:1.3fr 1fr;gap:.6rem;margin-top:.7rem}
.lf-fw-m{min-height:7rem;position:relative;border:1px solid var(--vibe-border);background:linear-gradient(var(--vibe-border) 1px,transparent 1px) 0 0/100% 1.6rem,linear-gradient(90deg,var(--vibe-border) 1px,transparent 1px) 0 0/2rem 100%,var(--vibe-surface-bg)}
.lf-fw-m i{position:absolute;width:.7rem;height:.7rem;border-radius:50%;background:var(--vibe-chart-highlight);box-shadow:0 0 10px var(--vibe-chart-highlight)}
.lf-fw-l{border:1px solid var(--vibe-border);background:var(--vibe-card-bg)}
.lf-fw-l div{padding:.4rem .6rem;border-bottom:1px dashed var(--vibe-border);font-size:.74rem}
.lf-fw-l b{display:block;font:500 .9rem var(--font-display);letter-spacing:.05em}
@media(max-width:560px){.lf-fw-g{grid-template-columns:1fr}}
</style>
  <div class="lf-fw-t"><b>FringeWatch</b><span>38 reports / 24h</span></div>
  <div class="lf-fw-g">
    <div class="lf-fw-m"><i style="left:20%;top:30%"></i><i style="left:55%;top:55%;background:var(--vibe-action-fg)"></i><i style="left:75%;top:25%"></i></div>
    <div class="lf-fw-l"><div><b>Triangle over reservoir</b>02:14 · CONF 61%</div><div><b>Ham radio, ch. 7</b>00:51 · CONF 34%</div></div>
  </div>
</div>`,
};
