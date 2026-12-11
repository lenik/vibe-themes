/** Morandi (Dark) — evening online viewing room with numbered lots. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Work+Sans:wght@300;400;500;600",
  fontVars: `--font-display:"Libre Caslon Text",Georgia,serif;--font-body:"Work Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:400 15px/1.6 var(--font-body)}
.vr{max-width:70rem;margin:0 auto;padding:0 clamp(1.2rem,4vw,3rem) 3rem}
.vr-top{display:flex;justify-content:space-between;align-items:center;padding:1.6rem 0;border-bottom:1px solid var(--vibe-border);gap:1rem;flex-wrap:wrap}
.vr-top b{font:italic 400 1.5rem var(--font-display)}
.vr-top span{font-size:.72rem;letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.vr-top a{padding:.4rem 1rem;border:1px solid var(--vibe-action-fg);color:var(--vibe-action-fg);text-decoration:none;font-size:.78rem;letter-spacing:.12em}
.vr-cover{padding:3.5rem 0 2.4rem;display:grid;grid-template-columns:1fr auto;gap:2rem;align-items:end}
.vr-cover small{font-size:.72rem;letter-spacing:.26em;text-transform:uppercase;color:var(--vibe-action-fg)}
.vr-cover h1{margin:.6rem 0 0;font:400 clamp(2.2rem,5.4vw,4rem)/1.08 var(--font-display);max-width:16ch}
.vr-cover aside{padding:1rem 1.2rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font-size:.82rem;border-left:3px solid var(--vibe-quote-glow)}
.vr-cover aside b{display:block;font:italic 400 1.6rem var(--font-display);color:var(--vibe-chart-highlight)}
.vr-lots{display:grid;grid-template-columns:repeat(4,1fr);gap:1.2rem}
.vr-lot{display:flex;flex-direction:column}
.vr-art{aspect-ratio:3/4;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);display:flex;align-items:flex-end;justify-content:center;gap:.4rem;padding:0 1rem;position:relative;overflow:hidden}
.vr-art::after{content:"";position:absolute;left:0;right:0;bottom:22%;height:1px;background:var(--vibe-border)}
.vr-art i{display:block;border-radius:.2rem .2rem 0 0;margin-bottom:22%}
.vr-art.a i:nth-child(1){width:26%;height:44%;background:var(--vibe-action-fg);opacity:.8}
.vr-art.a i:nth-child(2){width:36%;height:30%;background:var(--vibe-quote-glow);opacity:.8}
.vr-art.b i:nth-child(1){width:20%;height:62%;background:var(--vibe-interval-fg);opacity:.75}
.vr-art.b i:nth-child(2){width:30%;height:24%;background:var(--vibe-chart-highlight);opacity:.75}
.vr-art.c i:nth-child(1){width:42%;height:26%;background:var(--vibe-quote-glow);opacity:.8;border-radius:50% 50% 0 0}
.vr-art.c i:nth-child(2){width:18%;height:48%;background:var(--vibe-action-fg);opacity:.75}
.vr-art.d i:nth-child(1){width:24%;height:34%;background:var(--vibe-chart-highlight);opacity:.7}
.vr-art.d i:nth-child(2){width:24%;height:52%;background:var(--vibe-interval-fg);opacity:.7}
.vr-art.d i:nth-child(3){width:20%;height:22%;background:var(--vibe-quote-glow);opacity:.7}
.vr-lot b{display:block;margin-top:.7rem;font:italic 400 1.1rem/1.25 var(--font-display)}
.vr-lot span{font-size:.76rem;color:var(--vibe-muted-fg)}
.vr-lot em{margin-top:.3rem;font-style:normal;font-size:.75rem;letter-spacing:.1em;color:var(--vibe-action-fg)}
.vr-info{margin-top:2.6rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem;padding-top:1.4rem;border-top:1px solid var(--vibe-border)}
.vr-info div{font-size:.85rem;color:var(--vibe-muted-fg)}
.vr-info h3{margin:0 0 .3rem;font:400 .72rem var(--font-body);letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-window-fg)}
@media(max-width:900px){.vr-lots{grid-template-columns:repeat(2,1fr)}.vr-cover,.vr-info{grid-template-columns:1fr}}
`,
  body: () => `
<main class="vr">
  <header class="vr-top"><b>Galleria Sera</b><span>Online viewing room · evening session</span><a href="#lots">Register to bid</a></header>
  <section class="vr-cover">
    <div><small>Sale 12 · Quiet Objects</small><h1>Twenty works for a low-lit room</h1></div>
    <aside><b>Closes 21:00</b>Viewing is by appointment in Via Santo Stefano, or from the comfort of your own lamp.</aside>
  </section>
  <section class="vr-lots" id="lots">
    <article class="vr-lot"><div class="vr-art a"><i></i><i></i></div><b>Lot 01 · Two vessels</b><span>Oil on board, c. 1957</span><em>Est. 8,000 – 12,000</em></article>
    <article class="vr-lot"><div class="vr-art b"><i></i><i></i></div><b>Lot 02 · Tall bottle</b><span>Gouache on paper</span><em>Est. 3,500 – 5,000</em></article>
    <article class="vr-lot"><div class="vr-art c"><i></i><i></i></div><b>Lot 03 · Bowl and flask</b><span>Etching, 14 / 30</span><em>Est. 1,200 – 1,800</em></article>
    <article class="vr-lot"><div class="vr-art d"><i></i><i></i><i></i></div><b>Lot 04 · Three forms</b><span>Oil on canvas</span><em>Est. 15,000 – 20,000</em></article>
  </section>
  <section class="vr-info">
    <div><h3>Condition</h3>Reports available for every lot on request. We speak softly.</div>
    <div><h3>Shipping</h3>Crated, insured, delivered by hand in the Emilia region.</div>
    <div><h3>Provenance</h3>Private collection, Bologna; by descent from the studio.</div>
  </section>
</main>`,
  div: () => `
<div class="lf-vr" data-lookfeel-div="dark-morandi">
<style>
.lf-vr{font:13.5px/1.55 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1rem 1.2rem}
.lf-vr-t{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:.6rem;border-bottom:1px solid var(--vibe-border)}
.lf-vr-t b{font:italic 400 1.2rem var(--font-display)}.lf-vr-t span{font-size:.64rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lf-vr-l{display:grid;grid-template-columns:repeat(3,1fr);gap:.7rem;margin-top:.8rem}
.lf-vr-l div{font-size:.72rem;color:var(--vibe-muted-fg)}
.lf-vr-l i{display:block;aspect-ratio:4/3;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);margin-bottom:.4rem;background-image:linear-gradient(90deg,var(--vibe-action-fg) 0 22%,transparent 22%),linear-gradient(90deg,transparent 30%,var(--vibe-quote-glow) 30% 58%,transparent 58%);background-size:100% 55%,100% 35%;background-repeat:no-repeat;background-position:0 100%,0 100%}
.lf-vr-l b{display:block;font:italic 400 .95rem var(--font-display);color:var(--vibe-window-fg)}
@media(max-width:520px){.lf-vr-l{grid-template-columns:1fr}}
</style>
  <div class="lf-vr-t"><b>Galleria Sera</b><span>Closes 21:00</span></div>
  <div class="lf-vr-l"><div><i></i><b>Lot 01 · Two vessels</b>Est. 8,000 – 12,000</div><div><i></i><b>Lot 02 · Tall bottle</b>Est. 3,500 – 5,000</div><div><i></i><b>Lot 04 · Three forms</b>Est. 15,000 – 20,000</div></div>
</div>`,
};
