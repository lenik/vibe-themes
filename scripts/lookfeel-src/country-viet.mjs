/** Vietnam (Light) — Phố Cà Phê: Hanoi coffee alley, egg-coffee ritual in tall stacked panels. */
export default {
  fonts: "Be+Vietnam+Pro:wght@300;400;600;800&family=Bellefair",
  fontVars: `--font-display:"Bellefair","Be Vietnam Pro",serif;--font-body:"Be Vietnam Pro",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.pc-top{display:flex;justify-content:space-between;align-items:center;padding:1.1rem clamp(1rem,5vw,4rem);border-bottom:1px solid var(--vibe-border)}
.pc-top b{font:400 1.7rem var(--font-display);color:var(--vibe-chart-highlight)}
.pc-top b i{font-style:normal;color:var(--vibe-action-fg)}
.pc-top span{font-size:.72rem;letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.pc-stack{display:grid;grid-template-columns:repeat(4,1fr);min-height:32rem}
.pc-panel{position:relative;padding:2rem 1.5rem;display:flex;flex-direction:column;justify-content:flex-end;border-right:1px solid var(--vibe-border);overflow:hidden}
.pc-panel:last-child{border-right:0}
.pc-panel::before{content:attr(data-n);position:absolute;top:.4rem;right:.8rem;font:400 8rem/1 var(--font-display);opacity:.1;color:var(--vibe-chart-highlight)}
.pc-panel:nth-child(1){background:var(--vibe-surface-bg)}
.pc-panel:nth-child(2){background:var(--vibe-interval-bg);color:var(--vibe-interval-fg)}
.pc-panel:nth-child(3){background:var(--vibe-card-bg)}
.pc-panel:nth-child(4){background:var(--vibe-quote-bg);color:var(--vibe-quote-text)}
.pc-panel h2{margin:0 0 .6rem;font:400 1.9rem/1.05 var(--font-display);color:var(--vibe-chart-highlight)}
.pc-panel:nth-child(2) h2,.pc-panel:nth-child(4) h2{color:inherit}
.pc-panel p{margin:0;font-size:.88rem;line-height:1.7;color:var(--vibe-muted-fg)}
.pc-panel:nth-child(2) p,.pc-panel:nth-child(4) p{color:inherit}
.pc-panel small{margin-bottom:auto;font-size:.68rem;letter-spacing:.25em;text-transform:uppercase;color:var(--vibe-action-fg)}
.pc-story{display:grid;grid-template-columns:1fr 1.6fr;gap:2rem;max-width:60rem;margin:3rem auto;padding:0 1.2rem}
.pc-story h3{margin:0;font:400 2.2rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.pc-story p{margin:0;line-height:1.85;color:var(--vibe-muted-fg)}
@media(max-width:820px){.pc-stack{grid-template-columns:1fr 1fr}.pc-panel{min-height:16rem}.pc-story{grid-template-columns:1fr}}
`,
  body: () => `
<header class="pc-top"><b>Phố <i>Cà Phê</i></b><span>Nguyễn Hữu Huân · Hà Nội · mở 6:30</span></header>
<section class="pc-stack">
  <article class="pc-panel" data-n="1"><small>Bước một</small><h2>Đánh trứng</h2><p>Egg yolks whipped with condensed milk until the colour of custard clouds.</p></article>
  <article class="pc-panel" data-n="2"><small>Bước hai</small><h2>Phin chậm</h2><p>Robusta drips through a steel filter, one drop at a time, one cigarette's length.</p></article>
  <article class="pc-panel" data-n="3"><small>Bước ba</small><h2>Rót lên</h2><p>Cream poured over the dark brew, cup set in a bowl of hot water to keep it warm.</p></article>
  <article class="pc-panel" data-n="4"><small>Bước bốn</small><h2>Ngồi xuống</h2><p>A low plastic stool on the pavement. Scooters pass; no one is in a hurry here.</p></article>
</section>
<section class="pc-story"><h3>Chuyện của ông Giảng, 1946</h3><p>When fresh milk ran out, a hotel barman whisked egg into coffee instead. The recipe stayed in a tiny shop up a narrow stair. We still climb it each morning, and the first cup goes to whoever asks about the story.</p></section>`,
  div: () => `
<div class="lf-pc" data-lookfeel-div="country-viet">
<style>
.lf-pc{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-pc-t{padding:.8rem 1rem;border-bottom:1px solid var(--vibe-border);font:400 1.4rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-pc-t i{font-style:normal;color:var(--vibe-action-fg)}
.lf-pc-s{display:grid;grid-template-columns:repeat(4,1fr);min-height:7rem}
.lf-pc-s div{padding:.8rem;display:flex;align-items:flex-end;border-right:1px solid var(--vibe-border);font:400 1rem/1.1 var(--font-display)}
.lf-pc-s div:nth-child(1){background:var(--vibe-surface-bg)}.lf-pc-s div:nth-child(2){background:var(--vibe-interval-bg);color:var(--vibe-interval-fg)}.lf-pc-s div:nth-child(3){background:var(--vibe-card-bg)}.lf-pc-s div:nth-child(4){background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border:0}
</style>
<div class="lf-pc-t">Phố <i>Cà Phê</i></div>
<div class="lf-pc-s"><div>Đánh trứng</div><div>Phin chậm</div><div>Rót lên</div><div>Ngồi xuống</div></div>
</div>`,
};
