/** India (Light) — Masala Gali: spice-market editorial with jar grid. */
export default {
  fonts: "Playfair+Display:ital,wght@0,600;0,800;1,500&family=Hind:wght@400;500;600",
  fontVars: `--font-display:"Playfair Display",Georgia,serif;--font-body:"Hind",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.mg-mast{text-align:center;padding:2rem 1rem 1.2rem;border-bottom:4px double var(--vibe-chart-highlight)}
.mg-mast small{font-size:.7rem;letter-spacing:.35em;text-transform:uppercase;color:var(--vibe-action-fg)}
.mg-mast h1{margin:.3rem 0 0;font:800 clamp(2.8rem,9vw,6rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.mg-mast h1 i{font-weight:500;color:var(--vibe-action-fg)}
.mg-rule{display:flex;justify-content:space-between;max-width:64rem;margin:0 auto;padding:.7rem 1.2rem;font-size:.75rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg);border-bottom:1px solid var(--vibe-border)}
.mg-jars{display:grid;grid-template-columns:repeat(4,1fr);gap:1.2rem;max-width:64rem;margin:2.2rem auto;padding:0 1.2rem}
.mg-jar{text-align:center}
.mg-disc{width:100%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;border:1px solid var(--vibe-border);font:800 1.5rem var(--font-display);color:var(--vibe-window-bg);position:relative;overflow:hidden}
.mg-disc::after{content:"";position:absolute;inset:14%;border-radius:50%;border:2px dashed color-mix(in srgb,var(--vibe-window-bg) 55%,transparent)}
.mg-jar:nth-child(1) .mg-disc{background:var(--vibe-action-fg)}
.mg-jar:nth-child(2) .mg-disc{background:var(--vibe-interval-fg)}
.mg-jar:nth-child(3) .mg-disc{background:var(--vibe-weekday-header)}
.mg-jar:nth-child(4) .mg-disc{background:var(--vibe-chart-highlight)}
.mg-jar b{display:block;margin-top:.8rem;font:600 1.2rem var(--font-display);color:var(--vibe-window-fg)}
.mg-jar span{font-size:.82rem;color:var(--vibe-muted-fg)}
.mg-feat{display:grid;grid-template-columns:1fr 1fr;max-width:64rem;margin:0 auto 3rem;border:1px solid var(--vibe-border)}
.mg-feat div{padding:2rem}
.mg-feat div:first-child{background:var(--vibe-quote-bg);color:var(--vibe-quote-text)}
.mg-feat h2{margin:0 0 .8rem;font:italic 600 2rem/1.15 var(--font-display)}
.mg-feat p{margin:0;line-height:1.75}
.mg-feat div:last-child{background:var(--vibe-card-bg)}
.mg-feat div:last-child p{color:var(--vibe-muted-fg)}
.mg-feat div:last-child h2{color:var(--vibe-chart-highlight)}
@media(max-width:720px){.mg-jars{grid-template-columns:1fr 1fr}.mg-feat{grid-template-columns:1fr}}
`,
  body: () => `
<header class="mg-mast"><small>Khari Baoli · Old Delhi · est. 1860s</small><h1>Masala <i>Gali</i></h1></header>
<div class="mg-rule"><span>The Spice Lane Quarterly</span><span>No. 14 · Harvest</span></div>
<section class="mg-jars">
  <div class="mg-jar"><div class="mg-disc">हल्दी</div><b>Haldi</b><span>Alleppey turmeric, ground at dawn</span></div>
  <div class="mg-jar"><div class="mg-disc">मिर्च</div><b>Mirch</b><span>Guntur chilli, sun-cured on rooftops</span></div>
  <div class="mg-jar"><div class="mg-disc">इलायची</div><b>Elaichi</b><span>Cardamom from the Idukki hills</span></div>
  <div class="mg-jar"><div class="mg-disc">जीरा</div><b>Jeera</b><span>Rajasthan cumin, dry-roasted in a kadhai</span></div>
</section>
<section class="mg-feat">
  <div><h2>The grinder who remembers every blend</h2><p>Three generations of the Gupta family have mixed garam masala here without a written recipe. Ask for “the one for Sunday” and a paper cone appears.</p></div>
  <div><h2>How to buy whole</h2><p>Smell first, press between your fingers, and ask the shopkeeper for tea. Prices are a conversation; the cardamom, always worth it.</p></div>
</section>`,
  div: () => `
<div class="lf-mg" data-lookfeel-div="country-india">
<style>
.lf-mg{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);text-align:center;padding:1.1rem 1rem 1.2rem}
.lf-mg small{font-size:.6rem;letter-spacing:.28em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-mg h4{margin:.2rem 0 .8rem;padding-bottom:.6rem;border-bottom:4px double var(--vibe-chart-highlight);font:800 2.3rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-mg-r{display:grid;grid-template-columns:repeat(4,1fr);gap:.5rem}
.lf-mg-r i{aspect-ratio:1;border-radius:50%;display:block;border:2px dashed var(--vibe-window-bg);outline:1px solid var(--vibe-border)}
.lf-mg-r i:nth-child(1){background:var(--vibe-action-fg)}.lf-mg-r i:nth-child(2){background:var(--vibe-interval-fg)}.lf-mg-r i:nth-child(3){background:var(--vibe-weekday-header)}.lf-mg-r i:nth-child(4){background:var(--vibe-chart-highlight)}
.lf-mg p{margin:.8rem 0 0;font:italic 600 1rem var(--font-display);color:var(--vibe-muted-fg)}
</style>
<small>Khari Baoli · Old Delhi</small><h4>Masala Gali</h4>
<div class="lf-mg-r"><i></i><i></i><i></i><i></i></div><p>Ask for “the one for Sunday.”</p>
</div>`,
};
