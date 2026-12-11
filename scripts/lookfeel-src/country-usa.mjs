/** USA (Light) — Mile Marker 66 Diner: roadside diner with highway postcard hero and counter menu. */
export default {
  fonts: "Bowlby+One&family=Roboto+Slab:wght@400;600;700&family=Caveat+Brush",
  fontVars: `--font-display:"Bowlby One",Impact,sans-serif;--font-body:"Roboto Slab",Georgia,serif;--font-hand:"Caveat Brush",cursive;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.mm-road{position:relative;padding:2.2rem 1.2rem 5.5rem;text-align:center;background:var(--vibe-interval-bg);border-bottom:6px solid var(--vibe-chart-highlight);overflow:hidden}
.mm-road::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2.6rem;background:var(--vibe-chart-highlight);border-top:4px solid var(--vibe-border)}
.mm-road::before{content:"";position:absolute;left:0;right:0;bottom:1.15rem;height:.3rem;z-index:1;background:repeating-linear-gradient(90deg,var(--vibe-interval-bg) 0 2.2rem,transparent 2.2rem 4.4rem)}
.mm-shield{position:relative;display:inline-grid;place-items:center;width:5.4rem;height:6rem;margin-bottom:.8rem;clip-path:polygon(50% 0,100% 18%,92% 100%,8% 100%,0 18%);background:var(--vibe-window-bg);color:var(--vibe-chart-highlight);font:400 2.3rem var(--font-display);border:0}
.mm-shield small{position:absolute;top:.6rem;font:700 .5rem var(--font-body);letter-spacing:.2em;color:var(--vibe-action-fg)}
.mm-road h1{margin:0;font:400 clamp(2.4rem,8vw,5rem)/.95 var(--font-display);color:var(--vibe-action-fg);text-shadow:3px 3px 0 var(--vibe-window-bg)}
.mm-road p{margin:.8rem auto 0;max-width:30rem;font-size:1.02rem;line-height:1.6;color:var(--vibe-interval-fg)}
.mm-counter{max-width:58rem;margin:-2.2rem auto 0;position:relative;display:grid;grid-template-columns:1fr 1fr;border:4px solid var(--vibe-chart-highlight);background:var(--vibe-card-bg);box-shadow:8px 8px 0 var(--vibe-action-fg)}
.mm-counter section{padding:1.6rem}
.mm-counter section+section{border-left:4px dashed var(--vibe-border)}
.mm-counter h2{margin:0 0 1rem;font:400 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
.mm-counter li{list-style:none;display:flex;justify-content:space-between;gap:1rem;padding:.55rem 0;border-bottom:1px dotted var(--vibe-border);font-weight:600}
.mm-counter ul{margin:0;padding:0}
.mm-counter li span{color:var(--vibe-action-fg)}
.mm-counter li em{display:block;font-weight:400;font-style:normal;font-size:.8rem;color:var(--vibe-muted-fg)}
.mm-note{max-width:58rem;margin:2rem auto 3rem;padding:0 1rem;display:flex;gap:1.2rem;align-items:center}
.mm-note q{flex:1;padding:1.2rem 1.4rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:400 1.5rem/1.3 var(--font-hand);transform:rotate(-1deg);quotes:none}
.mm-note small{flex:0 0 12rem;font-size:.85rem;line-height:1.6;color:var(--vibe-muted-fg)}
@media(max-width:700px){.mm-counter{grid-template-columns:1fr}.mm-counter section+section{border:0;border-top:4px dashed var(--vibe-border)}.mm-note{flex-direction:column}}
`,
  body: () => `
<header class="mm-road">
  <div class="mm-shield"><small>HIGHWAY</small>66</div>
  <h1>Mile Marker Diner</h1>
  <p>Seligman, Arizona. Coffee since 1947, pie until the last trucker goes home.</p>
</header>
<section class="mm-counter">
  <section><h2>Breakfast, all day</h2><ul>
    <li><div>Two eggs, any style<em>Hash browns, toast, a refill</em></div><span>$9</span></li>
    <li><div>Biscuits &amp; gravy<em>Sausage gravy, black pepper</em></div><span>$8</span></li>
    <li><div>Chile verde omelette<em>Hatch chiles, jack cheese</em></div><span>$12</span></li></ul></section>
  <section><h2>Pie case</h2><ul>
    <li><div>Sour-cherry lattice<em>Baked at 4 a.m.</em></div><span>$6</span></li>
    <li><div>Banana cream<em>Meringue as tall as your hat</em></div><span>$6</span></li>
    <li><div>Pecan<em>When the truck from Georgia shows</em></div><span>$7</span></li></ul></section>
</section>
<div class="mm-note"><q>Leave a postcard, take a slice.</q><small>The booth wall holds seven decades of postcards — Tokyo, Tulsa, a lighthouse in Maine. Pin yours.</small></div>`,
  div: () => `
<div class="lf-mm" data-lookfeel-div="country-usa">
<style>
.lf-mm{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-mm-r{position:relative;padding:1.2rem 1rem 2.4rem;text-align:center;background:var(--vibe-interval-bg);border-bottom:5px solid var(--vibe-chart-highlight);overflow:hidden}
.lf-mm-r b{font:400 2rem/1 var(--font-display);color:var(--vibe-action-fg);text-shadow:2px 2px 0 var(--vibe-window-bg)}
.lf-mm-r small{display:block;margin-top:.4rem;font-size:.75rem;color:var(--vibe-interval-fg)}
.lf-mm-r::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1rem;background:var(--vibe-chart-highlight)}
.lf-mm-c{margin:-.9rem 1rem 1rem;position:relative;display:flex;justify-content:space-between;padding:.7rem .9rem;background:var(--vibe-card-bg);border:3px solid var(--vibe-chart-highlight);box-shadow:5px 5px 0 var(--vibe-action-fg);font-size:.82rem;font-weight:600}
.lf-mm-c span{color:var(--vibe-action-fg)}
</style>
<div class="lf-mm-r"><b>Mile Marker Diner</b><small>Seligman, AZ · coffee since 1947</small></div>
<div class="lf-mm-c"><div>Sour-cherry lattice</div><span>$6</span></div>
</div>`,
};
