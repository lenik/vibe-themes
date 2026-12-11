/** China (Dark) — Mo Ye Studio: xuan-paper and ink atelier, a night workshop. */
export default {
  fonts: "Ma+Shan+Zheng&family=Noto+Serif+SC:wght@400;700&family=Noto+Sans+SC:wght@300;400",
  fontVars: `--font-display:"Ma Shan Zheng","Noto Serif SC",serif;--font-body:"Noto Sans SC",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.my-stage{position:relative;min-height:34rem;display:grid;place-items:center;text-align:center;padding:4rem 1.2rem;background:radial-gradient(ellipse at 50% 35%,var(--vibe-panel-bg),var(--vibe-surface-bg) 70%)}
.my-stage::before,.my-stage::after{content:"";position:absolute;top:0;bottom:0;width:2px;background:linear-gradient(var(--vibe-action-fg),transparent)}
.my-stage::before{left:12%}.my-stage::after{right:12%;transform:scaleY(.6);transform-origin:top}
.my-brand{position:absolute;top:1.6rem;left:50%;transform:translateX(-50%);font-size:.7rem;letter-spacing:.5em;color:var(--vibe-muted-fg)}
.my-char{font:400 clamp(9rem,28vw,18rem)/.9 var(--font-display);color:var(--vibe-chart-highlight);text-shadow:0 0 60px var(--vibe-quote-glow)}
.my-stage h1{margin:0;font:700 1.3rem/1.5 "Noto Serif SC",serif;letter-spacing:.4em;color:var(--vibe-window-fg)}
.my-stage p{margin:.8rem auto 0;max-width:26rem;font-size:.88rem;line-height:2;color:var(--vibe-muted-fg)}
.my-steps{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--vibe-border)}
.my-steps article{padding:2rem 1.4rem;border-right:1px solid var(--vibe-border);background:var(--vibe-panel-bg)}
.my-steps article:last-child{border-right:0}
.my-steps em{font:400 2.6rem/1 var(--font-display);font-style:normal;color:var(--vibe-action-fg)}
.my-steps b{display:block;margin:.6rem 0 .5rem;font:700 1rem "Noto Serif SC",serif;letter-spacing:.2em}
.my-steps p{margin:0;font-size:.82rem;line-height:1.9;color:var(--vibe-muted-fg)}
.my-band{padding:2rem;text-align:center;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:400 1.5rem/1.7 var(--font-display);letter-spacing:.2em}
.my-band span{display:inline-block;margin-left:1rem;padding:.1rem .5rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font-size:1rem}
@media(max-width:760px){.my-steps{grid-template-columns:1fr 1fr}.my-steps article:nth-child(2){border-right:0}}
`,
  body: () => `
<header class="my-stage">
  <div class="my-brand">墨夜 · MO YE STUDIO</div>
  <div><div class="my-char">墨</div><h1>夜 半 研 墨</h1><p>Hand-pressed xuan paper, pine-soot ink sticks and wolf-hair brushes — taught after the shop shutters close.</p></div>
</header>
<section class="my-steps">
  <article><em>壹</em><b>研墨</b><p>Grind the inkstick in slow circles until the stone shines black. Ten minutes; no shortcuts.</p></article>
  <article><em>貳</em><b>铺纸</b><p>Smooth the paper with a felt weight. It drinks the first stroke at once — practice on a scrap.</p></article>
  <article><em>叁</em><b>运笔</b><p>Breathe out as the brush lands. The wrist leads, the arm follows, the lamp stays still.</p></article>
  <article><em>肆</em><b>钤印</b><p>A red seal at the corner closes the page, the way a lantern closes the street.</p></article>
</section>
<div class="my-band">每周四夜 · 灯下临帖<span>印</span></div>`,
  div: () => `
<div class="lf-my" data-lookfeel-div="dark-country-china">
<style>
.lf-my{background:radial-gradient(ellipse at 50% 20%,var(--vibe-panel-bg),var(--vibe-surface-bg) 75%);color:var(--vibe-window-fg);font-family:var(--font-body);text-align:center;padding:1.2rem 1rem 1.3rem}
.lf-my small{font-size:.6rem;letter-spacing:.4em;color:var(--vibe-muted-fg)}
.lf-my b{display:block;font:400 6rem/.95 var(--font-display);color:var(--vibe-chart-highlight);text-shadow:0 0 30px var(--vibe-quote-glow)}
.lf-my p{margin:.2rem 0 0;font-size:.78rem;letter-spacing:.3em;color:var(--vibe-muted-fg)}
.lf-my i{display:inline-block;margin-top:.7rem;padding:.1rem .5rem;font-style:normal;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font-family:var(--font-display)}
</style>
<small>墨夜 · MO YE STUDIO</small><b>墨</b><p>夜半研墨 · 每周四夜</p><i>印</i>
</div>`,
};
