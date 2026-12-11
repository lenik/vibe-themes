/** May (Light) — Tulip season: bulb-field stripes, fietsroute cards, bloom-week chart, kroket kiosk. */
export default {
  fonts: "Fredoka:wght@400;500;600&family=Nunito+Sans:wght@400;600;700",
  fontVars: `--font-display:"Fredoka","Trebuchet MS",sans-serif;--font-body:"Nunito Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.tl-bar{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.8rem clamp(1rem,4vw,3rem);background:var(--vibe-card-bg);border-bottom:4px solid var(--vibe-action-fg)}
.tl-bar b{font:600 1.35rem var(--font-display);color:var(--vibe-chart-highlight)}
.tl-bar b span{color:var(--vibe-action-fg)}
.tl-bar nav{display:flex;gap:1.1rem;font-weight:700;font-size:.82rem}.tl-bar a{text-decoration:none;color:var(--vibe-muted-fg)}
.tl-field{position:relative;height:min(52vh,24rem);overflow:hidden;display:flex;align-items:flex-start;justify-content:center;padding-top:2.2rem;background:linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-surface-bg) 40%)}
.tl-rows{position:absolute;left:-30%;right:-30%;bottom:0;height:64%;transform:perspective(26rem) rotateX(58deg);transform-origin:50% 100%;background:repeating-linear-gradient(90deg,var(--vibe-action-fg) 0 3rem,var(--vibe-chart-highlight) 3rem 6rem,var(--vibe-interval-bg) 6rem 9rem,var(--vibe-quote-glow) 9rem 12rem,var(--vibe-prompt-bg) 12rem 15rem)}
.tl-rows::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(180deg,transparent 0 1.1rem,color-mix(in srgb,var(--vibe-window-bg) 55%,transparent) 1.1rem 1.25rem)}
.tl-field h1{position:relative;margin:0;padding:.7rem 1.6rem;font:600 clamp(2.2rem,7vw,4.6rem)/1 var(--font-display);background:var(--vibe-card-bg);border:3px solid var(--vibe-window-fg);border-radius:1.6rem;box-shadow:0 .5rem 0 var(--vibe-window-fg);transform:rotate(-1.5deg)}
.tl-field h1 em{font-style:normal;color:var(--vibe-action-fg)}
.tl-routes{padding:2.2rem clamp(1rem,4vw,3rem)}
.tl-routes h2,.tl-bloom h2{margin:0 0 1rem;font:600 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
.tl-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}
.tl-card{position:relative;padding:1.2rem 1.2rem 1rem;background:var(--vibe-card-bg);border:3px solid var(--vibe-window-fg);border-radius:1.2rem;box-shadow:0 .35rem 0 var(--vibe-window-fg)}
.tl-card em{position:absolute;top:-.9rem;right:1rem;padding:.2rem .8rem;border-radius:2rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font:600 .78rem var(--font-display);font-style:normal}
.tl-card b{display:block;font:600 1.25rem var(--font-display);margin-bottom:.35rem}
.tl-card span{font-size:.86rem;line-height:1.6;color:var(--vibe-muted-fg)}
.tl-card dl{display:flex;gap:1.2rem;margin:.9rem 0 0;font-size:.74rem}.tl-card dt{color:var(--vibe-muted-fg)}.tl-card dd{margin:0;font:600 1rem var(--font-display)}
.tl-bloom{padding:0 clamp(1rem,4vw,3rem) 3rem}
.tl-chart{display:grid;grid-template-columns:7rem repeat(6,1fr);gap:.4rem .3rem;align-items:center;font-size:.74rem;padding:1rem;background:var(--vibe-surface-bg);border-radius:1rem}
.tl-chart .h{color:var(--vibe-muted-fg);text-align:center;font-weight:700}
.tl-chart .n{font-weight:700}
.tl-chart i{height:1.1rem;border-radius:1rem;background:var(--vibe-action-fg)}
.tl-chart i.s1{grid-column:span 2;background:var(--vibe-chart-highlight)}.tl-chart i.s2{grid-column:span 3;background:var(--vibe-interval-bg)}.tl-chart i.s3{grid-column:span 2;background:var(--vibe-quote-glow)}
.tl-chart i.skip{background:transparent}
.tl-foot{padding:1rem clamp(1rem,4vw,3rem);font-size:.76rem;color:var(--vibe-muted-fg);border-top:1px solid var(--vibe-border)}
@media(max-width:800px){.tl-cards{grid-template-columns:1fr}.tl-chart{grid-template-columns:5rem repeat(6,1fr)}}
`,
  body: () => `
<main>
  <header class="tl-bar"><b>Tulpen<span>route</span></b><nav aria-label="Primary"><a href="#routes">Fietsroutes</a><a href="#bloom">Bloeikalender</a><a href="#routes">Kroket-kiosk</a></nav></header>
  <section class="tl-field"><div class="tl-rows"></div><h1>Tulips are <em>open</em></h1></section>
  <section class="tl-routes" id="routes">
    <h2>Three ways through the bulb fields</h2>
    <div class="tl-cards">
      <article class="tl-card"><em>easy</em><b>Lisse loop</b><span>Flat, flower-lined, 18 km. Stop at the windmill for stroopwafel; keep off the rows when you take photos.</span><dl><div><dt>distance</dt><dd>18 km</dd></div><div><dt>time</dt><dd>2 h</dd></div></dl></article>
      <article class="tl-card"><em>family</em><b>Keukenhof &amp; back</b><span>Park entry at opening, then the quiet dune road home. Pack rain jackets; May sky changes its mind.</span><dl><div><dt>distance</dt><dd>26 km</dd></div><div><dt>time</dt><dd>3 h</dd></div></dl></article>
      <article class="tl-card"><em>sporty</em><b>Noordwijk dunes</b><span>Headwind out, tailwind home. Beach café at the turnaround serves bitterballen until sunset.</span><dl><div><dt>distance</dt><dd>41 km</dd></div><div><dt>time</dt><dd>4½ h</dd></div></dl></article>
    </div>
  </section>
  <section class="tl-bloom" id="bloom">
    <h2>Bloom calendar</h2>
    <div class="tl-chart">
      <span></span><span class="h">Apr 1</span><span class="h">Apr 2</span><span class="h">Apr 3</span><span class="h">Apr 4</span><span class="h">May 1</span><span class="h">May 2</span>
      <span class="n">Single early</span><i class="skip"></i><i class="s1"></i><i class="skip"></i><i class="skip"></i><i class="skip"></i>
      <span class="n">Triumph</span><i class="skip"></i><i class="skip"></i><i class="s2"></i><i class="skip"></i>
      <span class="n">Parrot</span><i class="skip"></i><i class="skip"></i><i class="skip"></i><i class="skip"></i><i class="s3"></i>
    </div>
  </section>
  <footer class="tl-foot">Koningsdag-oranje stalls on the roadside · please don't pick flowers · open daily 8:00–19:30</footer>
</main>`,
  div: () => `
<div class="lf-tl" data-lookfeel-div="light-may">
<style>
.lf-tl{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-tl-f{position:relative;height:8.4rem;overflow:hidden;display:flex;justify-content:center;padding-top:.8rem;background:linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-surface-bg))}
.lf-tl-f i{position:absolute;left:-30%;right:-30%;bottom:0;height:60%;transform:perspective(14rem) rotateX(56deg);transform-origin:50% 100%;background:repeating-linear-gradient(90deg,var(--vibe-action-fg) 0 1.6rem,var(--vibe-chart-highlight) 1.6rem 3.2rem,var(--vibe-interval-bg) 3.2rem 4.8rem,var(--vibe-quote-glow) 4.8rem 6.4rem)}
.lf-tl-f b{position:relative;height:fit-content;padding:.4rem .9rem;font:600 1.5rem var(--font-display);background:var(--vibe-card-bg);border:2px solid var(--vibe-window-fg);border-radius:1rem;box-shadow:0 .25rem 0 var(--vibe-window-fg);transform:rotate(-1.5deg)}
.lf-tl-r{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;padding:.9rem 1rem}
.lf-tl-r div{padding:.6rem .7rem;background:var(--vibe-card-bg);border:2px solid var(--vibe-window-fg);border-radius:.8rem;font-size:.72rem;color:var(--vibe-muted-fg)}
.lf-tl-r b{display:block;font:600 .95rem var(--font-display);color:var(--vibe-window-fg)}
@media(max-width:560px){.lf-tl-r{grid-template-columns:1fr}}
</style>
  <div class="lf-tl-f"><i></i><b>Tulips are open</b></div>
  <div class="lf-tl-r"><div><b>Lisse loop</b>18 km · easy</div><div><b>Keukenhof &amp; back</b>26 km · family</div><div><b>Noordwijk dunes</b>41 km · sporty</div></div>
</div>`,
};
