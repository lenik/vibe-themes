/** Japan (Light) — Ryōan Niwa: karesansui temple-garden visitor guide, raked-gravel layout. */
export default {
  fonts: "Shippori+Mincho:wght@400;600;800&family=Zen+Kaku+Gothic+New:wght@300;400;500",
  fontVars: `--font-display:"Shippori Mincho","Hiragino Mincho ProN",serif;--font-body:"Zen Kaku Gothic New","Hiragino Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.ry-gravel{position:relative;min-height:30rem;padding:3rem clamp(1.2rem,6vw,5rem);display:flex;flex-direction:column;justify-content:space-between;background:repeating-linear-gradient(90deg,var(--vibe-surface-bg) 0 .5rem,var(--vibe-panel-bg) .5rem calc(.5rem + 1px)),var(--vibe-surface-bg)}
.ry-nav{display:flex;justify-content:space-between;font-size:.74rem;letter-spacing:.3em;color:var(--vibe-muted-fg)}
.ry-nav b{font:600 1rem var(--font-display);letter-spacing:.3em;color:var(--vibe-chart-highlight)}
.ry-title{writing-mode:vertical-rl;position:absolute;right:clamp(1.2rem,8vw,7rem);top:3.5rem;font:800 clamp(2.6rem,7vw,5.2rem)/1.2 var(--font-display);letter-spacing:.15em;color:var(--vibe-chart-highlight)}
.ry-title i{font-style:normal;color:var(--vibe-action-fg)}
.ry-stones{position:relative;height:9rem;margin-top:4rem}
.ry-stones span{position:absolute;border-radius:50% 45% 50% 55%;background:var(--vibe-muted-fg);opacity:.75;box-shadow:0 0 0 .6rem var(--vibe-surface-bg),0 0 0 calc(.6rem + 1px) var(--vibe-border),0 0 0 1.4rem var(--vibe-surface-bg),0 0 0 calc(1.4rem + 1px) var(--vibe-border)}
.ry-stones span:nth-child(1){left:6%;bottom:2rem;width:5rem;height:3.4rem}
.ry-stones span:nth-child(2){left:22%;bottom:1rem;width:2.6rem;height:2rem}
.ry-stones span:nth-child(3){left:34%;bottom:3rem;width:3.4rem;height:2.4rem}
.ry-hours{max-width:34rem;font-size:.85rem;line-height:2;color:var(--vibe-muted-fg)}
.ry-guide{max-width:56rem;margin:0 auto;padding:3.5rem 1.2rem;display:grid;grid-template-columns:repeat(3,1fr);gap:2.2rem}
.ry-guide article{padding-top:1rem;border-top:2px solid var(--vibe-action-fg)}
.ry-guide small{font-size:.68rem;letter-spacing:.25em;color:var(--vibe-action-fg)}
.ry-guide h2{margin:.5rem 0;font:600 1.4rem/1.3 var(--font-display);color:var(--vibe-window-fg)}
.ry-guide p{margin:0;font-size:.88rem;line-height:1.9;color:var(--vibe-muted-fg)}
.ry-haiku{padding:2rem;text-align:center;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:400 1.25rem/2.1 var(--font-display);letter-spacing:.12em}
@media(max-width:720px){.ry-guide{grid-template-columns:1fr}.ry-title{writing-mode:horizontal-tb;position:static;margin:2rem 0}}
`,
  body: () => `
<section class="ry-gravel">
  <nav class="ry-nav"><b>龍安庭</b><span>京都 · 臨済宗</span></nav>
  <h1 class="ry-title">石<i>と</i>砂<br>の庭</h1>
  <div class="ry-stones"><span></span><span></span><span></span></div>
  <p class="ry-hours">開門 8:00 — 17:00 · 方丈の縁側に座り、十五の石を一度に見ることはできません。It is said that one stone is always hidden.</p>
</section>
<section class="ry-guide">
  <article><small>01 · 縁側</small><h2>Sit before you read</h2><p>Remove your shoes, face the garden, and wait ten minutes. The signboard can be read afterwards.</p></article>
  <article><small>02 · 砂紋</small><h2>The monks rake at dawn</h2><p>Parallel lines in white gravel stand for water. The rake is lifted in a single motion so no line crosses.</p></article>
  <article><small>03 · 苔</small><h2>Moss, after rain</h2><p>The stones' bases soften and green. Come on a grey day for quiet and for the smell of wet earth.</p></article>
</section>
<div class="ry-haiku">石静かに<br>砂の海へと<br>雲ひとつ</div>`,
  div: () => `
<div class="lf-ry" data-lookfeel-div="country-japan">
<style>
.lf-ry{position:relative;min-height:11rem;padding:1.2rem 1.4rem;background:repeating-linear-gradient(90deg,var(--vibe-surface-bg) 0 .4rem,var(--vibe-panel-bg) .4rem calc(.4rem + 1px)),var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-ry b{position:absolute;right:1.6rem;top:1rem;writing-mode:vertical-rl;font:800 2.2rem/1.2 var(--font-display);letter-spacing:.15em;color:var(--vibe-chart-highlight)}
.lf-ry small{font-size:.65rem;letter-spacing:.25em;color:var(--vibe-action-fg)}
.lf-ry p{max-width:14rem;margin:.6rem 0 0;font-size:.78rem;line-height:1.9;color:var(--vibe-muted-fg)}
.lf-ry i{position:absolute;left:1.4rem;bottom:1rem;width:3rem;height:2rem;border-radius:50% 45% 50% 55%;background:var(--vibe-muted-fg);opacity:.75;box-shadow:0 0 0 .4rem var(--vibe-surface-bg),0 0 0 calc(.4rem + 1px) var(--vibe-border)}
</style>
<small>龍安庭 · 京都</small><b>石と砂の庭</b><p>Fifteen stones; from any seat, one stays hidden.</p><i></i>
</div>`,
};
