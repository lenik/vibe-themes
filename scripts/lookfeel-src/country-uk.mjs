/** United Kingdom (Light) — The Wren & Hedgerow: village tearoom, cream-tea menu with leaders. */
export default {
  fonts: "Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Cabin:wght@400;500;600",
  fontVars: `--font-display:"Libre Baskerville",Georgia,serif;--font-body:"Cabin",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.wh{display:grid;grid-template-columns:minmax(0,26rem) 1fr;min-height:100vh}
.wh-door{position:sticky;top:0;height:100vh;padding:2.5rem 2rem;display:flex;flex-direction:column;justify-content:space-between;background:var(--vibe-quote-bg);color:var(--vibe-quote-text)}
.wh-door::before{content:"";position:absolute;inset:1.2rem;border:2px solid var(--vibe-action-fg);border-radius:12rem 12rem 0 0;pointer-events:none;opacity:.8}
.wh-door>*{position:relative;padding:0 1rem}
.wh-door small{font-size:.7rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg)}
.wh-door h1{margin:.6rem 0 0;font:italic 700 2.8rem/1.05 var(--font-display);color:var(--vibe-chart-highlight)}
.wh-door p{font:italic 400 1rem/1.7 var(--font-display)}
.wh-door .sign{margin:0;text-align:center;font:700 .7rem var(--font-body);letter-spacing:.3em;text-transform:uppercase;border-top:1px solid var(--vibe-border);padding-top:1rem}
.wh-menu{padding:3.5rem clamp(1.4rem,5vw,4.5rem);max-width:46rem}
.wh-menu h2{margin:2.4rem 0 1rem;font:italic 400 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
.wh-menu h2:first-child{margin-top:0}
.wh-item{display:flex;align-items:baseline;gap:.5rem;margin:0 0 .3rem}
.wh-item b{font:700 1rem var(--font-body)}
.wh-item::after{content:"";order:2;flex:1;border-bottom:2px dotted var(--vibe-border);margin:0 .2rem}
.wh-item s{order:3;text-decoration:none;font:italic 400 1rem var(--font-display);color:var(--vibe-action-fg)}
.wh-item+p{margin:0 0 1.1rem;font-size:.88rem;color:var(--vibe-muted-fg);line-height:1.55}
.wh-board{margin-top:2.5rem;padding:1.2rem 1.4rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-left:4px solid var(--vibe-action-fg);font-size:.9rem;line-height:1.7;color:var(--vibe-muted-fg)}
.wh-board b{color:var(--vibe-chart-highlight);font-family:var(--font-display)}
@media(max-width:800px){.wh{grid-template-columns:1fr}.wh-door{position:relative;height:auto;gap:2rem}}
`,
  body: () => `
<div class="wh">
  <aside class="wh-door">
    <div><small>Chipping Campden · Cotswolds</small><h1>The Wren &amp; Hedgerow</h1></div>
    <p>A village tearoom in an old wool merchant's cottage. Scones are baked at seven, run out by three, and not apologised for.</p>
    <p class="sign">Open Wed – Sun · 10 till 4</p>
  </aside>
  <main class="wh-menu">
    <h2>Cream tea</h2>
    <div class="wh-item"><b>Two warm scones</b><s>£6.50</s></div><p>Clotted cream from the next farm, strawberry jam, a pot of Assam.</p>
    <div class="wh-item"><b>Cheese scone &amp; chutney</b><s>£6.00</s></div><p>Mature cheddar baked into the crust. Rhubarb chutney on the side.</p>
    <h2>Afternoon, properly</h2>
    <div class="wh-item"><b>Finger sandwiches</b><s>£14.00</s></div><p>Cucumber, egg &amp; cress, coronation chicken. Crusts removed with ceremony.</p>
    <div class="wh-item"><b>Victoria sponge, slice</b><s>£4.80</s></div><p>Jam, butter cream, no argument.</p>
    <div class="wh-board"><b>The rule of the room:</b> jam first or cream first, we serve both — but it's Devon or Cornwall in the privacy of your own table.</div>
  </main>
</div>`,
  div: () => `
<div class="lf-wh" data-lookfeel-div="country-uk">
<style>
.lf-wh{display:grid;grid-template-columns:10rem 1fr;background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-wh aside{padding:1.2rem 1rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text)}
.lf-wh aside b{font:italic 700 1.3rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-wh aside small{display:block;margin-top:.5rem;font-size:.58rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-wh div{padding:1.2rem 1.3rem}
.lf-wh-i{display:flex;align-items:baseline;gap:.4rem;font-size:.88rem;margin-bottom:.4rem}
.lf-wh-i::after{content:"";order:2;flex:1;border-bottom:2px dotted var(--vibe-border)}
.lf-wh-i s{order:3;text-decoration:none;font:italic 400 .95rem var(--font-display);color:var(--vibe-action-fg)}
@media(max-width:520px){.lf-wh{grid-template-columns:1fr}}
</style>
<aside><b>The Wren &amp; Hedgerow</b><small>Village tearoom</small></aside>
<div><div class="lf-wh-i"><b>Two warm scones</b><s>£6.50</s></div><div class="lf-wh-i"><b>Finger sandwiches</b><s>£14.00</s></div><div class="lf-wh-i"><b>Victoria sponge</b><s>£4.80</s></div></div>
</div>`,
};
