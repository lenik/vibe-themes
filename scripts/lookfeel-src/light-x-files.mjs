/** X-Files (Light) — declassified records reading room (case-file archive). */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Courier+Prime:ital,wght@0,400;0,700;1,400&family=Libre+Baskerville:wght@400;700",
  fontVars: `--font-display:"Libre Baskerville",Georgia,serif;--font-body:"Courier Prime","Courier New",monospace;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:15px/1.65 var(--font-body)}
.xf-seal{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.9rem clamp(1rem,4vw,3rem);border-bottom:3px double var(--vibe-border);background:var(--vibe-surface-bg)}
.xf-seal h2{margin:0;font:700 1.05rem/1.1 var(--font-display);letter-spacing:.14em;text-transform:uppercase}
.xf-seal h2 small{display:block;font:400 .7rem var(--font-body);letter-spacing:.08em;color:var(--vibe-muted-fg);text-transform:none;margin-top:.2rem}
.xf-seal nav{display:flex;gap:1.2rem;font-size:.8rem;text-transform:uppercase;letter-spacing:.1em;flex-wrap:wrap}
.xf-seal a{color:var(--vibe-action-fg);text-decoration:none}
.xf-desk{max-width:66rem;margin:0 auto;padding:2.2rem clamp(1rem,4vw,2rem) 3rem;display:grid;grid-template-columns:1.25fr .75fr;gap:2rem}
.xf-folder{position:relative;background:var(--vibe-quote-bg);border:1px solid var(--vibe-border);padding:2rem 2.2rem;box-shadow:6px 6px 0 var(--vibe-border)}
.xf-folder::before{content:"";position:absolute;top:-.9rem;left:1.5rem;width:8rem;height:.9rem;background:var(--vibe-quote-bg);border:1px solid var(--vibe-border);border-bottom:0}
.xf-stamp{position:absolute;top:1.4rem;right:1.4rem;padding:.2rem .7rem;border:3px solid var(--vibe-chart-highlight);color:var(--vibe-chart-highlight);font:700 1rem var(--font-display);letter-spacing:.2em;transform:rotate(-8deg);text-transform:uppercase}
.xf-folder .no{font-size:.75rem;letter-spacing:.14em;color:var(--vibe-muted-fg)}
.xf-folder h1{margin:.5rem 0 1rem;font:700 clamp(1.8rem,4.4vw,2.8rem)/1.1 var(--font-display);color:var(--vibe-quote-text)}
.xf-folder p{margin:.7rem 0;color:var(--vibe-quote-text)}
.xf-redact{display:inline-block;background:var(--vibe-window-fg);color:transparent;user-select:none;padding:0 .3rem;line-height:1.1}
.xf-meta{margin-top:1.3rem;display:grid;grid-template-columns:auto 1fr;gap:.2rem 1rem;font-size:.82rem;padding-top:1rem;border-top:1px dashed var(--vibe-border);color:var(--vibe-quote-text)}
.xf-meta b{letter-spacing:.1em;text-transform:uppercase}
.xf-side h3{margin:0 0 .7rem;font:700 .85rem var(--font-display);letter-spacing:.16em;text-transform:uppercase;color:var(--vibe-action-fg)}
.xf-card{background:var(--vibe-card-bg);border:1px solid var(--vibe-border);padding:.85rem 1rem;margin-bottom:.7rem}
.xf-card b{display:block;font:700 .95rem var(--font-display)}
.xf-card span{font-size:.8rem;color:var(--vibe-muted-fg)}
.xf-card em{float:right;font-style:normal;color:var(--vibe-chart-highlight);font-size:.72rem;font-weight:700}
.xf-req{margin-top:1.2rem;padding:1rem;background:var(--vibe-interval-bg);color:var(--vibe-interval-fg);border-left:5px solid var(--vibe-action-fg);font-size:.85rem}
.xf-foot{padding:1rem clamp(1rem,4vw,3rem) 1.6rem;font-size:.75rem;color:var(--vibe-muted-fg);border-top:1px solid var(--vibe-border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem}
@media(max-width:800px){.xf-desk{grid-template-columns:1fr}}
`,
  body: () => `
<main>
  <header class="xf-seal">
    <h2>Federal Records Reading Room<small>Basement level B · Quantico annex · by appointment</small></h2>
    <nav aria-label="Primary"><a href="#case">Open cases</a><a href="#index">Index</a><a href="#foia">FOIA request</a></nav>
  </header>
  <div class="xf-desk">
    <article class="xf-folder" id="case">
      <span class="xf-stamp">Reviewed</span>
      <div class="no">FILE NO. 1013-B · SUBMITTED 24 OCT</div>
      <h1>Unexplained lights over a pine reservoir</h1>
      <p>Three witnesses, one dashcam, and a boat that was <span class="xf-redact">found drifting</span> without its crew. Local sheriff requests federal observation; agents on site report a smell of ozone.</p>
      <p>Subject <span class="xf-redact">Dr. Heller</span> declined interview. Photographs are on microfilm, drawer 9.</p>
      <div class="xf-meta"><b>Agent</b><span>F. Mulder / D. Scully</span><b>Status</b><span>Open — unresolved</span><b>Release</b><span>Partial, 14 pages</span></div>
    </article>
    <aside class="xf-side" id="index">
      <h3>Recently released</h3>
      <div class="xf-card"><em>PDF</em><b>Dutch barn, Iowa</b><span>Crop pattern survey, 1993.</span></div>
      <div class="xf-card"><em>TAPE</em><b>Ice-station audio</b><span>Transcript with six omissions.</span></div>
      <div class="xf-card"><em>MICRO</em><b>Elevator at 6th</b><span>Maintenance log, 3 a.m. entry.</span></div>
      <div class="xf-req" id="foia">Request a record: bring ID, a pencil (no pens), and a reasonable theory. Reading hours 09–16, weekdays.</div>
    </aside>
  </div>
  <footer class="xf-foot"><span>The truth is in the finding aid.</span><span>Photocopies $0.15 per page · no flash photography</span></footer>
</main>`,
  div: () => `
<div class="lf-xf" data-lookfeel-div="light-x-files">
<style>
.lf-xf{font:13px/1.55 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.9rem}
.lf-xf-h{display:flex;justify-content:space-between;padding-bottom:.5rem;border-bottom:3px double var(--vibe-border);font:700 .8rem var(--font-display);letter-spacing:.12em;text-transform:uppercase}
.lf-xf-h span{font:400 .7rem var(--font-body);text-transform:none;color:var(--vibe-muted-fg)}
.lf-xf-f{position:relative;margin-top:.9rem;padding:1rem 1.1rem;background:var(--vibe-quote-bg);border:1px solid var(--vibe-border);box-shadow:4px 4px 0 var(--vibe-border);color:var(--vibe-quote-text)}
.lf-xf-f b{display:block;font:700 1.15rem/1.2 var(--font-display)}
.lf-xf-f s{text-decoration:none;background:var(--vibe-window-fg);color:transparent;padding:0 .25rem}
.lf-xf-f i{position:absolute;right:.7rem;top:.6rem;border:2px solid var(--vibe-chart-highlight);color:var(--vibe-chart-highlight);padding:0 .4rem;font:700 .7rem var(--font-display);letter-spacing:.15em;transform:rotate(-7deg);font-style:normal;text-transform:uppercase}
.lf-xf-r{margin-top:.7rem;padding:.55rem .8rem;background:var(--vibe-interval-bg);color:var(--vibe-interval-fg);border-left:4px solid var(--vibe-action-fg);font-size:.76rem}
</style>
  <div class="lf-xf-h">Federal Records Reading Room<span>Basement B · by appointment</span></div>
  <div class="lf-xf-f"><i>Reviewed</i><b>Unexplained lights over a pine reservoir</b>Boat found <s>drifting here</s> without its crew. Photographs in drawer 9.</div>
  <div class="lf-xf-r">Reading hours 09–16. Bring a pencil (no pens).</div>
</div>`,
};
