/** Ukraine (Light) — Vyshyvanka Atelier: embroidery studio with cross-stitch pattern grid. */
export default {
  fonts: "Playfair+Display+SC:wght@400;700&family=Nunito:wght@400;600;700",
  fontVars: `--font-display:"Playfair Display SC",Georgia,serif;--font-body:"Nunito",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.vy-band{height:2.4rem;background:
  conic-gradient(from 45deg at 50% 50%,var(--vibe-action-fg) 0 25%,transparent 0 50%,var(--vibe-action-fg) 0 75%,transparent 0) 0 0/1.2rem 1.2rem,
  var(--vibe-panel-bg);border-bottom:2px solid var(--vibe-border)}
.vy-head{display:flex;justify-content:space-between;align-items:center;padding:1.3rem clamp(1rem,5vw,4rem)}
.vy-head b{font:700 1.5rem var(--font-display);letter-spacing:.06em;color:var(--vibe-chart-highlight)}
.vy-head nav{display:flex;gap:1.4rem;font-size:.82rem;font-weight:600}.vy-head a{color:var(--vibe-muted-fg);text-decoration:none}
.vy-hero{display:grid;grid-template-columns:1.1fr 1fr;gap:2rem;align-items:center;max-width:64rem;margin:0 auto;padding:1.5rem 1.2rem 3rem}
.vy-hero h1{margin:0;font:700 clamp(2.2rem,5.5vw,3.8rem)/1.08 var(--font-display);color:var(--vibe-chart-highlight)}
.vy-hero h1 em{display:block;font-style:normal;color:var(--vibe-action-fg)}
.vy-hero p{margin:1.2rem 0 0;max-width:30rem;line-height:1.8;color:var(--vibe-muted-fg)}
.vy-hero a{display:inline-block;margin-top:1.4rem;padding:.75rem 1.4rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font-weight:700;text-decoration:none;letter-spacing:.06em;font-size:.85rem}
.vy-chart{display:grid;grid-template-columns:repeat(11,1fr);gap:2px;padding:10px;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);aspect-ratio:1}
.vy-chart i{display:block;background:var(--vibe-surface-bg);position:relative}
.vy-chart i.a{background:var(--vibe-action-fg)}.vy-chart i.b{background:var(--vibe-interval-fg)}.vy-chart i.c{background:var(--vibe-chart-highlight)}
.vy-chart i.a::after,.vy-chart i.b::after,.vy-chart i.c::after{content:"✕";position:absolute;inset:0;display:grid;place-items:center;font-size:.55rem;color:var(--vibe-window-bg)}
.vy-reg{max-width:64rem;margin:0 auto 3rem;padding:0 1.2rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}
.vy-reg article{padding:1.2rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border-top:4px solid var(--vibe-action-fg)}
.vy-reg b{display:block;font:700 1.1rem var(--font-display);letter-spacing:.04em;margin-bottom:.4rem}
.vy-reg p{margin:0;font-size:.86rem;line-height:1.65}
@media(max-width:760px){.vy-hero,.vy-reg{grid-template-columns:1fr}.vy-head nav{display:none}}
`,
  body: () => `
<div class="vy-band"></div>
<header class="vy-head"><b>Вишиванка · Ательє Оксани</b><nav><a href="#">Візерунки</a><a href="#">Нитки</a><a href="#">Майстер-класи</a></nav></header>
<section class="vy-hero">
  <div><h1>Кожна нитка знає<em>чий це дім</em></h1><p>In the Poltava countryside, a pattern is a letter home. Oksana teaches the stitches her grandmother used: poppies for sleep, viburnum for family, and the wheat-ear that says the harvest was kind.</p><a href="#">Записатися на урок</a></div>
  <div class="vy-chart" aria-hidden="true">${[
    "........c..","...a..c..a.","..aab.c.baa",".aabbcbbbaa","aabbbcbbbaa",".aabbcbbbaa","..aab.c.baa","...a..c..a.","........c..","...........","..a.a.a.a.."
  ].map((r) => [...r].map((ch) => `<i${ch === "." ? "" : ` class="${ch}"`}></i>`).join("")).join("")}</div>
</section>
<section class="vy-reg">
  <article><b>Мак · Poppy</b><p>A circle of dark red petals for restful nights and remembrance.</p></article>
  <article><b>Калина · Viburnum</b><p>Berry clusters on the sleeve: the family tree stitched at the wrist.</p></article>
  <article><b>Колос · Wheat</b><p>Golden rows along the hem for enough bread and a quiet field.</p></article>
</section>`,
  div: () => `
<div class="lf-vy" data-lookfeel-div="country-ukraine">
<style>
.lf-vy{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-vy-b{height:1.4rem;background:conic-gradient(from 45deg at 50% 50%,var(--vibe-action-fg) 0 25%,transparent 0 50%,var(--vibe-action-fg) 0 75%,transparent 0) 0 0/.9rem .9rem,var(--vibe-panel-bg);border-bottom:2px solid var(--vibe-border)}
.lf-vy-c{padding:1.2rem 1.3rem}
.lf-vy-c b{font:700 1.4rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-vy-c p{margin:.5rem 0 0;font-size:.82rem;line-height:1.7;color:var(--vibe-muted-fg)}
.lf-vy-c span{display:inline-block;margin:.7rem .5rem 0 0;padding:.2rem .6rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font-size:.7rem;border-top:3px solid var(--vibe-action-fg)}
</style>
<div class="lf-vy-b"></div>
<div class="lf-vy-c"><b>Вишиванка · Ательє Оксани</b><p>A pattern is a letter home.</p><span>Мак</span><span>Калина</span><span>Колос</span></div>
</div>`,
};
