/** Makeup (Light) — beauty-magazine cover and lipstick shade finder. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Abril+Fatface&family=Poppins:wght@300;400;500;600",
  fontVars: `--font-display:"Abril Fatface",Didot,serif;--font-body:"Poppins",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:400 14.5px/1.65 var(--font-body)}
.mk-strip{display:flex;justify-content:center;gap:2rem;padding:.45rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;font-weight:500;flex-wrap:wrap}
.mk-mast{text-align:center;padding:1.6rem 1rem .6rem;border-bottom:3px solid var(--vibe-window-fg)}
.mk-mast h1{margin:0;font:400 clamp(3.4rem,13vw,9rem)/.85 var(--font-display);letter-spacing:-.02em;color:var(--vibe-chart-highlight)}
.mk-mast p{margin:.7rem 0 .3rem;font-size:.72rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.mk-cover{display:grid;grid-template-columns:1fr 1.2fr 1fr;border-bottom:1px solid var(--vibe-border)}
.mk-col{padding:1.6rem clamp(1rem,2.4vw,2rem)}
.mk-col h3{margin:0 0 .5rem;font:400 1.5rem/1.1 var(--font-display)}
.mk-col p{margin:0 0 1rem;font-size:.84rem;color:var(--vibe-muted-fg)}
.mk-col small{font-size:.64rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-action-fg);font-weight:600}
.mk-face{position:relative;min-height:26rem;background:var(--vibe-interval-bg);display:flex;align-items:center;justify-content:center;overflow:hidden}
.mk-lip{width:12rem;height:5rem;background:var(--vibe-action-fg);border-radius:50% 50% 50% 50%/30% 30% 70% 70%;position:relative;box-shadow:0 .6rem 2rem -.4rem var(--vibe-action-fg)}
.mk-lip::before{content:"";position:absolute;left:0;right:0;top:48%;height:2px;background:var(--vibe-chart-highlight);opacity:.7}
.mk-face h2{position:absolute;left:1.2rem;bottom:1rem;margin:0;max-width:11ch;font:400 2.4rem/.95 var(--font-display);color:var(--vibe-interval-fg)}
.mk-shades{padding:1.8rem clamp(1rem,3vw,3rem) 2.4rem;background:var(--vibe-surface-bg)}
.mk-shades h2{margin:0 0 1.2rem;font:400 1.8rem var(--font-display)}
.mk-sw{display:grid;grid-template-columns:repeat(6,1fr);gap:.8rem}
.mk-sw div{text-align:center;font-size:.76rem}
.mk-sw i{display:block;aspect-ratio:1/1.5;border-radius:.3rem .3rem 1.2rem 1.2rem;margin-bottom:.4rem;border:1px solid var(--vibe-border)}
.mk-sw div:nth-child(1) i{background:var(--vibe-action-fg)}
.mk-sw div:nth-child(2) i{background:var(--vibe-chart-highlight)}
.mk-sw div:nth-child(3) i{background:var(--vibe-interval-fg)}
.mk-sw div:nth-child(4) i{background:var(--vibe-quote-glow)}
.mk-sw div:nth-child(5) i{background:var(--vibe-interval-bg)}
.mk-sw div:nth-child(6) i{background:var(--vibe-quote-bg)}
.mk-sw b{display:block;font-weight:600}
.mk-sw span{color:var(--vibe-muted-fg)}
.mk-foot{display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;padding:1.2rem clamp(1rem,3vw,3rem);font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
@media(max-width:860px){.mk-cover{grid-template-columns:1fr}.mk-sw{grid-template-columns:repeat(3,1fr)}.mk-face{min-height:18rem;order:-1}}
`,
  body: () => `
<main>
  <div class="mk-strip"><span>Spring beauty issue</span><span>Free shade match</span><span>Swatch club</span></div>
  <header class="mk-mast"><h1>Rouge</h1><p>The counter · beauty · No. 112</p></header>
  <section class="mk-cover">
    <div class="mk-col"><small>Feature</small><h3>Ten lipsticks, one handbag</h3><p>Our editors argue over cream versus satin and settle on the only rule that matters: it should survive lunch.</p><small>Test lab</small><h3>Foundation, 48 hours later</h3><p>We wore every base through a wedding, a flight and one very unfair thunderstorm.</p></div>
    <div class="mk-face"><div class="mk-lip"></div><h2>The red that suits everyone</h2></div>
    <div class="mk-col"><small>How-to</small><h3>The five-minute face</h3><p>Concealer where you need it, blush where you laugh, red where you mean it.</p><small>Backstage</small><h3>Runway kits, unpacked</h3><p>What the artists really keep in their belts: a spoolie, a tissue and a good sharpener.</p></div>
  </section>
  <section class="mk-shades">
    <h2>Find your shade</h2>
    <div class="mk-sw">
      <div><i></i><b>Cherry Rush</b><span>cream · 01</span></div>
      <div><i></i><b>Garnet</b><span>satin · 02</span></div>
      <div><i></i><b>Rosewood</b><span>matte · 03</span></div>
      <div><i></i><b>Apricot Kiss</b><span>gloss · 04</span></div>
      <div><i></i><b>Petal</b><span>tint · 05</span></div>
      <div><i></i><b>Champagne</b><span>sheer · 06</span></div>
    </div>
  </section>
  <footer class="mk-foot"><span>Rouge Counter · est. 1998</span><span>Subscribe · Newsletter · Advertise</span></footer>
</main>`,
  div: () => `
<div class="lf-mk" data-lookfeel-div="light-makeup">
<style>
.lf-mk{font:13px/1.55 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-mk-s{padding:.3rem;text-align:center;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font-size:.6rem;letter-spacing:.2em;text-transform:uppercase}
.lf-mk-m{text-align:center;padding:.5rem;border-bottom:3px solid var(--vibe-window-fg);font:400 3.6rem/.9 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-mk-m small{display:block;margin-top:.3rem;font:400 .55rem var(--font-body);letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lf-mk-r{display:grid;grid-template-columns:repeat(6,1fr);gap:.4rem;padding:.8rem;background:var(--vibe-surface-bg)}
.lf-mk-r i{display:block;aspect-ratio:1/1.4;border-radius:.2rem .2rem .8rem .8rem;border:1px solid var(--vibe-border);background:var(--vibe-action-fg)}
.lf-mk-r i:nth-child(2){background:var(--vibe-chart-highlight)}.lf-mk-r i:nth-child(3){background:var(--vibe-interval-fg)}.lf-mk-r i:nth-child(4){background:var(--vibe-quote-glow)}.lf-mk-r i:nth-child(5){background:var(--vibe-interval-bg)}.lf-mk-r i:nth-child(6){background:var(--vibe-quote-bg)}
.lf-mk h3{margin:0;padding:.6rem .8rem 0;font:400 1.1rem var(--font-display)}
</style>
  <div class="lf-mk-s">Spring beauty issue · free shade match</div>
  <div class="lf-mk-m">Rouge<small>the counter · No. 112</small></div>
  <h3>Find your shade</h3>
  <div class="lf-mk-r"><i></i><i></i><i></i><i></i><i></i><i></i></div>
</div>`,
};
