/** Femboy (Light) — Soft Goods: a sparse white-silk boutique lookbook, wide margins, pink only as a hairline. */
export default {
  fonts: "Italiana&family=Hanken+Grotesk:wght@300;400;500",
  fontVars: `--font-display:"Italiana",Georgia,serif;--font-body:"Hanken Grotesk",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-weight:300}
.sg{max-width:70rem;margin:0 auto;padding:0 clamp(1.2rem,5vw,4rem) 3rem}
.sg-top{display:flex;justify-content:space-between;align-items:baseline;padding:2rem 0 1.4rem}
.sg-top b{font:400 1.7rem var(--font-display);letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.sg-top nav{display:flex;gap:2rem;font-size:.76rem;letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.sg-top nav a{color:inherit;text-decoration:none}
.sg-top nav a[aria-current]{color:var(--vibe-action-fg);border-bottom:1px solid var(--vibe-action-fg)}
.sg-hero{display:grid;grid-template-columns:1fr 1.3fr;gap:clamp(1.4rem,5vw,5rem);align-items:center;min-height:32rem;border-top:1px solid var(--vibe-border)}
.sg-hero h1{margin:0;font:400 clamp(2.6rem,6vw,4.6rem)/1.02 var(--font-display);color:var(--vibe-chart-highlight)}
.sg-hero p{margin:1.3rem 0 0;max-width:22rem;line-height:1.8;color:var(--vibe-muted-fg)}
.sg-hero a{display:inline-block;margin-top:1.8rem;padding-bottom:.3rem;border-bottom:1px solid var(--vibe-action-fg);font-size:.76rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg);text-decoration:none}
.sg-fig{position:relative;aspect-ratio:4/5;background:var(--vibe-panel-bg);display:grid;place-items:end center;overflow:hidden}
.sg-fig::before{content:"";position:absolute;inset:8% 14% 0;background:linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-interval-bg));border-radius:40% 40% 0 0}
.sg-fig::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3.4rem;background:repeating-linear-gradient(90deg,var(--vibe-prompt-bg) 0 .9rem,var(--vibe-selected-bg) .9rem 1.8rem)}
.sg-fig i{position:absolute;top:1rem;right:1rem;font:300 .68rem var(--font-body);font-style:normal;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.sg-fig s{position:absolute;left:50%;top:42%;width:3px;height:3rem;background:var(--vibe-quote-glow);transform:translateX(-50%);text-decoration:none}
.sg-row{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(1rem,3vw,2.4rem);padding:3rem 0;border-top:1px solid var(--vibe-border)}
.sg-item small{font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.sg-item b{display:block;margin:.5rem 0 .4rem;font:400 1.6rem var(--font-display);color:var(--vibe-chart-highlight)}
.sg-item p{margin:0;font-size:.9rem;line-height:1.7;color:var(--vibe-muted-fg)}
.sg-item::before{content:"";display:block;width:100%;height:11rem;margin-bottom:1.1rem;background:var(--vibe-interval-bg)}
.sg-item:nth-child(2)::before{background:var(--vibe-quote-bg)}
.sg-item:nth-child(3)::before{background:var(--vibe-panel-bg)}
.sg-note{padding:2.4rem 0;border-top:1px solid var(--vibe-border);display:grid;grid-template-columns:1fr 2fr;gap:2rem}
.sg-note span{font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg)}
.sg-note p{margin:0;font:400 1.4rem/1.5 var(--font-display);color:var(--vibe-chart-highlight);max-width:34rem}
.sg-foot{padding-top:1.4rem;border-top:1px solid var(--vibe-border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
@media(max-width:760px){.sg-hero,.sg-note{grid-template-columns:1fr}.sg-row{grid-template-columns:1fr}.sg-top nav{display:none}}
`,
  body: () => `
<div class="sg">
  <header class="sg-top"><b>Soft Goods</b><nav aria-label="Primary"><a href="#new" aria-current="page">New</a><a href="#knit">Knitwear</a><a href="#hosiery">Hosiery</a><a href="#journal">Journal</a></nav></header>
  <section class="sg-hero" id="new">
    <div>
      <h1>The oversized sweater, quietly</h1>
      <p>Cream wool, long sleeves, a pair of white stockings. A wardrobe that asks for nothing and gets looked at anyway.</p>
      <a href="#knit">View the collection</a>
    </div>
    <div class="sg-fig" aria-hidden="true"><i>Look 01 · Cream / Blush</i><s></s></div>
  </section>
  <section class="sg-row" id="knit">
    <article class="sg-item"><small>Knitwear</small><b>Cloud sweater</b><p>Brushed wool that falls past the wrist. Washes soft, wears softer.</p></article>
    <article class="sg-item"><small>Hosiery</small><b>White stocking, sheer</b><p>A matte weave with a single pink seam. Knee-high or thigh.</p></article>
    <article class="sg-item" id="hosiery"><small>Sleepwear</small><b>Silk bedroom set</b><p>For slow mornings and the long middle of the afternoon.</p></article>
  </section>
  <section class="sg-note" id="journal"><span>From the journal</span><p>"Dress the way you'd like to be held: gently, a little over-large, and in no hurry at all."</p></section>
  <footer class="sg-foot"><span>Soft Goods · made in small batches</span><span>Shipping · Care · Stockists</span></footer>
</div>`,
  div: () => `
<div class="lf-sg" data-lookfeel-div="light-femboy">
<style>
.lf-sg{font-family:var(--font-body);font-weight:300;background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1.2rem 1.4rem}
.lf-sg-t{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:.9rem;border-bottom:1px solid var(--vibe-border)}
.lf-sg-t b{font:400 1.1rem var(--font-display);letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.lf-sg-t span{font-size:.6rem;letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.lf-sg-b{display:grid;grid-template-columns:1fr 6rem;gap:1.4rem;padding:1.1rem 0;align-items:end}
.lf-sg-b h4{margin:0;font:400 1.7rem/1.05 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-sg-b a{display:inline-block;margin-top:.8rem;padding-bottom:.2rem;border-bottom:1px solid var(--vibe-action-fg);font-size:.6rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-sg-f{aspect-ratio:4/5;background:linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-interval-bg));border-bottom:.8rem solid var(--vibe-selected-bg)}
</style>
  <div class="lf-sg-t"><b>Soft Goods</b><span>New · Knitwear · Hosiery</span></div>
  <div class="lf-sg-b"><div><h4>The oversized sweater, quietly</h4><a>View the collection</a></div><div class="lf-sg-f"></div></div>
</div>`,
};
