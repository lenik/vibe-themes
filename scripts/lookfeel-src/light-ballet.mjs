/** Ballet (Light) — ballet company season site with programme and cast lists. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Bodoni+Moda:ital,wght@0,400;0,500;0,700;1,400&family=Nunito+Sans:wght@300;400;600",
  fontVars: `--font-display:"Bodoni Moda",Didot,serif;--font-body:"Nunito Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:300 15.5px/1.7 var(--font-body)}
.bl-top{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:1.3rem clamp(1.2rem,4vw,3.5rem);border-bottom:1px solid var(--vibe-border)}
.bl-top nav{display:flex;gap:1.6rem;font-size:.74rem;letter-spacing:.2em;text-transform:uppercase}
.bl-top nav:last-child{justify-content:flex-end}
.bl-top a{color:var(--vibe-muted-fg);text-decoration:none}
.bl-brand{text-align:center;font:italic 400 1.6rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.bl-brand small{display:block;margin-top:.35rem;font:400 .6rem var(--font-body);letter-spacing:.38em;text-transform:uppercase;color:var(--vibe-muted-fg);font-style:normal}
.bl-stage{display:grid;grid-template-columns:1fr 1fr;min-height:34rem}
.bl-poster{position:relative;background:linear-gradient(180deg,var(--vibe-quote-bg),var(--vibe-interval-bg));display:flex;align-items:center;justify-content:center;overflow:hidden;border-right:1px solid var(--vibe-border)}
.bl-arc{position:absolute;bottom:-10%;left:50%;width:34rem;height:34rem;border-radius:50%;border:1px solid var(--vibe-action-fg);transform:translateX(-50%);opacity:.5}
.bl-arc.b{width:24rem;height:24rem;opacity:.7}
.bl-fig{position:relative;width:1px;height:16rem;background:var(--vibe-action-fg)}
.bl-fig::before{content:"";position:absolute;top:-.7rem;left:-.7rem;width:1.4rem;height:1.4rem;border-radius:50%;background:var(--vibe-action-fg)}
.bl-fig::after{content:"";position:absolute;top:3rem;left:-5.5rem;width:11rem;height:1px;background:var(--vibe-action-fg);transform:rotate(-24deg)}
.bl-fig i{position:absolute;top:10.5rem;left:0;width:1px;height:6rem;background:var(--vibe-action-fg);transform-origin:top;transform:rotate(26deg)}
.bl-bill{padding:clamp(2rem,5vw,4.5rem);display:flex;flex-direction:column;justify-content:center;background:var(--vibe-surface-bg)}
.bl-bill small{font-size:.7rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg)}
.bl-bill h1{margin:.7rem 0 .3rem;font:italic 400 clamp(2.4rem,5.4vw,4rem)/1 var(--font-display)}
.bl-bill h2{margin:0;font:400 1rem var(--font-body);letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.bl-bill p{margin:1.4rem 0;max-width:26rem}
.bl-bill a{align-self:flex-start;padding:.7rem 1.8rem;border:1px solid var(--vibe-action-fg);color:var(--vibe-action-fg);text-decoration:none;font-size:.74rem;letter-spacing:.22em;text-transform:uppercase}
.bl-season{padding:3rem clamp(1.2rem,4vw,3.5rem)}
.bl-season h3{margin:0 0 1.2rem;font:italic 400 1.7rem var(--font-display);color:var(--vibe-chart-highlight)}
.bl-row{display:grid;grid-template-columns:7rem 1fr 11rem auto;gap:1.2rem;align-items:baseline;padding:1rem 0;border-top:1px solid var(--vibe-border)}
.bl-row time{font:italic 400 1.15rem var(--font-display);color:var(--vibe-action-fg)}
.bl-row b{font:500 1.15rem var(--font-display)}
.bl-row span{color:var(--vibe-muted-fg);font-size:.88rem}
.bl-row a{font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-action-fg);text-decoration:none}
.bl-cast{margin:0 clamp(1.2rem,4vw,3.5rem) 2rem;padding:1.4rem 1.8rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem}
.bl-cast div small{display:block;font-size:.66rem;letter-spacing:.22em;text-transform:uppercase;opacity:.8}
.bl-cast div b{font:italic 400 1.2rem var(--font-display)}
.bl-foot{padding:0 clamp(1.2rem,4vw,3.5rem) 2rem;font-size:.75rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem}
@media(max-width:820px){.bl-stage,.bl-cast{grid-template-columns:1fr}.bl-poster{min-height:20rem}.bl-row{grid-template-columns:1fr 1fr}.bl-top{grid-template-columns:1fr}.bl-top nav{display:none}}
`,
  body: () => `
<main>
  <header class="bl-top">
    <nav aria-label="Left"><a href="#">Season</a><a href="#">Company</a></nav>
    <div class="bl-brand">Théâtre du Cygne<small>ballet company · since 1921</small></div>
    <nav aria-label="Right"><a href="#season">Tickets</a><a href="#">School</a></nav>
  </header>
  <section class="bl-stage">
    <div class="bl-poster" aria-hidden="true"><div class="bl-arc"></div><div class="bl-arc b"></div><div class="bl-fig"><i></i></div></div>
    <div class="bl-bill">
      <small>Opening night · 14 March</small>
      <h1>Giselle</h1>
      <h2>Ballet in two acts · Adolphe Adam</h2>
      <p>Love, betrayal and the white-clad Wilis of the second act. A new staging for the full company, with orchestra, and a corps de ballet rehearsed to breathe as one.</p>
      <a href="#season">Book seats</a>
    </div>
  </section>
  <section class="bl-season" id="season">
    <h3>This season</h3>
    <div class="bl-row"><time>14 Mar</time><b>Giselle</b><span>Full company · 2h 10m</span><a href="#">Tickets →</a></div>
    <div class="bl-row"><time>25 Apr</time><b>Studio Evening</b><span>New works · 70 min</span><a href="#">Tickets →</a></div>
    <div class="bl-row"><time>06 Jun</time><b>The Nutcracker, in June</b><span>Family matinee</span><a href="#">Tickets →</a></div>
  </section>
  <aside class="bl-cast"><div><small>Giselle</small><b>Camille Aubert</b></div><div><small>Albrecht</small><b>Lucas Ferreira</b></div><div><small>Myrtha</small><b>Ilse Hartmann</b></div></aside>
  <footer class="bl-foot"><span>Place de l'Opéra 1</span><span>Box office 10 – 18 · Tue – Sat</span></footer>
</main>`,
  div: () => `
<div class="lf-bl" data-lookfeel-div="light-ballet">
<style>
.lf-bl{font:300 13.5px/1.6 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-bl-t{text-align:center;padding:.8rem;border-bottom:1px solid var(--vibe-border);font:italic 400 1.3rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-bl-t small{display:block;font:400 .56rem var(--font-body);letter-spacing:.36em;text-transform:uppercase;color:var(--vibe-muted-fg);font-style:normal}
.lf-bl-s{display:grid;grid-template-columns:1fr 1fr}
.lf-bl-p{min-height:9rem;background:linear-gradient(180deg,var(--vibe-quote-bg),var(--vibe-interval-bg));position:relative;overflow:hidden}
.lf-bl-p::before,.lf-bl-p::after{content:"";position:absolute;left:50%;bottom:-40%;width:11rem;height:11rem;border-radius:50%;border:1px solid var(--vibe-action-fg);transform:translateX(-50%)}
.lf-bl-p::after{width:7rem;height:7rem}
.lf-bl-b{padding:1.1rem;background:var(--vibe-surface-bg)}
.lf-bl-b small{font-size:.58rem;letter-spacing:.26em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-bl-b h3{margin:.3rem 0;font:italic 400 2rem/1 var(--font-display)}
.lf-bl-b span{font-size:.74rem;color:var(--vibe-muted-fg)}
.lf-bl-r{display:flex;justify-content:space-between;padding:.5rem 1rem;border-top:1px solid var(--vibe-border);font-size:.78rem}
.lf-bl-r time{font:italic 400 .95rem var(--font-display);color:var(--vibe-action-fg)}
@media(max-width:560px){.lf-bl-s{grid-template-columns:1fr}}
</style>
  <div class="lf-bl-t">Théâtre du Cygne<small>ballet company</small></div>
  <div class="lf-bl-s"><div class="lf-bl-p"></div><div class="lf-bl-b"><small>14 March</small><h3>Giselle</h3><span>Full company, with orchestra</span></div></div>
  <div class="lf-bl-r"><time>25 Apr</time><span>Studio Evening</span><span>Tickets →</span></div>
  <div class="lf-bl-r"><time>06 Jun</time><span>The Nutcracker, in June</span><span>Tickets →</span></div>
</div>`,
};
