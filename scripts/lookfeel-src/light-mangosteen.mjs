/** Mangosteen (Light) — Chanthaburi fruit-market zine with a segment-count field guide. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Gloock&family=Sarabun:wght@300;400;500;700",
  fontVars: `--font-display:"Gloock",Georgia,serif;--font-body:"Sarabun",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:400 16px/1.7 var(--font-body)}
.mg-top{display:flex;justify-content:space-between;align-items:center;padding:1rem clamp(1.2rem,4vw,3.5rem);border-bottom:2px solid var(--vibe-action-fg);gap:1rem;flex-wrap:wrap}
.mg-top b{font:400 1.7rem var(--font-display);color:var(--vibe-chart-highlight)}
.mg-top b i{font:italic 400 .9rem var(--font-body);margin-left:.6rem;color:var(--vibe-muted-fg)}
.mg-top nav{display:flex;gap:1.4rem;font-size:.84rem;letter-spacing:.1em;text-transform:uppercase;font-weight:500}
.mg-top a{color:var(--vibe-window-fg);text-decoration:none}
.mg-hero{display:grid;grid-template-columns:1fr 1fr;min-height:32rem}
.mg-fruit{background:var(--vibe-interval-bg);display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
.mg-cut{width:17rem;height:17rem;border-radius:50%;background:var(--vibe-action-fg);position:relative;box-shadow:inset -1.2rem -1.4rem 2.6rem -1rem var(--vibe-chart-highlight)}
.mg-cut::before{content:"";position:absolute;inset:1.1rem;border-radius:50%;background:var(--vibe-surface-bg);box-shadow:inset 0 0 0 .3rem var(--vibe-quote-glow)}
.mg-cut::after{content:"";position:absolute;inset:3.2rem;border-radius:50%;background:conic-gradient(var(--vibe-card-bg) 0 17%,var(--vibe-quote-bg) 17% 20%,var(--vibe-card-bg) 20% 37%,var(--vibe-quote-bg) 37% 40%,var(--vibe-card-bg) 40% 57%,var(--vibe-quote-bg) 57% 60%,var(--vibe-card-bg) 60% 77%,var(--vibe-quote-bg) 77% 80%,var(--vibe-card-bg) 80% 97%,var(--vibe-quote-bg) 97% 100%)}
.mg-calyx{position:absolute;top:calc(50% - 10.2rem);left:50%;transform:translateX(-50%);width:4.2rem;height:1.6rem;background:var(--vibe-interval-fg);border-radius:1rem 1rem 0 0;z-index:1}
.mg-lead{padding:clamp(2rem,6vw,4.5rem);display:flex;flex-direction:column;justify-content:center;background:var(--vibe-surface-bg)}
.mg-lead small{font-size:.74rem;letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-action-fg);font-weight:700}
.mg-lead h1{margin:.6rem 0 1rem;font:400 clamp(2.4rem,5.6vw,4.2rem)/1.05 var(--font-display)}
.mg-lead p{margin:0 0 1.3rem;max-width:28rem;color:var(--vibe-muted-fg)}
.mg-lead a{align-self:flex-start;padding:.7rem 1.5rem;background:var(--vibe-action-fg);color:var(--vibe-surface-bg);text-decoration:none;font-weight:500;letter-spacing:.06em;border-radius:2rem}
.mg-guide{padding:3rem clamp(1.2rem,4vw,3.5rem)}
.mg-guide h2{margin:0 0 .4rem;font:400 1.9rem var(--font-display);color:var(--vibe-chart-highlight)}
.mg-guide>p{margin:0 0 1.6rem;color:var(--vibe-muted-fg)}
.mg-seg{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}
.mg-seg article{padding:1.3rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);text-align:center}
.mg-seg b{display:block;font:400 3rem/1 var(--font-display);color:var(--vibe-action-fg)}
.mg-seg span{display:block;margin-top:.3rem;font-size:.86rem;color:var(--vibe-muted-fg)}
.mg-seg em{display:block;margin-top:.6rem;font-style:normal;font-weight:700;font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--vibe-interval-fg)}
.mg-stall{margin:0 clamp(1.2rem,4vw,3.5rem) 2.4rem;padding:1.4rem 1.8rem;background:var(--vibe-quote-bg);border-left:6px solid var(--vibe-action-fg);color:var(--vibe-quote-text);display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap}
.mg-stall b{font:400 1.3rem var(--font-display)}
.mg-foot{padding:0 clamp(1.2rem,4vw,3.5rem) 2rem;font-size:.8rem;color:var(--vibe-muted-fg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem}
@media(max-width:820px){.mg-hero,.mg-seg{grid-template-columns:1fr 1fr}.mg-hero{grid-template-columns:1fr}.mg-fruit{min-height:22rem}}
`,
  body: () => `
<main>
  <header class="mg-top"><b>Purple Stall<i>จันทบุรี · field notes</i></b><nav aria-label="Primary"><a href="#">Season</a><a href="#guide">Field guide</a><a href="#">Stall map</a><a href="#">Order</a></nav></header>
  <section class="mg-hero">
    <div class="mg-fruit" aria-hidden="true"><div class="mg-calyx"></div><div class="mg-cut"></div></div>
    <div class="mg-lead">
      <small>Zine no. 14 · peak season, May–July</small>
      <h1>Count the petals before you bite.</h1>
      <p>The queen of fruits hides her secret underneath: the number of segments on the base matches the number of white wedges inside. A stall-keeper's guide to choosing, cracking and eating.</p>
      <a href="#guide">Read the guide</a>
    </div>
  </section>
  <section class="mg-guide" id="guide">
    <h2>Field guide: the base tells all</h2>
    <p>Look underneath before you pay. Four pads mean the smallest fruit; eight means the biggest, but often the most seeds.</p>
    <div class="mg-seg">
      <article><b>4</b><span>Petals on the base</span><em>Tiny, sweetest</em></article>
      <article><b>5</b><span>Petals on the base</span><em>Balanced</em></article>
      <article><b>6</b><span>Petals on the base</span><em>Juicy, mild</em></article>
      <article><b>8</b><span>Petals on the base</span><em>Large, tangy</em></article>
    </div>
  </section>
  <aside class="mg-stall"><div><b>Stall 17, Chanthaburi night market</b><br>Fruit graded by hand each dawn. Ask for the soft-squeeze test.</div><div>Open from 06:00 · until the baskets are empty</div></aside>
  <footer class="mg-foot"><span>Purple Stall zine · printed on recycled newsprint</span><span>Share a basket · Subscribe · Back issues</span></footer>
</main>`,
  div: () => `
<div class="lf-mg" data-lookfeel-div="light-mangosteen">
<style>
.lf-mg{font:14px/1.6 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-mg-t{display:flex;justify-content:space-between;align-items:baseline;padding:.7rem 1rem;border-bottom:2px solid var(--vibe-action-fg)}
.lf-mg-t b{font:400 1.2rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-mg-t span{font-size:.62rem;letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lf-mg-h{display:grid;grid-template-columns:7rem 1fr;gap:1rem;align-items:center;padding:1rem}
.lf-mg-h i{display:block;width:6rem;height:6rem;border-radius:50%;background:var(--vibe-action-fg);position:relative}
.lf-mg-h i::after{content:"";position:absolute;inset:1rem;border-radius:50%;background:var(--vibe-card-bg);box-shadow:0 0 0 .2rem var(--vibe-quote-glow)}
.lf-mg-h h3{margin:0;font:400 1.35rem/1.1 var(--font-display)}
.lf-mg-h p{margin:.3rem 0 0;font-size:.76rem;color:var(--vibe-muted-fg)}
.lf-mg-s{display:grid;grid-template-columns:repeat(4,1fr);gap:.4rem;padding:0 1rem 1rem}
.lf-mg-s div{padding:.4rem;text-align:center;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);font-size:.66rem;color:var(--vibe-muted-fg)}
.lf-mg-s b{display:block;font:400 1.5rem/1 var(--font-display);color:var(--vibe-action-fg)}
</style>
  <div class="lf-mg-t"><b>Purple Stall</b><span>zine no. 14</span></div>
  <div class="lf-mg-h"><i></i><div><h3>Count the petals before you bite.</h3><p>A stall-keeper's guide to choosing and cracking.</p></div></div>
  <div class="lf-mg-s"><div><b>4</b>tiny</div><div><b>5</b>balanced</div><div><b>6</b>juicy</div><div><b>8</b>large</div></div>
</div>`,
};
