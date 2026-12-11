/** Taiwan (Dark) — Shilin Night Market: numbered stall tickets in a dense neon grid. */
export default {
  fonts: "Noto+Sans+TC:wght@400;700;900&family=Chakra+Petch:wght@400;600",
  fontVars: `--font-display:"Noto Sans TC","PingFang TC",sans-serif;--font-body:"Chakra Petch",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.sl-neon{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:1.1rem clamp(1rem,4vw,3rem);border-bottom:2px solid var(--vibe-action-fg);box-shadow:0 8px 40px -12px var(--vibe-action-fg)}
.sl-neon b{font:900 clamp(1.4rem,4vw,2.2rem) var(--font-display);color:var(--vibe-action-fg);text-shadow:0 0 14px var(--vibe-action-fg)}
.sl-neon span{font-size:.75rem;letter-spacing:.2em;color:var(--vibe-chart-highlight);text-transform:uppercase}
.sl-wrap{max-width:66rem;margin:0 auto;padding:2rem 1.2rem}
.sl-wrap h1{margin:0 0 .4rem;font:900 clamp(2rem,6vw,3.6rem)/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.sl-wrap>p{max-width:34rem;margin:0 0 2rem;line-height:1.7;color:var(--vibe-muted-fg)}
.sl-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:.8rem}
.sl-stall{position:relative;padding:1rem 1rem 1.2rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);clip-path:polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)}
.sl-stall:nth-child(3n+1){background:var(--vibe-panel-bg)}
.sl-stall i{font:600 .7rem var(--font-body);font-style:normal;letter-spacing:.2em;color:var(--vibe-action-fg)}
.sl-stall b{display:block;margin:.5rem 0 .3rem;font:900 1.35rem/1.15 var(--font-display);color:var(--vibe-window-fg)}
.sl-stall span{font-size:.8rem;line-height:1.55;color:var(--vibe-muted-fg)}
.sl-stall strong{position:absolute;right:.8rem;top:.8rem;font:600 1rem var(--font-body);color:var(--vibe-chart-highlight)}
.sl-stall.wide{grid-column:span 2;background:var(--vibe-quote-bg);color:var(--vibe-quote-text)}
.sl-stall.wide span{color:var(--vibe-quote-text)}.sl-stall.wide b{color:var(--vibe-quote-text)}
.sl-queue{margin-top:1.6rem;display:flex;flex-wrap:wrap;gap:.6rem 1.4rem;padding:1rem 1.2rem;border:1px dashed var(--vibe-action-fg);font-size:.82rem;color:var(--vibe-muted-fg)}
.sl-queue b{color:var(--vibe-chart-highlight)}
@media(max-width:820px){.sl-grid{grid-template-columns:1fr 1fr}}@media(max-width:480px){.sl-grid{grid-template-columns:1fr}.sl-stall.wide{grid-column:auto}}
`,
  body: () => `
<header class="sl-neon"><b>士林夜市</b><span>Shilin Night Market · 17:00 – 01:00</span></header>
<main class="sl-wrap">
  <h1>排隊的人，比燈還多</h1>
  <p>Seventeen alleys of steam and sizzle. We queue for a number, not a table. Cash ready, napkin ready, and a second stomach prepared for dessert.</p>
  <div class="sl-grid">
    <article class="sl-stall"><i>NO. 07</i><strong>$85</strong><b>大餅包小餅</b><span>Flatbread wrapped around a smaller one, then filled with scallion egg.</span></article>
    <article class="sl-stall"><i>NO. 12</i><strong>$75</strong><b>蚵仔煎</b><span>Oyster omelette with sweet-red sauce, seared on a flat iron.</span></article>
    <article class="sl-stall wide"><i>NO. 21 · 招牌</i><strong>$90</strong><b>豪大雞排</b><span>A fried chicken cutlet bigger than your face, dusted with plum powder.</span></article>
    <article class="sl-stall"><i>NO. 33</i><strong>$55</strong><b>珍珠奶茶</b><span>Tapioca pearls simmered brown-sugar sweet, tea poured over ice.</span></article>
    <article class="sl-stall"><i>NO. 41</i><strong>$60</strong><b>地瓜球</b><span>Sweet-potato balls that puff when fried. Shared by exactly one person.</span></article>
    <article class="sl-stall"><i>NO. 48</i><strong>$120</strong><b>臭豆腐</b><span>Fermented tofu with pickled cabbage — smell first, taste second.</span></article>
  </div>
  <div class="sl-queue"><span><b>等候時間</b> 約 25 分鐘</span><span><b>下一號</b> 兩百零三</span><span><b>建議</b> 下雨天更好吃</span></div>
</main>`,
  div: () => `
<div class="lf-sl" data-lookfeel-div="dark-country-taiwan">
<style>
.lf-sl{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-sl-n{padding:.8rem 1rem;border-bottom:2px solid var(--vibe-action-fg);box-shadow:0 6px 24px -10px var(--vibe-action-fg);font:900 1.4rem var(--font-display);color:var(--vibe-action-fg);text-shadow:0 0 10px var(--vibe-action-fg)}
.lf-sl-g{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;padding:.8rem 1rem 1rem}
.lf-sl-g div{padding:.7rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);clip-path:polygon(0 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%)}
.lf-sl-g i{font-style:normal;font-size:.6rem;letter-spacing:.18em;color:var(--vibe-action-fg)}
.lf-sl-g b{display:block;font:900 1rem var(--font-display)}
@media(max-width:520px){.lf-sl-g{grid-template-columns:1fr}}
</style>
<div class="lf-sl-n">士林夜市</div>
<div class="lf-sl-g"><div><i>NO. 12</i><b>蚵仔煎</b></div><div><i>NO. 21</i><b>豪大雞排</b></div><div><i>NO. 33</i><b>珍珠奶茶</b></div></div>
</div>`,
};
