/** Arab (Light) — Dar al-Attar: Marrakech-style attar & oud perfumer's souk with geometric tile frieze. */
export default {
  fonts: "Amiri:ital,wght@0,400;0,700;1,400&family=Tajawal:wght@300;400;500;700",
  fontVars: `--font-display:"Amiri",Georgia,serif;--font-body:"Tajawal",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.da-frieze{height:2.8rem;background:
  conic-gradient(from 45deg at 50% 50%,var(--vibe-action-fg) 0 25%,var(--vibe-interval-fg) 0 50%,var(--vibe-action-fg) 0 75%,var(--vibe-interval-fg) 0) 0 0/1.4rem 1.4rem;border-bottom:4px solid var(--vibe-chart-highlight)}
.da-top{display:flex;justify-content:space-between;align-items:center;padding:1.2rem clamp(1rem,5vw,4rem)}
.da-top b{font:700 1.8rem var(--font-display);color:var(--vibe-chart-highlight)}
.da-top b span{display:block;font:300 .65rem var(--font-body);letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg)}
.da-top nav{display:flex;gap:1.4rem;font-size:.85rem}.da-top a{color:var(--vibe-muted-fg);text-decoration:none}
.da-arch{max-width:58rem;margin:1rem auto 0;padding:0 1.2rem}
.da-gate{position:relative;padding:4rem 2rem 2.4rem;text-align:center;background:var(--vibe-card-bg);border:2px solid var(--vibe-chart-highlight);border-radius:20rem 20rem 0 0/12rem 12rem 0 0;outline:2px solid var(--vibe-border);outline-offset:-12px}
.da-gate h1{margin:0;font:700 clamp(2.4rem,7vw,4.4rem)/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.da-gate h1 em{display:block;margin-top:.4rem;font:italic 400 1.4rem var(--font-display);color:var(--vibe-action-fg)}
.da-gate p{max-width:30rem;margin:1rem auto 0;line-height:1.85;color:var(--vibe-muted-fg)}
.da-shelf{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border:2px solid var(--vibe-chart-highlight);border-top:0}
.da-shelf article{padding:1.4rem 1rem;text-align:center;border-right:1px solid var(--vibe-border);background:var(--vibe-panel-bg)}
.da-shelf article:last-child{border-right:0}
.da-shelf i{display:block;margin:0 auto .8rem;width:2rem;height:3.2rem;border-radius:.6rem .6rem 1rem 1rem;background:var(--vibe-action-fg);position:relative}
.da-shelf i::before{content:"";position:absolute;left:50%;bottom:100%;width:.8rem;height:.9rem;margin-left:-.4rem;border-radius:.3rem .3rem 0 0;background:var(--vibe-chart-highlight)}
.da-shelf article:nth-child(2) i{background:var(--vibe-interval-fg)}.da-shelf article:nth-child(3) i{background:var(--vibe-weekday-header)}.da-shelf article:nth-child(4) i{background:var(--vibe-quote-glow)}
.da-shelf b{display:block;font:700 1.25rem var(--font-display)}
.da-shelf span{font-size:.78rem;color:var(--vibe-muted-fg);line-height:1.6;display:block;margin-top:.2rem}
.da-tea{max-width:58rem;margin:2.5rem auto 3rem;padding:1.4rem 1.6rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);display:flex;gap:1.4rem;align-items:center;font:italic 400 1.2rem/1.7 var(--font-display)}
.da-tea b{font:700 2.6rem var(--font-display);color:var(--vibe-chart-highlight)}
@media(max-width:700px){.da-shelf{grid-template-columns:1fr 1fr}.da-gate{border-radius:8rem 8rem 0 0/5rem 5rem 0 0}.da-top nav{display:none}}
`,
  body: () => `
<div class="da-frieze"></div>
<header class="da-top"><b>دار العطار<span>Dar al-Attar · Souk Semmarine</span></b><nav><a href="#">العطور</a><a href="#">العود</a><a href="#">الزيوت</a></nav></header>
<div class="da-arch">
  <section class="da-gate"><h1>بيت العطّار<em>The perfumer's house</em></h1><p>Behind a carved cedar door, four generations have blended rose water, amber, and oud for brides, travellers, and neighbours. Sit, sip mint tea, and tell us what your grandmother wore.</p></section>
  <section class="da-shelf">
    <article><i></i><b>ورد</b><span>Damask rose, distilled in Kelaat M'Gouna each May</span></article>
    <article><i></i><b>عود</b><span>Aged oud smoke, burned slowly on charcoal</span></article>
    <article><i></i><b>عنبر</b><span>Amber resin warmed on the palm before blending</span></article>
    <article><i></i><b>مسك</b><span>White musk for the pulse points, never the collar</span></article>
  </section>
</div>
<div class="da-tea"><b>شاي</b><span>Mint tea poured from a height, three glasses: the first gentle as life, the second strong as love, the third bitter as death.</span></div>`,
  div: () => `
<div class="lf-da" data-lookfeel-div="country-arab">
<style>
.lf-da{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-da-f{height:1.6rem;background:conic-gradient(from 45deg at 50% 50%,var(--vibe-action-fg) 0 25%,var(--vibe-interval-fg) 0 50%,var(--vibe-action-fg) 0 75%,var(--vibe-interval-fg) 0) 0 0/.9rem .9rem;border-bottom:3px solid var(--vibe-chart-highlight)}
.lf-da-g{margin:1rem 1.4rem 0;padding:2rem 1rem 1rem;text-align:center;background:var(--vibe-card-bg);border:2px solid var(--vibe-chart-highlight);border-bottom:0;border-radius:10rem 10rem 0 0/5rem 5rem 0 0}
.lf-da-g b{font:700 1.8rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-da-g p{margin:.4rem 0 0;font-size:.78rem;color:var(--vibe-muted-fg)}
</style>
<div class="lf-da-f"></div><div class="lf-da-g"><b>دار العطار</b><p>Dar al-Attar · Souk Semmarine</p></div>
</div>`,
};
