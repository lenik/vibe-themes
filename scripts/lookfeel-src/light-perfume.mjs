/** Perfume (Light) — perfumery maison page with a notes pyramid and bottle. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Gilda+Display&family=Hanken+Grotesk:wght@300;400;500;600",
  fontVars: `--font-display:"Gilda Display",Didot,serif;--font-body:"Hanken Grotesk",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:300 15px/1.7 var(--font-body)}
.pf-top{text-align:center;padding:1.6rem 1rem 1rem}
.pf-top b{display:block;font:400 clamp(1.6rem,4vw,2.4rem)/1 var(--font-display);letter-spacing:.42em;text-transform:uppercase;color:var(--vibe-chart-highlight);padding-left:.42em}
.pf-top nav{display:flex;gap:2rem;justify-content:center;margin-top:1.1rem;font-size:.72rem;letter-spacing:.24em;text-transform:uppercase;flex-wrap:wrap}
.pf-top a{color:var(--vibe-muted-fg);text-decoration:none}
.pf-split{display:grid;grid-template-columns:1fr 1fr;min-height:34rem;border-top:1px solid var(--vibe-border)}
.pf-flacon{background:var(--vibe-quote-bg);display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
.pf-flacon::before{content:"";position:absolute;width:26rem;height:26rem;border-radius:50%;background:radial-gradient(circle,var(--vibe-quote-glow),transparent 62%);opacity:.5}
.pf-bottle{position:relative;width:10rem;height:14rem;border:1px solid var(--vibe-action-fg);background:linear-gradient(135deg,var(--vibe-surface-bg),var(--vibe-interval-bg));border-radius:.5rem}
.pf-bottle::before{content:"";position:absolute;left:50%;top:-2.6rem;width:3.4rem;height:2.6rem;background:var(--vibe-action-fg);transform:translateX(-50%);border-radius:.2rem .2rem 0 0}
.pf-bottle::after{content:"№ 7";position:absolute;left:50%;top:48%;transform:translate(-50%,-50%);font:400 1.5rem var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:.2em;padding:1rem 1.4rem;border:1px solid var(--vibe-action-fg);background:var(--vibe-surface-bg)}
.pf-copy{padding:clamp(2rem,6vw,5rem);display:flex;flex-direction:column;justify-content:center}
.pf-copy small{font-size:.7rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg)}
.pf-copy h1{margin:.6rem 0 1rem;font:400 clamp(2.2rem,5vw,3.6rem)/1.05 var(--font-display)}
.pf-copy p{margin:0 0 1.5rem;max-width:26rem;color:var(--vibe-muted-fg)}
.pf-pyr{display:grid;gap:.45rem;max-width:22rem}
.pf-pyr div{display:grid;grid-template-columns:4.5rem 1fr;gap:.8rem;padding:.55rem .8rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);font-size:.86rem}
.pf-pyr b{font:400 .72rem var(--font-body);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg);font-weight:500;align-self:center}
.pf-range{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--vibe-border)}
.pf-range div{padding:2rem 1.4rem;border-right:1px solid var(--vibe-border);text-align:center}
.pf-range div:last-child{border:0}
.pf-range i{display:block;width:2.2rem;height:3.2rem;margin:0 auto .9rem;border:1px solid var(--vibe-action-fg);border-radius:.2rem;background:var(--vibe-interval-bg)}
.pf-range div:nth-child(2) i{background:var(--vibe-quote-bg)}
.pf-range div:nth-child(3) i{background:var(--vibe-surface-bg)}
.pf-range div:nth-child(4) i{background:var(--vibe-card-bg)}
.pf-range b{display:block;font:400 1.15rem var(--font-display)}
.pf-range span{font-size:.78rem;color:var(--vibe-muted-fg)}
.pf-foot{padding:1.3rem;text-align:center;font-size:.7rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-muted-fg);border-top:1px solid var(--vibe-border)}
@media(max-width:820px){.pf-split{grid-template-columns:1fr}.pf-flacon{min-height:22rem}.pf-range{grid-template-columns:1fr 1fr}.pf-range div{border-bottom:1px solid var(--vibe-border)}}
`,
  body: () => `
<main>
  <header class="pf-top"><b>Maison Ligne</b><nav aria-label="Primary"><a href="#">Fragrances</a><a href="#">Atelier</a><a href="#range">Discovery set</a><a href="#">Boutiques</a></nav></header>
  <section class="pf-split">
    <div class="pf-flacon" aria-hidden="true"><div class="pf-bottle"></div></div>
    <div class="pf-copy">
      <small>Eau de parfum · 50 ml</small>
      <h1>No. 7, Jardin de Midi</h1>
      <p>Bergamot, a handful of green fig leaves, then white iris warmed on skin and set down on a bed of pale cedar. A garden at noon, remembered from indoors.</p>
      <div class="pf-pyr"><div><b>Top</b>bergamot · fig leaf</div><div><b>Heart</b>iris · neroli</div><div><b>Base</b>cedar · musk · amber</div></div>
    </div>
  </section>
  <section class="pf-range" id="range">
    <div><i></i><b>No. 3</b><span>Pluie d'Avril</span></div>
    <div><i></i><b>No. 5</b><span>Papier Blanc</span></div>
    <div><i></i><b>No. 7</b><span>Jardin de Midi</span></div>
    <div><i></i><b>No. 9</b><span>Soir de Soie</span></div>
  </section>
  <footer class="pf-foot">Grasse · Paris · Kyoto — samples with every order</footer>
</main>`,
  div: () => `
<div class="lf-pf" data-lookfeel-div="light-perfume">
<style>
.lf-pf{font:300 13.5px/1.6 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-pf-t{text-align:center;padding:.9rem;font:400 1.2rem var(--font-display);letter-spacing:.36em;text-transform:uppercase;color:var(--vibe-chart-highlight);border-bottom:1px solid var(--vibe-border)}
.lf-pf-s{display:grid;grid-template-columns:1fr 1fr}
.lf-pf-f{min-height:9rem;background:var(--vibe-quote-bg);display:flex;align-items:center;justify-content:center}
.lf-pf-f i{display:block;width:3.6rem;height:5rem;border:1px solid var(--vibe-action-fg);background:var(--vibe-interval-bg);position:relative}
.lf-pf-f i::before{content:"";position:absolute;left:35%;right:35%;top:-.9rem;height:.9rem;background:var(--vibe-action-fg)}
.lf-pf-c{padding:1rem 1.1rem}
.lf-pf-c small{font-size:.58rem;letter-spacing:.26em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-pf-c h3{margin:.3rem 0;font:400 1.35rem/1.1 var(--font-display)}
.lf-pf-c span{display:block;font-size:.74rem;color:var(--vibe-muted-fg)}
@media(max-width:560px){.lf-pf-s{grid-template-columns:1fr}}
</style>
  <div class="lf-pf-t">Maison Ligne</div>
  <div class="lf-pf-s"><div class="lf-pf-f"><i></i></div><div class="lf-pf-c"><small>Eau de parfum</small><h3>No. 7, Jardin de Midi</h3><span>Top: bergamot · Heart: iris · Base: cedar</span></div></div>
</div>`,
};
