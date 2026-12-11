/** Morandi (Light) — quiet still-life ceramics gallery with bottles on a shelf. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Jost:wght@300;400;500&family=Newsreader:ital,wght@0,400;0,500;1,400",
  fontVars: `--font-display:"Newsreader",Georgia,serif;--font-body:"Jost",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:300 16px/1.7 var(--font-body)}
.mo-top{display:flex;justify-content:space-between;align-items:baseline;padding:1.8rem clamp(1.4rem,6vw,5rem)}
.mo-top b{font:400 1.7rem/1 var(--font-display);letter-spacing:.01em}
.mo-top b i{color:var(--vibe-action-fg)}
.mo-top nav{display:flex;gap:2rem;font-size:.78rem;letter-spacing:.2em;text-transform:uppercase;font-weight:400}
.mo-top nav a{color:var(--vibe-muted-fg);text-decoration:none}
.mo-wall{margin:0 clamp(1.4rem,6vw,5rem);padding:3rem 0 0;display:grid;grid-template-columns:.9fr 1.1fr;gap:3rem;align-items:end}
.mo-wall h1{margin:0;font:italic 400 clamp(2.4rem,6vw,4.6rem)/1.05 var(--font-display);letter-spacing:-.01em}
.mo-wall p{margin:1.3rem 0 0;max-width:26rem;color:var(--vibe-muted-fg)}
.mo-shelf{position:relative;height:20rem;display:flex;align-items:flex-end;gap:1.1rem;padding:0 1.5rem 0;border-bottom:6px solid var(--vibe-border)}
.mo-shelf::before{content:"";position:absolute;inset:0 0 0 0;background:var(--vibe-surface-bg);z-index:-1}
.mo-o{background:var(--vibe-interval-bg);border-radius:.4rem .4rem 0 0;position:relative}
.mo-o::before{content:"";position:absolute;left:30%;right:30%;top:-1.1rem;height:1.1rem;background:inherit;border-radius:.3rem .3rem 0 0}
.mo-o.a{width:5rem;height:11rem;background:var(--vibe-action-fg);opacity:.85}
.mo-o.b{width:7rem;height:7rem;border-radius:50% 50% .3rem .3rem;background:var(--vibe-quote-glow);opacity:.85}
.mo-o.b::before{display:none}
.mo-o.c{width:4rem;height:14rem;background:var(--vibe-interval-fg);opacity:.75}
.mo-o.d{width:6rem;height:5rem;background:var(--vibe-today-bg);border:1px solid var(--vibe-border);border-radius:0 0 3rem 3rem}
.mo-o.d::before{display:none}
.mo-o.e{width:5.2rem;height:9rem;background:var(--vibe-chart-highlight);opacity:.7}
.mo-rows{display:grid;grid-template-columns:repeat(3,1fr);gap:0;margin:3.5rem clamp(1.4rem,6vw,5rem) 0;border-top:1px solid var(--vibe-border)}
.mo-lot{padding:1.6rem 1.6rem 1.8rem 0;border-right:1px solid var(--vibe-border)}
.mo-lot+.mo-lot{padding-left:1.6rem}
.mo-lot:last-child{border-right:0}
.mo-lot small{font-size:.7rem;letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-action-fg)}
.mo-lot h3{margin:.4rem 0 .3rem;font:italic 400 1.4rem/1.2 var(--font-display)}
.mo-lot p{margin:0;color:var(--vibe-muted-fg);font-size:.9rem}
.mo-quote{margin:2.5rem clamp(1.4rem,6vw,5rem);padding:2.2rem 2.5rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:italic 400 1.5rem/1.5 var(--font-display)}
.mo-quote span{display:block;margin-top:.8rem;font:300 .78rem var(--font-body);letter-spacing:.2em;text-transform:uppercase;font-style:normal}
.mo-foot{padding:0 clamp(1.4rem,6vw,5rem) 2.4rem;display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;font-size:.76rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
@media(max-width:800px){.mo-wall,.mo-rows{grid-template-columns:1fr}.mo-lot{border-right:0;border-bottom:1px solid var(--vibe-border);padding-left:0!important}}
`,
  body: () => `
<main>
  <header class="mo-top"><b>Studio <i>Bottiglie</i></b><nav aria-label="Primary"><a href="#">Shelf</a><a href="#lots">Works</a><a href="#">Studio</a><a href="#">Visit</a></nav></header>
  <section class="mo-wall">
    <div>
      <h1>Objects, at rest.</h1>
      <p>Hand-thrown vessels in chalky glazes — dusty blue, sage, bone, a rose that has almost given up. We arrange them in the afternoon and leave them alone.</p>
    </div>
    <div class="mo-shelf" aria-hidden="true">
      <div class="mo-o a"></div><div class="mo-o b"></div><div class="mo-o c"></div><div class="mo-o d"></div><div class="mo-o e"></div>
    </div>
  </section>
  <section class="mo-rows" id="lots">
    <article class="mo-lot"><small>Series 04 · glaze</small><h3>Tall bottle, ash blue</h3><p>Thrown in two parts, wiped rather than polished. 31 cm.</p></article>
    <article class="mo-lot"><small>Series 04 · glaze</small><h3>Wide bowl, oat</h3><p>For fruit that isn't ripe yet. 24 cm, matt interior.</p></article>
    <article class="mo-lot"><small>Series 05 · edition</small><h3>Pair, bone and sage</h3><p>Sold together. One leans, on purpose. 18 + 22 cm.</p></article>
  </section>
  <blockquote class="mo-quote">"Nothing is more abstract than reality." <span>— a note pinned above the kiln</span></blockquote>
  <footer class="mo-foot"><span>Open Thursday – Sunday</span><span>Via Fondazza 36, Bologna</span></footer>
</main>`,
  div: () => `
<div class="lf-mo" data-lookfeel-div="light-morandi">
<style>
.lf-mo{font:300 14px/1.6 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1rem 1.2rem}
.lf-mo-t{display:flex;justify-content:space-between;align-items:baseline}
.lf-mo-t b{font:400 1.25rem var(--font-display)}.lf-mo-t b i{color:var(--vibe-action-fg)}
.lf-mo-t span{font-size:.64rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lf-mo-g{display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;align-items:end;margin-top:1.1rem}
.lf-mo-g h3{margin:0;font:italic 400 1.7rem/1.1 var(--font-display)}
.lf-mo-s{display:flex;align-items:flex-end;gap:.6rem;height:6.5rem;padding:0 .7rem;background:var(--vibe-surface-bg);border-bottom:4px solid var(--vibe-border)}
.lf-mo-s i{background:var(--vibe-action-fg);width:1.6rem;height:4rem;border-radius:.25rem .25rem 0 0;opacity:.85}
.lf-mo-s i:nth-child(2){background:var(--vibe-quote-glow);width:2.3rem;height:2.3rem;border-radius:50% 50% 0 0}
.lf-mo-s i:nth-child(3){background:var(--vibe-interval-fg);height:5.2rem;width:1.3rem}
.lf-mo-s i:nth-child(4){background:var(--vibe-chart-highlight);height:3rem}
@media(max-width:560px){.lf-mo-g{grid-template-columns:1fr}}
</style>
  <div class="lf-mo-t"><b>Studio <i>Bottiglie</i></b><span>Shelf · Works · Visit</span></div>
  <div class="lf-mo-g"><h3>Objects, at rest.</h3><div class="lf-mo-s"><i></i><i></i><i></i><i></i></div></div>
</div>`,
};
