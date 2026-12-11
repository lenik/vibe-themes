/** Korea (Dark) — Pojangmacha 7 Tent: orange street-tent supper menu with soju stacking, receipt-strip layout. */
export default {
  fonts: "Black+Han+Sans&family=Noto+Sans+KR:wght@300;400;500;700&family=Nanum+Pen+Script",
  fontVars: `--font-display:"Black Han Sans","Noto Sans KR",sans-serif;--font-body:"Noto Sans KR",system-ui,sans-serif;--font-hand:"Nanum Pen Script",cursive;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.pj{max-width:64rem;margin:0 auto;display:grid;grid-template-columns:1fr 20rem;gap:2rem;padding:2rem 1.2rem 3rem}
.pj-tent{grid-column:1/3;position:relative;padding:2.4rem 1.6rem 1.8rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);border-radius:.4rem;box-shadow:0 0 70px color-mix(in srgb,var(--vibe-action-fg) 45%,transparent);overflow:hidden}
.pj-tent::before{content:"";position:absolute;left:0;right:0;top:0;height:.9rem;background:repeating-linear-gradient(90deg,var(--vibe-window-bg) 0 1rem,transparent 1rem 2rem);opacity:.35}
.pj-tent h1{margin:0;font:400 clamp(2.6rem,9vw,5.6rem)/.95 var(--font-display)}
.pj-tent p{margin:.8rem 0 0;font-weight:500;letter-spacing:.1em}
.pj-menu h2{margin:0 0 1rem;font:400 1.4rem var(--font-display);color:var(--vibe-chart-highlight)}
.pj-item{display:grid;grid-template-columns:1fr auto;gap:.2rem 1rem;padding:.9rem 0;border-bottom:1px dashed var(--vibe-border)}
.pj-item b{font:700 1.1rem var(--font-body)}.pj-item span{font:400 1.2rem var(--font-hand);color:var(--vibe-action-fg)}
.pj-item small{grid-column:1/3;font-size:.82rem;font-weight:300;color:var(--vibe-muted-fg)}
.pj-slip{align-self:start;padding:1.4rem 1.2rem 2rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:400 .82rem/1.9 var(--font-body);position:relative;clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),95% 100%,90% calc(100% - 12px),85% 100%,80% calc(100% - 12px),75% 100%,70% calc(100% - 12px),65% 100%,60% calc(100% - 12px),55% 100%,50% calc(100% - 12px),45% 100%,40% calc(100% - 12px),35% 100%,30% calc(100% - 12px),25% 100%,20% calc(100% - 12px),15% 100%,10% calc(100% - 12px),5% 100%,0 calc(100% - 12px))}
.pj-slip h3{margin:0 0 .6rem;font:400 1.3rem var(--font-display);text-align:center;border-bottom:1px dashed currentColor;padding-bottom:.6rem}
.pj-slip div{display:flex;justify-content:space-between}
.pj-slip em{display:block;margin-top:1rem;text-align:center;font:400 1.5rem var(--font-hand);font-style:normal}
@media(max-width:760px){.pj{grid-template-columns:1fr}.pj-tent{grid-column:auto}}
`,
  body: () => `
<main class="pj">
  <header class="pj-tent"><h1>포장마차 7번</h1><p>종로 3가 · 오후 7시 – 새벽 4시 · 비닐 천막, 플라스틱 의자</p></header>
  <section class="pj-menu"><h2>오늘의 안주</h2>
    <div class="pj-item"><b>어묵탕</b><span>5,000</span><small>Skewered fish cake in a clear anchovy broth, refilled for free.</small></div>
    <div class="pj-item"><b>떡볶이</b><span>4,500</span><small>Chewy rice cakes in sticky gochujang. Add a boiled egg.</small></div>
    <div class="pj-item"><b>닭발</b><span>12,000</span><small>Fiery chicken feet. Order soju before you start, not after.</small></div>
    <div class="pj-item"><b>계란말이</b><span>8,000</span><small>Rolled egg omelette cut in coins, scallions folded in.</small></div>
  </section>
  <aside class="pj-slip"><h3>영수증</h3><div><span>소주 ×3</span><span>12,000</span></div><div><span>어묵탕</span><span>5,000</span></div><div><span>떡볶이</span><span>4,500</span></div><div><span>서비스 어묵</span><span>0</span></div><em>또 오세요!</em></aside>
</main>`,
  div: () => `
<div class="lf-pj" data-lookfeel-div="dark-country-korea">
<style>
.lf-pj{display:grid;grid-template-columns:1fr 8rem;gap:.8rem;padding:1rem;background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-pj-t{padding:1.1rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);border-radius:.3rem;box-shadow:0 0 36px color-mix(in srgb,var(--vibe-action-fg) 45%,transparent)}
.lf-pj-t b{font:400 1.9rem/1 var(--font-display)}
.lf-pj-t small{display:block;margin-top:.4rem;font-size:.7rem;font-weight:500}
.lf-pj-s{padding:.8rem .7rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font-size:.7rem;line-height:1.8}
.lf-pj-s div{display:flex;justify-content:space-between}
</style>
<div class="lf-pj-t"><b>포장마차 7번</b><small>종로 3가 · 19:00 – 04:00</small></div>
<div class="lf-pj-s"><div><span>어묵탕</span><span>5,000</span></div><div><span>떡볶이</span><span>4,500</span></div></div>
</div>`,
};
