/** Rugged (Light) — Dust Road Outfitters: an expedition outfitter with contour-line hero, route card and gear manifest. */
export default {
  fonts: "Rokkitt:wght@500;700;900&family=Source+Sans+3:wght@400;500;600&family=Courier+Prime",
  fontVars: `--font-display:"Rokkitt",Georgia,serif;--font-body:"Source Sans 3",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.dr-top{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;padding:1rem clamp(1rem,4vw,3rem);background:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.dr-top b{font:900 1.7rem var(--font-display);letter-spacing:.04em;text-transform:uppercase}
.dr-top b small{display:block;font:500 .62rem "Courier Prime",monospace;letter-spacing:.24em;opacity:.9}
.dr-top nav{display:flex;gap:1.4rem;font:700 .92rem var(--font-display);letter-spacing:.12em;text-transform:uppercase}
.dr-top nav a{color:inherit;text-decoration:none}
.dr-hero{position:relative;overflow:hidden;padding:clamp(2.4rem,7vw,6rem) clamp(1rem,4vw,3rem);background:var(--vibe-panel-bg);border-bottom:4px solid var(--vibe-action-fg)}
.dr-topo{position:absolute;inset:-20% -10%;background:repeating-radial-gradient(ellipse at 70% 60%,transparent 0 1.2rem,color-mix(in srgb,var(--vibe-border) 85%,transparent) 1.2rem calc(1.2rem + 2px));opacity:.9}
.dr-hero div{position:relative;max-width:40rem}
.dr-hero small{font:500 .78rem "Courier Prime",monospace;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.dr-hero h1{margin:.5rem 0 1rem;font:900 clamp(2.8rem,8vw,6rem)/.92 var(--font-display);text-transform:uppercase;color:var(--vibe-chart-highlight)}
.dr-hero h1 em{font-style:normal;color:var(--vibe-quote-glow)}
.dr-hero p{margin:0;font-size:1.1rem;line-height:1.6;color:var(--vibe-quote-text)}
.dr-hero a{display:inline-block;margin-top:1.6rem;padding:.8rem 1.6rem;background:var(--vibe-chart-highlight);color:var(--vibe-prompt-bg);font:700 1rem var(--font-display);letter-spacing:.14em;text-transform:uppercase;text-decoration:none}
.dr-route{display:grid;grid-template-columns:1fr 1fr;gap:0;border-bottom:1px solid var(--vibe-border)}
.dr-card{padding:2rem clamp(1rem,4vw,3rem);background:var(--vibe-card-bg)}
.dr-card:first-child{border-right:1px solid var(--vibe-border);background:var(--vibe-quote-bg)}
.dr-card h2{margin:0 0 1rem;font:800 1.5rem var(--font-display);text-transform:uppercase;color:var(--vibe-action-fg)}
.dr-legs{margin:0;padding:0;list-style:none;font:400 .94rem "Courier Prime",monospace}
.dr-legs li{display:flex;justify-content:space-between;padding:.5rem 0;border-bottom:1px dashed var(--vibe-chart-highlight)}
.dr-legs li b{font-weight:700}
.dr-card p{margin:0;line-height:1.7;color:var(--vibe-muted-fg)}
.dr-gear{padding:2.4rem clamp(1rem,4vw,3rem) 3rem}
.dr-gear h2{margin:0 0 1.2rem;font:900 2rem var(--font-display);text-transform:uppercase;color:var(--vibe-chart-highlight)}
.dr-items{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}
.dr-item{padding:1.2rem;background:var(--vibe-card-bg);border:2px solid var(--vibe-chart-highlight);border-left-width:10px}
.dr-item b{display:block;font:700 1.3rem var(--font-display);text-transform:uppercase}
.dr-item span{font-size:.9rem;color:var(--vibe-muted-fg)}
.dr-item em{display:block;margin-top:.7rem;font:700 .74rem "Courier Prime",monospace;font-style:normal;letter-spacing:.12em;color:var(--vibe-action-fg)}
.dr-foot{padding:1.2rem clamp(1rem,4vw,3rem);background:var(--vibe-chart-highlight);color:var(--vibe-prompt-bg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;font:500 .8rem "Courier Prime",monospace}
@media(max-width:780px){.dr-route{grid-template-columns:1fr}.dr-card:first-child{border-right:0;border-bottom:1px solid var(--vibe-border)}.dr-items{grid-template-columns:1fr}}
`,
  body: () => `
<div class="dr">
  <header class="dr-top"><b>Dust Road Outfitters<small>EST. 1974 · GEAR FOR LONG DISTANCES</small></b><nav aria-label="Primary"><a href="#routes">Routes</a><a href="#gear">Gear</a><a href="#guides">Guides</a><a href="#field">Field notes</a></nav></header>
  <section class="dr-hero">
    <div class="dr-topo" aria-hidden="true"></div>
    <div>
      <small>Season opens · mesa country · 6 days</small>
      <h1>The road <em>ends</em> where the good part starts</h1>
      <p>Hand-oiled leather, bar-tacked canvas and maps with coffee stains. We outfit the ones who'd rather walk the last twelve miles.</p>
      <a href="#routes">Plan a route</a>
    </div>
  </section>
  <section class="dr-route" id="routes">
    <div class="dr-card"><h2>Route card · Redrock Traverse</h2>
      <ul class="dr-legs"><li><span>Day 1 · Trailhead → Cinder Wash</span><b>11 mi</b></li><li><span>Day 2 · Cinder Wash → Salt Spring</span><b>14 mi</b></li><li><span>Day 3 · Salt Spring → Ridge Camp</span><b>9 mi</b></li><li><span>Water carries</span><b>2 liters</b></li></ul></div>
    <div class="dr-card" id="guides"><h2>From the field</h2><p>The wind came up at four and the whole mesa smelled of sage and hot dust. We sat in the lee of the truck, boiled coffee, and agreed the map was wrong in the way that makes trips worth taking.</p></div>
  </section>
  <section class="dr-gear" id="gear">
    <h2>Packing manifest</h2>
    <div class="dr-items">
      <article class="dr-item"><b>Waxed canvas pack</b><span>40-liter, rust-orange, sewn double at every stress point.</span><em>IN STOCK</em></article>
      <article class="dr-item"><b>Horsehide work gloves</b><span>Stiff the first week, a second skin by the second.</span><em>IN STOCK</em></article>
      <article class="dr-item"><b>Enamel camp mug</b><span>Sand-colored, chipped on arrival by design.</span><em>LOW STOCK</em></article>
    </div>
  </section>
  <footer class="dr-foot" id="field"><span>Dust Road Outfitters · 88 Mesa Street · open dawn to dusk</span><span>Repairs · Rentals · Trail reports</span></footer>
</div>`,
  div: () => `
<div class="lf-dr2" data-lookfeel-div="light-rugged">
<style>
.lf-dr2{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-dr2-t{padding:.7rem 1rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font:900 1.2rem var(--font-display);letter-spacing:.04em;text-transform:uppercase}
.lf-dr2-h{position:relative;overflow:hidden;padding:1.2rem 1rem;background:var(--vibe-panel-bg);border-bottom:3px solid var(--vibe-action-fg)}
.lf-dr2-h::before{content:"";position:absolute;inset:-30% -10%;background:repeating-radial-gradient(ellipse at 75% 60%,transparent 0 .8rem,color-mix(in srgb,var(--vibe-border) 85%,transparent) .8rem calc(.8rem + 2px))}
.lf-dr2-h b{position:relative;display:block;font:900 1.9rem/.95 var(--font-display);text-transform:uppercase;color:var(--vibe-chart-highlight)}
.lf-dr2-h span{position:relative;display:block;margin-top:.5rem;font:500 .66rem "Courier Prime",monospace;letter-spacing:.2em;color:var(--vibe-weekday-header);text-transform:uppercase}
.lf-dr2-l{padding:.5rem 1rem .8rem;font:400 .78rem "Courier Prime",monospace}
.lf-dr2-l div{display:flex;justify-content:space-between;padding:.35rem 0;border-bottom:1px dashed var(--vibe-chart-highlight)}
</style>
  <div class="lf-dr2-t">Dust Road Outfitters</div>
  <div class="lf-dr2-h"><b>The road ends where the good part starts</b><span>Redrock Traverse · 6 days</span></div>
  <div class="lf-dr2-l"><div><span>Trailhead → Cinder Wash</span><b>11 mi</b></div><div><span>Cinder Wash → Salt Spring</span><b>14 mi</b></div></div>
</div>`,
};
