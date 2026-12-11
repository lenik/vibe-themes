/** Ballet (Dark) — handmade pointe-shoe atelier with fitting sheet. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Playfair+Display:ital,wght@0,400;0,600;1,400&family=Figtree:wght@300;400;500;600",
  fontVars: `--font-display:"Playfair Display",Georgia,serif;--font-body:"Figtree",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:400 15px/1.65 var(--font-body)}
.pt{max-width:68rem;margin:0 auto;padding:0 clamp(1.2rem,4vw,2.5rem) 3rem}
.pt-top{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 0;gap:1rem;flex-wrap:wrap}
.pt-top b{font:italic 400 1.6rem var(--font-display);color:var(--vibe-chart-highlight)}
.pt-top b small{display:block;font:500 .6rem var(--font-body);letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-muted-fg);font-style:normal;margin-top:.2rem}
.pt-top nav{display:flex;gap:1.6rem;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase}
.pt-top a{color:var(--vibe-muted-fg);text-decoration:none}
.pt-hero{display:grid;grid-template-columns:1.1fr .9fr;gap:2.4rem;align-items:center;padding:2rem 0 3rem}
.pt-hero small{font-size:.7rem;letter-spacing:.26em;text-transform:uppercase;color:var(--vibe-action-fg)}
.pt-hero h1{margin:.6rem 0 1rem;font:italic 400 clamp(2.4rem,5.6vw,4.2rem)/1.04 var(--font-display)}
.pt-hero p{margin:0 0 1.5rem;color:var(--vibe-muted-fg);max-width:28rem}
.pt-btn{display:inline-block;padding:.75rem 1.6rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);text-decoration:none;font-weight:600;font-size:.8rem;letter-spacing:.1em;text-transform:uppercase;border-radius:999px}
.pt-shoe{aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 40% 35%,var(--vibe-quote-bg),var(--vibe-surface-bg) 70%);border:1px solid var(--vibe-border);display:flex;align-items:center;justify-content:center;position:relative}
.pt-sole{width:42%;height:70%;background:linear-gradient(180deg,var(--vibe-action-fg),var(--vibe-chart-highlight));border-radius:46% 46% 40% 40%/55% 55% 35% 35%;transform:rotate(18deg);opacity:.92;position:relative}
.pt-sole::after{content:"";position:absolute;left:34%;right:34%;top:6%;height:20%;background:var(--vibe-window-bg);border-radius:40%;opacity:.35}
.pt-rib{position:absolute;width:62%;height:2px;background:var(--vibe-action-fg);bottom:30%;left:8%;transform:rotate(-24deg);opacity:.7}
.pt-fit{display:grid;grid-template-columns:1fr 1fr;gap:1.2rem}
.pt-sheet{padding:1.5rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.pt-sheet h2{margin:0 0 1rem;font:italic 400 1.4rem var(--font-display);color:var(--vibe-chart-highlight)}
.pt-sheet dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:.55rem 1rem}
.pt-sheet dt{font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.pt-sheet dd{margin:0;text-align:right;border-bottom:1px dotted var(--vibe-border);font-weight:500}
.pt-steps{padding:1.5rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border-left:3px solid var(--vibe-quote-glow)}
.pt-steps h2{margin:0 0 .8rem;font:italic 400 1.4rem var(--font-display)}
.pt-steps ol{margin:0;padding-left:1.3rem}
.pt-steps li{margin:.5rem 0}
.pt-foot{margin-top:2rem;padding-top:1.2rem;border-top:1px solid var(--vibe-border);display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;font-size:.76rem;color:var(--vibe-muted-fg)}
@media(max-width:760px){.pt-hero,.pt-fit{grid-template-columns:1fr}}
`,
  body: () => `
<main class="pt">
  <header class="pt-top"><b>Maison Pointe<small>shoe atelier · est. 1948</small></b><nav aria-label="Primary"><a href="#">Atelier</a><a href="#fit">Fitting</a><a href="#">Care</a><a href="#">Order</a></nav></header>
  <section class="pt-hero">
    <div>
      <small>Made by hand · fitted by ear</small>
      <h1>The shoe that learns your foot.</h1>
      <p>Each pair is built on a last of your own measurements — satin, burlap and paste, drawn tight and dried in the cool of the studio. Come for a fitting, leave with two weeks of quiet scratching.</p>
      <a class="pt-btn" href="#fit">Book a fitting</a>
    </div>
    <div class="pt-shoe" aria-hidden="true"><div class="pt-sole"></div><div class="pt-rib"></div></div>
  </section>
  <section class="pt-fit" id="fit">
    <article class="pt-sheet">
      <h2>Fitting sheet</h2>
      <dl><dt>Toe shape</dt><dd>Egyptian</dd><dt>Vamp</dt><dd>Medium</dd><dt>Shank</dt><dd>3/4, flexible</dd><dt>Box</dt><dd>Wide, squared</dd><dt>Heel</dt><dd>Low cut</dd><dt>Ribbon</dt><dd>Satin, hand-sewn</dd></dl>
    </article>
    <article class="pt-steps">
      <h2>From last to stage</h2>
      <ol><li>Measure on both feet, standing and en pointe.</li><li>Cut and stitch the satin; paste the box layers.</li><li>Dry for ten days, then bake gently.</li><li>Break in with a dancer, never a hammer.</li></ol>
    </article>
  </section>
  <footer class="pt-foot"><span>Rue des Archers 7 · fittings by appointment</span><span>Two weeks door to door</span></footer>
</main>`,
  div: () => `
<div class="lf-pt" data-lookfeel-div="dark-ballet">
<style>
.lf-pt{font:13.5px/1.55 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1rem 1.2rem}
.lf-pt-t{display:flex;justify-content:space-between;align-items:baseline}
.lf-pt-t b{font:italic 400 1.35rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-pt-t span{font-size:.62rem;letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lf-pt-g{display:grid;grid-template-columns:1fr 1fr;gap:.7rem;margin-top:.8rem}
.lf-pt-g h3{margin:0;font:italic 400 1.5rem/1.1 var(--font-display)}
.lf-pt-g p{margin:.4rem 0 .6rem;font-size:.78rem;color:var(--vibe-muted-fg)}
.lf-pt-g a{display:inline-block;padding:.35rem .9rem;border-radius:999px;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font-weight:600;font-size:.7rem;text-transform:uppercase;letter-spacing:.08em;text-decoration:none}
.lf-pt-s{padding:.8rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);font-size:.75rem}
.lf-pt-s div{display:flex;justify-content:space-between;border-bottom:1px dotted var(--vibe-border);padding:.15rem 0}
@media(max-width:560px){.lf-pt-g{grid-template-columns:1fr}}
</style>
  <div class="lf-pt-t"><b>Maison Pointe</b><span>shoe atelier</span></div>
  <div class="lf-pt-g"><div><h3>The shoe that learns your foot.</h3><p>Satin, burlap and paste — made on your own last.</p><a href="#">Book a fitting</a></div>
  <div class="lf-pt-s"><div><span>Toe</span><b>Egyptian</b></div><div><span>Shank</span><b>3/4</b></div><div><span>Box</span><b>Wide</b></div></div></div>
</div>`,
};
