/** Canada (Dark) — Aurora Line: northern-lights observatory night log. */
export default {
  fonts: "Space+Grotesk:wght@400;500;700&family=Instrument+Serif:ital@0;1",
  fontVars: `--font-display:"Instrument Serif",Georgia,serif;--font-body:"Space Grotesk",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.al-sky{position:relative;min-height:26rem;padding:2rem clamp(1.2rem,5vw,4rem) 3rem;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;background:var(--vibe-surface-bg)}
.al-sky::before{content:"";position:absolute;inset:-20% -10% auto;height:120%;background:conic-gradient(from 200deg at 30% 100%,transparent,var(--vibe-quote-glow),transparent 25%,var(--vibe-action-fg),transparent 45%);filter:blur(60px);opacity:.35}
.al-sky>*{position:relative}
.al-nav{display:flex;justify-content:space-between;font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.al-nav b{color:var(--vibe-chart-highlight);letter-spacing:.3em}
.al-sky h1{margin:0;font:400 clamp(3rem,9vw,7rem)/.9 var(--font-display);max-width:10ch;color:var(--vibe-chart-highlight)}
.al-sky h1 i{color:var(--vibe-action-fg)}
.al-sky p{max-width:26rem;margin:1rem 0 0;line-height:1.6;color:var(--vibe-muted-fg)}
.al-log{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--vibe-border);border-top:1px solid var(--vibe-border);border-bottom:1px solid var(--vibe-border)}
.al-log div{background:var(--vibe-panel-bg);padding:1.4rem 1.2rem}
.al-log small{display:block;font-size:.65rem;letter-spacing:.16em;text-transform:uppercase;color:var(--vibe-action-fg)}
.al-log b{display:block;margin:.5rem 0 .3rem;font:400 2.4rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.al-log span{font-size:.8rem;color:var(--vibe-muted-fg);line-height:1.5}
.al-notes{max-width:44rem;margin:0 auto;padding:3rem 1.2rem 4rem}
.al-notes h2{font:400 2rem/1.1 var(--font-display);margin:0 0 1.2rem;color:var(--vibe-chart-highlight)}
.al-notes p{line-height:1.75;color:var(--vibe-muted-fg)}
.al-notes blockquote{margin:1.6rem 0;padding:1.2rem 1.4rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:italic 400 1.4rem/1.35 var(--font-display);border-left:3px solid var(--vibe-quote-glow)}
@media(max-width:720px){.al-log{grid-template-columns:1fr 1fr}}
`,
  body: () => `
<header class="al-sky">
  <nav class="al-nav"><b>Aurora Line</b><span>Yellowknife · 62.4° N</span></nav>
  <div><h1>Night shift on the <i>ninth</i> parallel</h1><p>A volunteer observatory log: thermos coffee, a camera on a frozen tripod, and a sky that decides when to start.</p></div>
</header>
<section class="al-log">
  <div><small>Mon · 23:10</small><b>Kp 4</b><span>Green curtain over Prelude Lake, forty minutes.</span></div>
  <div><small>Tue · 01:45</small><b>−31°</b><span>Lens froze. Hand-warmer rescue. Worth it.</span></div>
  <div><small>Thu · 22:30</small><b>Kp 6</b><span>Violet fringe, ravens complaining.</span></div>
  <div><small>Sat · 03:05</small><b>Clear</b><span>Milky Way, no aurora. Quietest night of the week.</span></div>
</section>
<section class="al-notes">
  <h2>Why we log by hand</h2>
  <p>Satellites forecast the storm; only a person on the ice can say how it felt. We keep a paper ledger next to the cabin stove and read yesterday's entry before tonight's first photo.</p>
  <blockquote>“If the sky is quiet, listen to the lake — it cracks like applause.”</blockquote>
  <p>Visitors welcome between 21:00 and 04:00. Bring wool, patience, and a flask.</p>
</section>`,
  div: () => `
<div class="lf-al" data-lookfeel-div="dark-country-canada">
<style>
.lf-al{font-family:var(--font-body);background:var(--vibe-surface-bg);color:var(--vibe-window-fg)}
.lf-al-s{position:relative;padding:1.4rem 1.2rem;overflow:hidden}
.lf-al-s::before{content:"";position:absolute;inset:-40% 0 auto;height:140%;background:conic-gradient(from 200deg at 30% 100%,transparent,var(--vibe-quote-glow),transparent 25%,var(--vibe-action-fg),transparent 45%);filter:blur(40px);opacity:.35}
.lf-al-s>*{position:relative}
.lf-al-s small{font-size:.62rem;letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lf-al-s b{display:block;margin-top:.4rem;font:400 2.2rem/.95 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-al-r{display:grid;grid-template-columns:repeat(2,1fr);gap:1px;background:var(--vibe-border)}
.lf-al-r div{background:var(--vibe-panel-bg);padding:.8rem 1rem;font-size:.72rem;color:var(--vibe-muted-fg)}
.lf-al-r strong{display:block;font:400 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
</style>
<div class="lf-al-s"><small>Yellowknife · 62.4° N</small><b>Aurora Line</b></div>
<div class="lf-al-r"><div><strong>Kp 4</strong>Mon 23:10 · green curtain</div><div><strong>−31°</strong>Tue 01:45 · lens froze</div></div>
</div>`,
};
