/** Knit (Light) — neighbourhood yarn shop with kits, patterns and gauge swatches. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Gelasio:ital,wght@0,400;0,600;0,700;1,400&family=Quicksand:wght@400;500;600;700",
  fontVars: `--font-display:"Gelasio",Georgia,serif;--font-body:"Quicksand",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:500 15.5px/1.65 var(--font-body)}
.kn-top{display:flex;justify-content:space-between;align-items:center;padding:1.1rem clamp(1.2rem,4vw,3.5rem);gap:1rem;flex-wrap:wrap}
.kn-top b{font:italic 700 1.8rem var(--font-display);color:var(--vibe-chart-highlight)}
.kn-top b span{display:block;font:600 .62rem var(--font-body);letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-muted-fg);font-style:normal}
.kn-top nav{display:flex;gap:1.4rem;font-weight:600;font-size:.88rem}
.kn-top a{color:var(--vibe-window-fg);text-decoration:none}
.kn-hero{margin:0 clamp(1.2rem,4vw,3.5rem);display:grid;grid-template-columns:1.1fr .9fr;border-radius:1.4rem;overflow:hidden;background:var(--vibe-quote-bg)}
.kn-copy{padding:clamp(1.8rem,5vw,3.6rem)}
.kn-copy small{font-size:.74rem;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:var(--vibe-action-fg)}
.kn-copy h1{margin:.5rem 0 .8rem;font:italic 700 clamp(2.2rem,5vw,3.6rem)/1.08 var(--font-display);color:var(--vibe-quote-text)}
.kn-copy p{margin:0 0 1.3rem;color:var(--vibe-quote-text);max-width:27rem}
.kn-btn{display:inline-block;padding:.7rem 1.5rem;background:var(--vibe-action-fg);color:var(--vibe-surface-bg);border-radius:2rem;text-decoration:none;font-weight:700}
.kn-yarn{position:relative;min-height:20rem;background:repeating-linear-gradient(135deg,var(--vibe-action-fg) 0 10px,var(--vibe-quote-bg) 10px 20px);opacity:.92}
.kn-ball{position:absolute;border-radius:50%;box-shadow:inset -.8rem -.8rem 1.4rem -.6rem var(--vibe-window-shadow)}
.kn-ball.a{width:9rem;height:9rem;left:12%;top:16%;background:repeating-linear-gradient(40deg,var(--vibe-interval-fg) 0 5px,var(--vibe-interval-bg) 5px 10px)}
.kn-ball.b{width:7rem;height:7rem;right:14%;bottom:14%;background:repeating-linear-gradient(-30deg,var(--vibe-chart-highlight) 0 5px,var(--vibe-surface-bg) 5px 10px)}
.kn-shop{padding:2.6rem clamp(1.2rem,4vw,3.5rem)}
.kn-shop h2{margin:0 0 1.2rem;font:italic 700 1.7rem var(--font-display);color:var(--vibe-chart-highlight)}
.kn-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}
.kn-item{background:var(--vibe-card-bg);border:2px solid var(--vibe-border);border-radius:1rem;padding:.9rem}
.kn-sw{aspect-ratio:1;border-radius:.6rem;margin-bottom:.7rem;background:repeating-linear-gradient(90deg,var(--vibe-action-fg) 0 6px,var(--vibe-interval-bg) 6px 12px),var(--vibe-surface-bg);background-blend-mode:normal}
.kn-item:nth-child(2) .kn-sw{background:repeating-linear-gradient(90deg,var(--vibe-interval-fg) 0 6px,var(--vibe-quote-bg) 6px 12px)}
.kn-item:nth-child(3) .kn-sw{background:repeating-linear-gradient(90deg,var(--vibe-quote-glow) 0 6px,var(--vibe-surface-bg) 6px 12px)}
.kn-item:nth-child(4) .kn-sw{background:repeating-linear-gradient(90deg,var(--vibe-chart-highlight) 0 6px,var(--vibe-today-bg) 6px 12px)}
.kn-item b{display:block;font:700 1.05rem var(--font-display)}
.kn-item span{font-size:.82rem;color:var(--vibe-muted-fg)}
.kn-item em{display:block;margin-top:.3rem;font-style:normal;font-weight:700;color:var(--vibe-action-fg)}
.kn-circle{margin:0 clamp(1.2rem,4vw,3.5rem) 2.4rem;padding:1.4rem 1.8rem;border:2px dashed var(--vibe-action-fg);border-radius:1rem;display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;align-items:center}
.kn-circle b{font:italic 700 1.3rem var(--font-display)}
.kn-foot{padding:0 clamp(1.2rem,4vw,3.5rem) 2rem;font-size:.8rem;color:var(--vibe-muted-fg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem}
@media(max-width:820px){.kn-hero{grid-template-columns:1fr}.kn-grid{grid-template-columns:1fr 1fr}}
`,
  body: () => `
<main>
  <header class="kn-top"><b>Purl &amp; Pine<span>a neighbourhood yarn shop</span></b><nav aria-label="Primary"><a href="#">Yarn</a><a href="#">Kits</a><a href="#">Patterns</a><a href="#circle">Knit night</a></nav></header>
  <section class="kn-hero">
    <div class="kn-copy">
      <small>New in: wool from the Shetland coop</small>
      <h1>Cast on something slow.</h1>
      <p>Hand-dyed skeins, simple patterns and a back room with a very big table. Bring the sleeve you've been avoiding; we'll fix it together.</p>
      <a class="kn-btn" href="#shop">Shop this season's wool</a>
    </div>
    <div class="kn-yarn" aria-hidden="true"><div class="kn-ball a"></div><div class="kn-ball b"></div></div>
  </section>
  <section class="kn-shop" id="shop">
    <h2>On the shelf</h2>
    <div class="kn-grid">
      <article class="kn-item"><div class="kn-sw"></div><b>Fisherman's Rib</b><span>Worsted · 100g · 200m</span><em>$18</em></article>
      <article class="kn-item"><div class="kn-sw"></div><b>Moss &amp; Heather</b><span>DK · 50g · 120m</span><em>$14</em></article>
      <article class="kn-item"><div class="kn-sw"></div><b>Oatmeal Cardigan Kit</b><span>Pattern + 8 skeins</span><em>$128</em></article>
      <article class="kn-item"><div class="kn-sw"></div><b>Cable Beanie Kit</b><span>A weekend's knitting</span><em>$36</em></article>
    </div>
  </section>
  <section class="kn-circle" id="circle"><div><b>Knit night, Thursdays 6–9</b><br>Tea, tangles, and someone who can read a chart. Free for customers.</div><span>10 stitches = 4 inches on 4.5 mm</span></section>
  <footer class="kn-foot"><span>Purl &amp; Pine · 12 Mill Lane</span><span>Open Tue – Sat · gift wrapping on request</span></footer>
</main>`,
  div: () => `
<div class="lf-kn" data-lookfeel-div="light-knit">
<style>
.lf-kn{font:500 13.5px/1.55 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.9rem 1rem}
.lf-kn-t{display:flex;justify-content:space-between;align-items:baseline}
.lf-kn-t b{font:italic 700 1.4rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-kn-t span{font-size:.62rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lf-kn-h{display:grid;grid-template-columns:1fr auto;gap:.8rem;align-items:center;margin-top:.7rem;padding:1rem;border-radius:1rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text)}
.lf-kn-h h3{margin:0;font:italic 700 1.4rem/1.1 var(--font-display)}
.lf-kn-h i{display:block;width:4.5rem;height:4.5rem;border-radius:50%;background:repeating-linear-gradient(40deg,var(--vibe-interval-fg) 0 4px,var(--vibe-interval-bg) 4px 8px)}
.lf-kn-g{display:grid;grid-template-columns:repeat(4,1fr);gap:.5rem;margin-top:.7rem}
.lf-kn-g div{padding:.4rem;background:var(--vibe-card-bg);border:2px solid var(--vibe-border);border-radius:.7rem;font-size:.68rem;color:var(--vibe-muted-fg)}
.lf-kn-g i{display:block;aspect-ratio:1;border-radius:.4rem;margin-bottom:.3rem;background:repeating-linear-gradient(90deg,var(--vibe-action-fg) 0 5px,var(--vibe-interval-bg) 5px 10px)}
.lf-kn-g div:nth-child(2) i{background:repeating-linear-gradient(90deg,var(--vibe-interval-fg) 0 5px,var(--vibe-quote-bg) 5px 10px)}
.lf-kn-g div:nth-child(3) i{background:repeating-linear-gradient(90deg,var(--vibe-quote-glow) 0 5px,var(--vibe-surface-bg) 5px 10px)}
.lf-kn-g div:nth-child(4) i{background:repeating-linear-gradient(90deg,var(--vibe-chart-highlight) 0 5px,var(--vibe-today-bg) 5px 10px)}
</style>
  <div class="lf-kn-t"><b>Purl &amp; Pine</b><span>yarn shop</span></div>
  <div class="lf-kn-h"><h3>Cast on something slow.</h3><i></i></div>
  <div class="lf-kn-g"><div><i></i>Fisherman's Rib</div><div><i></i>Moss &amp; Heather</div><div><i></i>Cardigan Kit</div><div><i></i>Beanie Kit</div></div>
</div>`,
};
