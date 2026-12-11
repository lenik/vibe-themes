/** Taiwan (Light) — Alishan Yunwu: high-mountain oolong farm, terraced-slope layout. */
export default {
  fonts: "Noto+Serif+TC:wght@400;600;900&family=Outfit:wght@300;400;500",
  fontVars: `--font-display:"Noto Serif TC","Songti TC",serif;--font-body:"Outfit",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.ay-bar{display:flex;justify-content:space-between;align-items:center;padding:1rem clamp(1rem,4vw,3rem)}
.ay-bar b{font:900 1.3rem var(--font-display);letter-spacing:.15em;color:var(--vibe-chart-highlight)}
.ay-bar span{font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.ay-terrace{position:relative;padding:3rem clamp(1.2rem,5vw,4rem) 0;background:linear-gradient(180deg,var(--vibe-surface-bg),var(--vibe-window-bg))}
.ay-terrace h1{margin:0;max-width:11ch;font:900 clamp(2.6rem,7vw,5rem)/1.05 var(--font-display);color:var(--vibe-chart-highlight)}
.ay-terrace h1 em{font-style:normal;color:var(--vibe-action-fg)}
.ay-terrace p{max-width:30rem;line-height:1.8;margin:1rem 0 2.4rem;color:var(--vibe-muted-fg)}
.ay-steps{display:flex;flex-direction:column}
.ay-step{height:3.6rem;border-radius:100% 100% 0 0/100% 100% 0 0;margin-top:-1.2rem;border-top:2px solid var(--vibe-border)}
.ay-step:nth-child(1){background:var(--vibe-panel-bg);margin-left:20%}
.ay-step:nth-child(2){background:var(--vibe-card-bg);margin-left:10%}
.ay-step:nth-child(3){background:var(--vibe-interval-bg);margin-left:0}
.ay-picks{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:1px solid var(--vibe-border);background:var(--vibe-interval-bg);color:var(--vibe-interval-fg)}
.ay-picks article{padding:2rem 1.8rem;border-right:1px solid var(--vibe-border)}
.ay-picks article:last-child{border:0}
.ay-picks small{font-size:.68rem;letter-spacing:.25em;color:var(--vibe-action-fg)}
.ay-picks b{display:block;margin:.5rem 0;font:600 1.4rem var(--font-display);color:var(--vibe-window-fg)}
.ay-picks p{margin:0;font-size:.86rem;line-height:1.75;color:var(--vibe-muted-fg)}
.ay-picks strong{display:block;margin-top:1rem;font:600 1rem var(--font-display);color:var(--vibe-chart-highlight)}
.ay-end{padding:1.6rem;text-align:center;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:600 1.1rem/1.8 var(--font-display);letter-spacing:.12em}
@media(max-width:720px){.ay-picks{grid-template-columns:1fr}.ay-picks article{border-right:0;border-bottom:1px solid var(--vibe-border)}}
`,
  body: () => `
<header class="ay-bar"><b>阿里山 · 雲霧茶坊</b><span>Alishan Yunwu Tea · 1,400 m</span></header>
<section class="ay-terrace">
  <h1>茶在雲裡<em>慢慢長</em></h1>
  <p>Our rows climb a mountain that is in cloud every afternoon. The leaves grow slowly, thicken their sweetness, and are picked by hand before the mist returns.</p>
  <div class="ay-steps"><div class="ay-step"></div><div class="ay-step"></div><div class="ay-step"></div></div>
</section>
<section class="ay-picks">
  <article><small>春茶 · 4月</small><b>高山烏龍</b><p>Orchid aroma, buttery body. Rolled in cloth balls and rested through the night.</p><strong>NT$ 900 / 150g</strong></article>
  <article><small>冬片 · 11月</small><b>金萱</b><p>A milk-like note that surprises first-time visitors. Pours well cold.</p><strong>NT$ 700 / 150g</strong></article>
  <article><small>手採 · 全年</small><b>紅烏龍</b><p>Sun-withered, lightly oxidised, tasting of dried longan and warm honey.</p><strong>NT$ 800 / 150g</strong></article>
</section>
<div class="ay-end">山中無甲子，一壺過黃昏</div>`,
  div: () => `
<div class="lf-ay" data-lookfeel-div="country-taiwan">
<style>
.lf-ay{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);overflow:hidden}
.lf-ay-t{padding:1.2rem 1.4rem .4rem;background:linear-gradient(180deg,var(--vibe-surface-bg),var(--vibe-window-bg))}
.lf-ay-t b{font:900 1.6rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-ay-t small{display:block;margin-top:.4rem;font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-ay-s div{height:1.8rem;margin-top:-.5rem;border-radius:100% 100% 0 0;border-top:2px solid var(--vibe-border)}
.lf-ay-s div:nth-child(1){background:var(--vibe-panel-bg);margin-left:22%}.lf-ay-s div:nth-child(2){background:var(--vibe-card-bg);margin-left:10%}.lf-ay-s div:nth-child(3){background:var(--vibe-interval-bg)}
</style>
<div class="lf-ay-t"><b>阿里山 · 雲霧茶坊</b><small>Alishan Yunwu · 1,400 m</small></div>
<div class="lf-ay-s"><div></div><div></div><div></div></div>
</div>`,
};
