/** Tomato (Light) — heirloom farm-stand broadsheet with a chalkboard price list. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,700;0,9..144,900;1,9..144,400&family=Nunito:wght@400;600;700",
  fontVars: `--font-display:"Fraunces",Georgia,serif;--font-body:"Nunito",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:400 15.5px/1.65 var(--font-body)}
.tm{max-width:70rem;margin:0 auto;padding:0 clamp(1rem,3vw,2rem) 3rem}
.tm-mast{display:flex;justify-content:space-between;align-items:flex-end;padding:1.4rem 0 .6rem;border-bottom:4px double var(--vibe-window-fg);gap:1rem;flex-wrap:wrap}
.tm-mast h1{margin:0;font:900 clamp(2.6rem,7vw,5rem)/.9 var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:-.02em}
.tm-mast h1 i{font-weight:400;color:var(--vibe-action-fg)}
.tm-mast p{margin:0;font-size:.78rem;text-align:right;color:var(--vibe-muted-fg);line-height:1.4}
.tm-bar{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;padding:.4rem 0;font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;border-bottom:1px solid var(--vibe-border);font-weight:700}
.tm-bar a{color:var(--vibe-muted-fg);text-decoration:none}
.tm-lead{display:grid;grid-template-columns:2fr 1fr;gap:1.8rem;padding:1.8rem 0}
.tm-story small{font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg);font-weight:700}
.tm-story h2{margin:.4rem 0 .8rem;font:900 clamp(2rem,4.6vw,3.2rem)/1.04 var(--font-display)}
.tm-story p{margin:0 0 .9rem;columns:2;column-gap:1.6rem}
.tm-art{margin:0 0 1.2rem;height:12rem;background:radial-gradient(circle at 30% 60%,var(--vibe-action-fg) 0 3.2rem,transparent 3.3rem),radial-gradient(circle at 56% 44%,var(--vibe-chart-highlight) 0 4rem,transparent 4.1rem),radial-gradient(circle at 78% 64%,var(--vibe-quote-glow) 0 2.8rem,transparent 2.9rem),var(--vibe-interval-bg);border:1px solid var(--vibe-border);position:relative}
.tm-art::after{content:"Brandywine · Cherokee Purple · Sungold";position:absolute;left:.7rem;bottom:.5rem;font:italic 400 .8rem var(--font-display);color:var(--vibe-interval-fg)}
.tm-board{background:var(--vibe-interval-fg);color:var(--vibe-surface-bg);padding:1.4rem 1.5rem;border:6px solid var(--vibe-chart-highlight);align-self:start}
.tm-board h3{margin:0 0 .8rem;text-align:center;font:900 1.6rem var(--font-display);letter-spacing:.04em;text-transform:uppercase}
.tm-board div{display:flex;justify-content:space-between;gap:.5rem;padding:.35rem 0;border-bottom:1px dashed var(--vibe-surface-bg);font-weight:600}
.tm-board div span{opacity:.9}
.tm-board p{margin:.8rem 0 0;font:italic 400 .86rem var(--font-display);text-align:center}
.tm-three{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;padding-top:1.4rem;border-top:1px solid var(--vibe-border)}
.tm-three article{padding:1.1rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.tm-three small{font-size:.66rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg);font-weight:700}
.tm-three h3{margin:.3rem 0;font:700 1.2rem var(--font-display)}
.tm-three p{margin:0;font-size:.86rem;color:var(--vibe-muted-fg)}
.tm-foot{margin-top:1.6rem;padding:.8rem 1rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border-left:5px solid var(--vibe-quote-glow);font-weight:600}
@media(max-width:820px){.tm-lead,.tm-three{grid-template-columns:1fr}.tm-story p{columns:1}}
`,
  body: () => `
<main class="tm">
  <header class="tm-mast"><h1>The Tomato <i>Table</i></h1><p>Saturday broadsheet of Beanfield Farm<br>Vol. 9 · No. 31 · Price: one smile</p></header>
  <div class="tm-bar"><a href="#">Market hours</a><a href="#">CSA shares</a><a href="#">Canning day</a><a href="#">Recipes</a></div>
  <section class="tm-lead">
    <article class="tm-story">
      <div class="tm-art" aria-hidden="true"></div>
      <small>Front page · August</small>
      <h2>The year of the lopsided heirloom</h2>
      <p>The cracks are not defects. They are the proof that the rain came late and the sun came hard. Slice them thick, add salt, and stand at the sink the way your grandmother did.</p>
      <p>This week the stand carries thirteen varieties, from the green-shouldered Cherokee Purple to a tiny golden cherry that lasts about four minutes in any child's hand.</p>
    </article>
    <aside class="tm-board">
      <h3>Today's chalk</h3>
      <div><span>Brandywine, lb</span><span>$4.50</span></div>
      <div><span>Cherokee Purple, lb</span><span>$4.25</span></div>
      <div><span>Sungold, pint</span><span>$5.00</span></div>
      <div><span>Seconds for sauce, 5 lb</span><span>$8.00</span></div>
      <p>Basil is free if you buy three.</p>
    </aside>
  </section>
  <section class="tm-three">
    <article><small>Recipe</small><h3>Tomato toast, three ways</h3><p>Salted, with anchovy, or with a thread of honey. All of them with too much butter.</p></article>
    <article><small>Canning day</small><h3>Sauce Saturday, 9 a.m.</h3><p>Bring jars, an apron and strong opinions about garlic. Pizzas at noon.</p></article>
    <article><small>Letters</small><h3>"How do I ripen them?"</h3><p>Patience, a paper bag and a window that gets afternoon sun. Not the fridge.</p></article>
  </section>
  <p class="tm-foot">Beanfield Farm Stand · Mill Road, mile 3 · Saturdays 8 – 1 · cash, cards and tomatoes-for-tomatoes swaps</p>
</main>`,
  div: () => `
<div class="lf-tm" data-lookfeel-div="light-tomato">
<style>
.lf-tm{font:13.5px/1.55 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.9rem 1rem}
.lf-tm-m{display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:.4rem;border-bottom:4px double var(--vibe-window-fg)}
.lf-tm-m b{font:900 1.9rem/.95 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-tm-m span{font-size:.66rem;color:var(--vibe-muted-fg);text-align:right}
.lf-tm-g{display:grid;grid-template-columns:2fr 1fr;gap:.9rem;margin-top:.8rem}
.lf-tm-g h3{margin:0 0 .3rem;font:900 1.3rem/1.1 var(--font-display)}
.lf-tm-g p{margin:0;font-size:.78rem;color:var(--vibe-muted-fg)}
.lf-tm-c{background:var(--vibe-interval-fg);color:var(--vibe-surface-bg);padding:.7rem .8rem;border:4px solid var(--vibe-chart-highlight);font-size:.74rem;font-weight:600}
.lf-tm-c div{display:flex;justify-content:space-between;border-bottom:1px dashed var(--vibe-surface-bg);padding:.15rem 0}
@media(max-width:560px){.lf-tm-g{grid-template-columns:1fr}}
</style>
  <div class="lf-tm-m"><b>The Tomato Table</b><span>Beanfield Farm · No. 31</span></div>
  <div class="lf-tm-g"><div><h3>The year of the lopsided heirloom</h3><p>Cracks are proof the rain came late. Slice thick, add salt.</p></div>
  <div class="lf-tm-c"><div><span>Brandywine</span><span>$4.50</span></div><div><span>Sungold</span><span>$5.00</span></div><div><span>Seconds</span><span>$8.00</span></div></div></div>
</div>`,
};
