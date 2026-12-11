/** Knit (Dark) — winter Fair Isle knit-along club with chart grid and schedule. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Alegreya:ital,wght@0,400;0,500;0,700;1,400&family=Alegreya+Sans:wght@400;500;700",
  fontVars: `--font-display:"Alegreya",Georgia,serif;--font-body:"Alegreya Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:400 17px/1.6 var(--font-body)}
.kal{max-width:66rem;margin:0 auto;padding:0 clamp(1.2rem,4vw,2.5rem) 3rem}
.kal-top{display:flex;justify-content:space-between;align-items:center;padding:1.4rem 0;gap:1rem;flex-wrap:wrap;border-bottom:1px solid var(--vibe-border)}
.kal-top b{font:italic 700 1.8rem var(--font-display);color:var(--vibe-chart-highlight)}
.kal-top nav{display:flex;gap:1.5rem;font-weight:500;font-size:.95rem}
.kal-top a{color:var(--vibe-muted-fg);text-decoration:none}
.kal-hero{display:grid;grid-template-columns:1fr 20rem;gap:2.4rem;padding:2.6rem 0;align-items:center}
.kal-hero small{font-size:.8rem;letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-action-fg);font-weight:700}
.kal-hero h1{margin:.5rem 0 .8rem;font:italic 700 clamp(2.4rem,5.4vw,4rem)/1.04 var(--font-display)}
.kal-hero p{margin:0 0 1.3rem;color:var(--vibe-muted-fg);max-width:29rem}
.kal-join{display:inline-block;padding:.7rem 1.6rem;border:2px solid var(--vibe-action-fg);color:var(--vibe-action-fg);text-decoration:none;font-weight:700;border-radius:.4rem}
.kal-chart{display:grid;grid-template-columns:repeat(12,1fr);gap:2px;padding:.7rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-radius:.5rem}
.kal-chart i{aspect-ratio:1;background:var(--vibe-surface-bg)}
.kal-chart i.a{background:var(--vibe-action-fg)}
.kal-chart i.b{background:var(--vibe-interval-fg)}
.kal-chart i.c{background:var(--vibe-quote-glow)}
.kal-chart-cap{grid-column:1/-1;margin-top:.5rem;font:italic 400 .85rem var(--font-display);color:var(--vibe-muted-fg);text-align:center}
.kal-sched{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}
.kal-wk{padding:1.2rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-top:4px solid var(--vibe-action-fg);border-radius:.3rem}
.kal-wk:nth-child(2){border-top-color:var(--vibe-interval-fg)}
.kal-wk:nth-child(3){border-top-color:var(--vibe-quote-glow)}
.kal-wk:nth-child(4){border-top-color:var(--vibe-chart-highlight)}
.kal-wk small{font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg);font-weight:700}
.kal-wk h3{margin:.3rem 0;font:700 1.25rem var(--font-display)}
.kal-wk p{margin:0;font-size:.92rem;color:var(--vibe-muted-fg)}
.kal-note{margin-top:1.4rem;padding:1.2rem 1.5rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border-left:4px solid var(--vibe-quote-glow);font:italic 400 1.15rem/1.5 var(--font-display)}
.kal-foot{margin-top:1.6rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem;font-size:.85rem;color:var(--vibe-muted-fg)}
@media(max-width:820px){.kal-hero{grid-template-columns:1fr}.kal-sched{grid-template-columns:1fr 1fr}}
`,
  body: () => `
<main class="kal">
  <header class="kal-top"><b>Long Night KAL</b><nav aria-label="Primary"><a href="#">The pattern</a><a href="#sched">Schedule</a><a href="#">Yarn packs</a><a href="#">Chat room</a></nav></header>
  <section class="kal-hero">
    <div>
      <small>Winter knit-along · 6 weeks · free pattern</small>
      <h1>A Fair Isle yoke for the longest nights.</h1>
      <p>Join four thousand knitters in a slow, cosy, colourwork cardigan. A new chart arrives each Sunday; the group chat stays open until the last end is woven in.</p>
      <a class="kal-join" href="#sched">Join the KAL</a>
    </div>
    <div class="kal-chart" aria-label="Colourwork chart">
      <i></i><i class="a"></i><i></i><i class="a"></i><i></i><i class="b"></i><i class="b"></i><i></i><i class="a"></i><i></i><i class="a"></i><i></i>
      <i class="a"></i><i></i><i class="c"></i><i></i><i class="a"></i><i></i><i></i><i class="a"></i><i></i><i class="c"></i><i></i><i class="a"></i>
      <i></i><i class="b"></i><i></i><i class="a"></i><i class="c"></i><i class="a"></i><i class="a"></i><i class="c"></i><i class="a"></i><i></i><i class="b"></i><i></i>
      <i class="a"></i><i></i><i class="c"></i><i></i><i class="a"></i><i></i><i></i><i class="a"></i><i></i><i class="c"></i><i></i><i class="a"></i>
      <i></i><i class="a"></i><i></i><i class="a"></i><i></i><i class="b"></i><i class="b"></i><i></i><i class="a"></i><i></i><i class="a"></i><i></i>
      <span class="kal-chart-cap">Chart 2 · snowflake band, 12 sts</span>
    </div>
  </section>
  <section class="kal-sched" id="sched">
    <article class="kal-wk"><small>Week 1 · Dec 7</small><h3>Swatch &amp; cast on</h3><p>Check gauge, choose three colours, start the ribbing.</p></article>
    <article class="kal-wk"><small>Week 2 · Dec 14</small><h3>Body in the round</h3><p>Plain stockinette: ideal for films and conversation.</p></article>
    <article class="kal-wk"><small>Week 3 · Dec 21</small><h3>Sleeves, magic loop</h3><p>Midwinter lights. One-sleeve-at-a-time, no judgement.</p></article>
    <article class="kal-wk"><small>Week 4 · Dec 28</small><h3>The colourwork yoke</h3><p>Charts 1 to 4. Floats loose, tea hot.</p></article>
  </section>
  <p class="kal-note">"If you drop a stitch tonight, it will wait for you in the morning."</p>
  <footer class="kal-foot"><span>Long Night KAL · hosted by Purl &amp; Pine Studio</span><span>Prizes drawn on the solstice, naturally</span></footer>
</main>`,
  div: () => `
<div class="lf-kal" data-lookfeel-div="dark-knit">
<style>
.lf-kal{font:400 15px/1.5 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.9rem 1rem}
.lf-kal-t{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid var(--vibe-border);padding-bottom:.5rem}
.lf-kal-t b{font:italic 700 1.35rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-kal-t span{font-size:.74rem;color:var(--vibe-muted-fg)}
.lf-kal-h{display:grid;grid-template-columns:1fr 8rem;gap:.9rem;align-items:center;margin-top:.7rem}
.lf-kal-h h3{margin:0;font:italic 700 1.4rem/1.1 var(--font-display)}
.lf-kal-h p{margin:.3rem 0 0;font-size:.86rem;color:var(--vibe-muted-fg)}
.lf-kal-c{display:grid;grid-template-columns:repeat(8,1fr);gap:2px;padding:.4rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-radius:.3rem}
.lf-kal-c i{aspect-ratio:1;background:var(--vibe-surface-bg)}.lf-kal-c i.a{background:var(--vibe-action-fg)}.lf-kal-c i.b{background:var(--vibe-interval-fg)}.lf-kal-c i.c{background:var(--vibe-quote-glow)}
.lf-kal-w{display:flex;gap:.4rem;margin-top:.7rem}
.lf-kal-w div{flex:1;padding:.4rem .5rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-top:3px solid var(--vibe-action-fg);font-size:.76rem;color:var(--vibe-muted-fg)}
.lf-kal-w b{display:block;font:700 .9rem var(--font-display);color:var(--vibe-window-fg)}
@media(max-width:560px){.lf-kal-h{grid-template-columns:1fr}.lf-kal-w{flex-direction:column}}
</style>
  <div class="lf-kal-t"><b>Long Night KAL</b><span>6 weeks · free pattern</span></div>
  <div class="lf-kal-h"><div><h3>A Fair Isle yoke for the longest nights.</h3><p>New chart every Sunday.</p></div>
  <div class="lf-kal-c"><i></i><i class="a"></i><i></i><i class="b"></i><i class="a"></i><i></i><i class="c"></i><i class="a"></i><i class="a"></i><i></i><i class="c"></i><i></i><i class="b"></i><i class="a"></i><i></i><i class="a"></i></div></div>
  <div class="lf-kal-w"><div><b>Week 1</b>Swatch</div><div><b>Week 2</b>Body</div><div><b>Week 4</b>Yoke</div></div>
</div>`,
};
