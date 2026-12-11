/** Korea (Light) — Hanji Maru: Bukchon hanok guesthouse & hanji paper studio, lattice-door layout. */
export default {
  fonts: "Nanum+Myeongjo:wght@400;700;800&family=Gothic+A1:wght@300;400;600",
  fontVars: `--font-display:"Nanum Myeongjo","Batang",serif;--font-body:"Gothic A1",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-weight:300}
.hm-eave{height:2.2rem;background:linear-gradient(180deg,var(--vibe-chart-highlight),var(--vibe-muted-fg));border-radius:0 0 50% 50%/0 0 100% 100%;margin:0 8%}
.hm-door{margin:0 8%;padding:2.5rem clamp(1rem,4vw,3rem);background:
  linear-gradient(90deg,transparent calc(100% - 1px),var(--vibe-border) 0) 0 0/3.2rem 3.2rem,
  linear-gradient(180deg,transparent calc(100% - 1px),var(--vibe-border) 0) 0 0/3.2rem 3.2rem,var(--vibe-card-bg);
  border:6px solid var(--vibe-chart-highlight);border-top:0}
.hm-in{max-width:40rem;margin:0 auto;padding:2rem;background:var(--vibe-surface-bg);text-align:center;border:1px solid var(--vibe-border)}
.hm-in small{font-size:.68rem;letter-spacing:.35em;color:var(--vibe-action-fg)}
.hm-in h1{margin:.6rem 0;font:800 clamp(2.4rem,7vw,4rem)/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.hm-in h1 span{display:block;font:400 .95rem var(--font-body);letter-spacing:.3em;margin-top:.5rem;color:var(--vibe-muted-fg)}
.hm-in p{margin:0 auto;max-width:28rem;line-height:1.95;color:var(--vibe-muted-fg)}
.hm-rooms{max-width:60rem;margin:3rem auto;padding:0 1.2rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1.6rem}
.hm-room{padding:1.6rem 1.4rem;border-top:3px solid var(--vibe-action-fg);background:var(--vibe-panel-bg)}
.hm-room small{font-size:.65rem;letter-spacing:.25em;color:var(--vibe-action-fg)}
.hm-room b{display:block;margin:.5rem 0;font:700 1.35rem var(--font-display);color:var(--vibe-window-fg)}
.hm-room p{margin:0;font-size:.88rem;line-height:1.8;color:var(--vibe-muted-fg)}
.hm-maru{max-width:60rem;margin:0 auto 3rem;padding:1.6rem 2rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);display:flex;gap:2rem;align-items:center;font:400 1.15rem/1.9 var(--font-display)}
.hm-maru b{flex:0 0 auto;font:800 3rem var(--font-display);color:var(--vibe-chart-highlight)}
@media(max-width:720px){.hm-rooms{grid-template-columns:1fr}.hm-maru{flex-direction:column;text-align:center}.hm-eave,.hm-door{margin:0}}
`,
  body: () => `
<div class="hm-eave"></div>
<header class="hm-door"><div class="hm-in"><small>북촌 · 서울 · 한옥 스테이</small><h1>한지 마루<span>HANJI MARU</span></h1><p>Mulberry-paper doors turn the morning into soft milk. Sleep on a heated floor, wake to rice porridge on a low table, and press your own sheet of hanji in the afternoon.</p></div></header>
<section class="hm-rooms">
  <article class="hm-room"><small>온돌 · ONDOL</small><b>바닥의 온기</b><p>A stone floor warmed from below. Winter nights here are slow, deep and unexpectedly quiet.</p></article>
  <article class="hm-room"><small>한지 · HANJI</small><b>종이 뜨기</b><p>Dip the bamboo screen, rock it twice, lift. Each sheet dries on a warm stone wall.</p></article>
  <article class="hm-room"><small>차 · TEA</small><b>대청마루 오후</b><p>Omija tea on the wooden porch, tiles above, a persimmon tree beyond the wall.</p></article>
</section>
<div class="hm-maru"><b>마루</b><span>A porch is a room with no walls — where the house lets the garden in.</span></div>`,
  div: () => `
<div class="lf-hm" data-lookfeel-div="country-korea">
<style>
.lf-hm{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-weight:300}
.lf-hm-e{height:1.3rem;margin:0 8%;background:linear-gradient(180deg,var(--vibe-chart-highlight),var(--vibe-muted-fg));border-radius:0 0 50% 50%/0 0 100% 100%}
.lf-hm-d{margin:0 8%;padding:1.1rem 1rem;background:linear-gradient(90deg,transparent calc(100% - 1px),var(--vibe-border) 0) 0 0/2rem 2rem,linear-gradient(180deg,transparent calc(100% - 1px),var(--vibe-border) 0) 0 0/2rem 2rem,var(--vibe-card-bg);border:4px solid var(--vibe-chart-highlight);border-top:0}
.lf-hm-d div{padding:.9rem;background:var(--vibe-surface-bg);text-align:center;border:1px solid var(--vibe-border)}
.lf-hm-d b{font:800 1.6rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-hm-d small{display:block;margin-top:.3rem;font-size:.6rem;letter-spacing:.2em;color:var(--vibe-muted-fg)}
</style>
<div class="lf-hm-e"></div><div class="lf-hm-d"><div><b>한지 마루</b><small>북촌 한옥 스테이</small></div></div>
</div>`,
};
