/** Aroma (Light) — micro-roastery shop with roast dials and brew guides. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Young+Serif&family=Outfit:wght@300;400;500;600",
  fontVars: `--font-display:"Young Serif",Georgia,serif;--font-body:"Outfit",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:400 16px/1.6 var(--font-body)}
.ar-bar{background:var(--vibe-action-fg);color:var(--vibe-window-bg);text-align:center;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;padding:.4rem}
.ar-head{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:1.2rem clamp(1.2rem,4vw,3.5rem)}
.ar-head nav{display:flex;gap:1.4rem;font-size:.88rem}
.ar-head nav:last-child{justify-content:flex-end}
.ar-head a{color:var(--vibe-window-fg);text-decoration:none}
.ar-logo{font:400 1.9rem/1 var(--font-display);color:var(--vibe-chart-highlight);text-align:center}
.ar-logo small{display:block;font:500 .62rem var(--font-body);letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-muted-fg);margin-top:.3rem}
.ar-hero{margin:0 clamp(1.2rem,4vw,3.5rem);display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--vibe-border);background:var(--vibe-surface-bg)}
.ar-hero>div:first-child{padding:clamp(1.6rem,5vw,4rem);display:flex;flex-direction:column;justify-content:center}
.ar-hero small{letter-spacing:.22em;text-transform:uppercase;font-size:.7rem;color:var(--vibe-action-fg);font-weight:500}
.ar-hero h1{margin:.7rem 0;font:400 clamp(2.2rem,5vw,3.6rem)/1.06 var(--font-display)}
.ar-hero p{margin:0 0 1.4rem;color:var(--vibe-muted-fg);max-width:25rem}
.ar-hero a{align-self:flex-start;padding:.7rem 1.4rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);text-decoration:none;font-weight:500;letter-spacing:.06em}
.ar-bean{background:radial-gradient(circle at 60% 40%,var(--vibe-quote-glow),transparent 40%),var(--vibe-quote-bg);display:flex;align-items:center;justify-content:center;min-height:20rem}
.ar-cup{width:12rem;height:9rem;background:var(--vibe-card-bg);border:2px solid var(--vibe-action-fg);border-radius:0 0 6rem 6rem;position:relative}
.ar-cup::before{content:"";position:absolute;left:6%;right:6%;top:-2px;height:1.4rem;background:var(--vibe-action-fg);border-radius:50%;opacity:.9}
.ar-cup::after{content:"";position:absolute;right:-3rem;top:1.6rem;width:3rem;height:3.4rem;border:2px solid var(--vibe-action-fg);border-left:0;border-radius:0 3rem 3rem 0}
.ar-shelf{padding:3rem clamp(1.2rem,4vw,3.5rem)}
.ar-shelf h2{margin:0 0 1.4rem;font:400 1.6rem var(--font-display);color:var(--vibe-chart-highlight)}
.ar-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}
.ar-bag{background:var(--vibe-card-bg);border:1px solid var(--vibe-border);padding:1.1rem}
.ar-bag .tag{display:block;height:6.5rem;margin-bottom:.9rem;background:var(--vibe-interval-bg);position:relative}
.ar-bag .tag::after{content:attr(data-o);position:absolute;left:.7rem;bottom:.5rem;font:400 .85rem var(--font-display);color:var(--vibe-interval-fg)}
.ar-bag b{display:block;font:400 1.15rem var(--font-display)}
.ar-bag span{font-size:.82rem;color:var(--vibe-muted-fg)}
.ar-roast{display:flex;gap:3px;margin-top:.7rem}
.ar-roast i{flex:1;height:5px;background:var(--vibe-border)}
.ar-roast i.on{background:var(--vibe-action-fg)}
.ar-guide{margin:0 clamp(1.2rem,4vw,3.5rem) 2.5rem;display:grid;grid-template-columns:repeat(3,1fr);background:var(--vibe-surface-bg);border:1px solid var(--vibe-border)}
.ar-guide div{padding:1.4rem;border-right:1px solid var(--vibe-border);font-size:.9rem;color:var(--vibe-muted-fg)}
.ar-guide div:last-child{border:0}
.ar-guide b{display:block;font:400 1.2rem var(--font-display);color:var(--vibe-window-fg);margin-bottom:.3rem}
@media(max-width:860px){.ar-hero,.ar-guide{grid-template-columns:1fr}.ar-grid{grid-template-columns:1fr 1fr}.ar-head{grid-template-columns:1fr}.ar-head nav{display:none}.ar-guide div{border-right:0;border-bottom:1px solid var(--vibe-border)}}
`,
  body: () => `
<main>
  <div class="ar-bar">Roasted Tuesdays · shipped Wednesdays · free over $35</div>
  <header class="ar-head">
    <nav aria-label="Left"><a href="#">Shop</a><a href="#">Subscribe</a></nav>
    <div class="ar-logo">Kettle &amp; Crema<small>micro roastery</small></div>
    <nav aria-label="Right"><a href="#guides">Brew guides</a><a href="#">Cafe</a><a href="#">Cart (0)</a></nav>
  </header>
  <section class="ar-hero">
    <div><small>This week's single origin</small><h1>Huila, washed — sweet like brown sugar toast</h1><p>Medium roast, small lot. Notes of red apple, panela and a quiet cocoa finish. Our favourite on a slow Saturday.</p><a href="#shelf">Add 250g · $17</a></div>
    <div class="ar-bean" aria-hidden="true"><div class="ar-cup"></div></div>
  </section>
  <section class="ar-shelf" id="shelf">
    <h2>On the shelf</h2>
    <div class="ar-grid">
      <article class="ar-bag"><span class="tag" data-o="Huila"></span><b>Huila, Colombia</b><span>Apple · panela · cocoa</span><div class="ar-roast"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i></div></article>
      <article class="ar-bag"><span class="tag" data-o="Guji"></span><b>Guji, Ethiopia</b><span>Peach · jasmine · lemon</span><div class="ar-roast"><i class="on"></i><i class="on"></i><i></i><i></i><i></i></div></article>
      <article class="ar-bag"><span class="tag" data-o="Cerrado"></span><b>Cerrado, Brazil</b><span>Hazelnut · caramel · malt</span><div class="ar-roast"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i></div></article>
      <article class="ar-bag"><span class="tag" data-o="Night"></span><b>House Night Blend</b><span>Dark chocolate · toasted oak</span><div class="ar-roast"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></div></article>
    </div>
  </section>
  <section class="ar-guide" id="guides">
    <div><b>V60, 02:45</b>15g, 250g water at 94°. Bloom for thirty seconds, then pour in slow circles.</div>
    <div><b>French press, 04:00</b>Coarse grind, 1:15 ratio. Skim the crust, plunge slowly.</div>
    <div><b>Moka, stove</b>Fill to the valve, medium heat, lid open. Remove when it sputters.</div>
  </section>
</main>`,
  div: () => `
<div class="lf-ar" data-lookfeel-div="light-aroma">
<style>
.lf-ar{font:14px/1.55 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-ar-b{background:var(--vibe-action-fg);color:var(--vibe-window-bg);text-align:center;font-size:.64rem;letter-spacing:.14em;text-transform:uppercase;padding:.3rem}
.lf-ar-l{padding:.7rem;text-align:center;font:400 1.4rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-ar-h{display:grid;grid-template-columns:1fr 1fr;margin:0 .8rem;border:1px solid var(--vibe-border);background:var(--vibe-surface-bg)}
.lf-ar-h div:first-child{padding:1rem}
.lf-ar-h b{display:block;font:400 1.2rem/1.15 var(--font-display)}
.lf-ar-h span{display:block;margin-top:.4rem;font-size:.76rem;color:var(--vibe-muted-fg)}
.lf-ar-h div:last-child{background:radial-gradient(circle at 60% 40%,var(--vibe-quote-glow),transparent 45%),var(--vibe-quote-bg);min-height:7rem}
.lf-ar-g{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;padding:.8rem}
.lf-ar-g div{padding:.5rem .6rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);font-size:.74rem;color:var(--vibe-muted-fg)}
.lf-ar-g b{display:block;font:400 .95rem var(--font-display);color:var(--vibe-window-fg)}
@media(max-width:560px){.lf-ar-h,.lf-ar-g{grid-template-columns:1fr}}
</style>
  <div class="lf-ar-b">Roasted Tuesdays · shipped Wednesdays</div>
  <div class="lf-ar-l">Kettle &amp; Crema</div>
  <div class="lf-ar-h"><div><b>Huila, washed — brown sugar toast</b><span>Medium roast · $17 / 250g</span></div><div></div></div>
  <div class="lf-ar-g"><div><b>Guji</b>Peach · jasmine</div><div><b>Cerrado</b>Hazelnut · malt</div><div><b>Night Blend</b>Dark chocolate</div></div>
</div>`,
};
