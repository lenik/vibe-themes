/** Vietnam (Dark) — Đèn Hội An: lantern workshop on the Thu Bồn river at night. */
export default {
  fonts: "Josefin+Sans:ital,wght@0,300;0,400;0,600;1,300&family=Cormorant+Infant:ital,wght@0,500;1,500",
  fontVars: `--font-display:"Cormorant Infant",Georgia,serif;--font-body:"Josefin Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.dh-sky{position:relative;height:24rem;overflow:hidden;background:linear-gradient(180deg,var(--vibe-surface-bg),var(--vibe-panel-bg))}
.dh-wire{position:absolute;left:-5%;right:-5%;height:1px;background:var(--vibe-border);border-radius:50%}
.dh-wire.a{top:2.6rem;transform:rotate(1.2deg)}.dh-wire.b{top:5.2rem;transform:rotate(-1deg)}
.dh-lamp{position:absolute;width:3.4rem;height:4.2rem;border-radius:48% 48% 40% 40%/60% 60% 40% 40%;background:radial-gradient(circle at 50% 40%,var(--vibe-chart-highlight),var(--vibe-action-fg) 70%);box-shadow:0 0 34px 8px color-mix(in srgb,var(--vibe-action-fg) 55%,transparent);animation:dh 5s ease-in-out infinite alternate}
.dh-lamp::before{content:"";position:absolute;left:50%;bottom:-1.3rem;width:1px;height:1.3rem;background:var(--vibe-chart-highlight)}
.dh-lamp::after{content:"";position:absolute;left:18%;right:18%;top:-.3rem;height:.5rem;border-radius:.2rem;background:var(--vibe-border)}
@keyframes dh{from{transform:translateY(-3px)}to{transform:translateY(4px)}}
.dh-lamp:nth-of-type(1){left:8%;top:2.4rem}.dh-lamp:nth-of-type(2){left:23%;top:3.4rem;transform:scale(.8);animation-delay:-2s;background:radial-gradient(circle at 50% 40%,var(--vibe-chart-highlight),var(--vibe-interval-fg) 70%)}
.dh-lamp:nth-of-type(3){left:40%;top:2.2rem;animation-delay:-1s}.dh-lamp:nth-of-type(4){left:57%;top:4rem;transform:scale(1.15);animation-delay:-3s}
.dh-lamp:nth-of-type(5){left:74%;top:2.6rem;transform:scale(.9);animation-delay:-4s;background:radial-gradient(circle at 50% 40%,var(--vibe-chart-highlight),var(--vibe-quote-glow) 70%)}
.dh-lamp:nth-of-type(6){left:88%;top:3.8rem;transform:scale(.7);animation-delay:-2.5s}
.dh-river{position:absolute;left:0;right:0;bottom:0;height:7rem;background:linear-gradient(180deg,transparent,var(--vibe-panel-bg));border-top:1px solid var(--vibe-border)}
.dh-title{position:absolute;left:clamp(1rem,5vw,4rem);bottom:1.6rem}
.dh-title h1{margin:0;font:500 clamp(2.4rem,6vw,4rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.dh-title small{font-size:.7rem;letter-spacing:.35em;text-transform:uppercase;color:var(--vibe-action-fg)}
.dh-body{max-width:56rem;margin:0 auto;padding:3rem 1.2rem}
.dh-lead{font:italic 500 1.5rem/1.5 var(--font-display);color:var(--vibe-muted-fg);max-width:36rem;margin:0 0 2.4rem}
.dh-list{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem}
.dh-list article{padding-top:1rem;border-top:1px solid var(--vibe-action-fg)}
.dh-list b{display:block;font:500 1.4rem var(--font-display);color:var(--vibe-window-fg)}
.dh-list p{margin:.5rem 0 0;font-size:.85rem;line-height:1.8;color:var(--vibe-muted-fg);font-weight:300}
.dh-tag{margin-top:3rem;padding:1.2rem 1.5rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;align-items:center}
.dh-tag a{padding:.55rem 1.1rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font-weight:600;font-size:.78rem;text-decoration:none;letter-spacing:.12em;text-transform:uppercase}
@media(max-width:700px){.dh-list{grid-template-columns:1fr}}
`,
  body: () => `
<header class="dh-sky">
  <div class="dh-wire a"></div><div class="dh-wire b"></div>
  <i class="dh-lamp"></i><i class="dh-lamp"></i><i class="dh-lamp"></i><i class="dh-lamp"></i><i class="dh-lamp"></i><i class="dh-lamp"></i>
  <div class="dh-river"></div>
  <div class="dh-title"><small>Phố cổ Hội An · Quảng Nam</small><h1>Đèn Hội An</h1></div>
</header>
<main class="dh-body">
  <p class="dh-lead">Fourteenth of the lunar month, when the electric lights go out and the whole old town is lit by paper and bamboo.</p>
  <div class="dh-list">
    <article><b>Khung tre</b><p>Split bamboo bent over a flame, tied at each rib with silk thread by Bà Tư's quick fingers.</p></article>
    <article><b>Lụa dán</b><p>Silk stretched taut, brushed with rice paste, then dried in the doorway between customers.</p></article>
    <article><b>Thả đèn</b><p>A tiny candle in a paper flower goes down the Thu Bồn — a wish for each person on the bank.</p></article>
  </div>
  <div class="dh-tag"><span>Workshop · 19:00 · 12 seats · bring a friend's name</span><a href="#">Book a lantern</a></div>
</main>`,
  div: () => `
<div class="lf-dh" data-lookfeel-div="dark-country-viet">
<style>
.lf-dh{position:relative;height:12rem;overflow:hidden;background:linear-gradient(180deg,var(--vibe-surface-bg),var(--vibe-panel-bg));color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-dh i{position:absolute;top:1.4rem;width:1.9rem;height:2.4rem;border-radius:48% 48% 40% 40%/60% 60% 40% 40%;background:radial-gradient(circle at 50% 40%,var(--vibe-chart-highlight),var(--vibe-action-fg) 70%);box-shadow:0 0 20px 5px color-mix(in srgb,var(--vibe-action-fg) 55%,transparent)}
.lf-dh i:nth-child(1){left:10%}.lf-dh i:nth-child(2){left:34%;top:2.2rem}.lf-dh i:nth-child(3){left:60%}.lf-dh i:nth-child(4){left:84%;top:2.4rem}
.lf-dh div{position:absolute;left:1.2rem;bottom:1rem}
.lf-dh b{font:500 1.9rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-dh small{display:block;margin-top:.3rem;font-size:.6rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg)}
</style>
<i></i><i></i><i></i><i></i><div><b>Đèn Hội An</b><small>Phố cổ · rằm</small></div>
</div>`,
};
