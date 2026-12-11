/** February (Dark) — Yuanxiao lantern night: hanging lantern string, riddle board, tangyuan stall. */
export default {
  fonts: "ZCOOL+XiaoWei&family=Noto+Sans+SC:wght@300;400;500&family=Noto+Serif+SC:wght@600",
  fontVars: `--font-display:"ZCOOL XiaoWei","Noto Serif SC",serif;--font-body:"Noto Sans SC","PingFang SC",sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.yx{min-height:100vh;overflow:hidden}
.yx-nav{display:flex;justify-content:center;gap:clamp(1rem,3vw,2.4rem);padding:.9rem 1rem;font:400 .9rem var(--font-display);letter-spacing:.2em;border-bottom:1px solid var(--vibe-border)}
.yx-nav a{color:var(--vibe-muted-fg);text-decoration:none}.yx-nav a:first-child{color:var(--vibe-action-fg)}
.yx-sky{position:relative;padding:0 1rem 3.5rem;background:radial-gradient(ellipse at 50% 100%,var(--vibe-quote-glow) -30%,transparent 65%),linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-window-bg))}
.yx-string{position:relative;height:9.5rem;border-bottom:2px solid var(--vibe-border)}
.yx-string i{position:absolute;top:0;width:3.4rem;height:4.2rem;margin-left:-1.7rem;border-radius:50% 50% 46% 46%;background:radial-gradient(circle at 50% 40%,var(--vibe-quote-glow),var(--vibe-action-fg) 70%);box-shadow:0 0 1.8rem var(--vibe-quote-glow);animation:yxs 4s ease-in-out infinite;transform-origin:50% -1.8rem;margin-top:1.8rem}
.yx-string i::before{content:"";position:absolute;left:50%;top:-1.8rem;width:1px;height:1.8rem;background:var(--vibe-muted-fg)}
.yx-string i::after{content:"";position:absolute;left:50%;bottom:-1.3rem;width:2px;height:1.3rem;margin-left:-1px;background:var(--vibe-action-fg)}
.yx-string i:nth-child(odd){animation-delay:-2s;margin-top:.6rem}
@keyframes yxs{50%{transform:rotate(5deg)}0%,100%{transform:rotate(-5deg)}}
.yx-hero{text-align:center;padding-top:1.6rem}
.yx-hero h1{margin:0;font:400 clamp(2.4rem,7vw,4.6rem)/1.1 var(--font-display);letter-spacing:.3em;color:var(--vibe-chart-highlight);text-shadow:0 0 2rem var(--vibe-quote-glow)}
.yx-hero p{margin:.8rem auto 0;max-width:30rem;font-size:.92rem;line-height:1.9;color:var(--vibe-muted-fg)}
.yx-board{padding:2.4rem clamp(1rem,4vw,3rem)}
.yx-board h2,.yx-stall h2{margin:0 0 1.2rem;font:400 1.7rem var(--font-display);letter-spacing:.2em;color:var(--vibe-chart-highlight)}
.yx-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:.9rem}
.yx-card{position:relative;padding:1.5rem 1rem 1rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-top:3px solid var(--vibe-action-fg);min-height:9.5rem}
.yx-card::before{content:attr(data-n);position:absolute;top:-.8rem;left:.8rem;padding:.1rem .6rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font:400 .8rem var(--font-display);letter-spacing:.1em}
.yx-card p{margin:0 0 .8rem;font:400 1.05rem/1.6 var(--font-display);letter-spacing:.06em}
.yx-card details summary{cursor:pointer;font-size:.74rem;color:var(--vibe-action-fg);list-style:none}
.yx-card details[open] summary{margin-bottom:.3rem}
.yx-card details span{font-size:.86rem;color:var(--vibe-muted-fg)}
.yx-stall{padding:0 clamp(1rem,4vw,3rem) 3rem}
.yx-bowls{display:flex;flex-wrap:wrap;gap:1.6rem}
.yx-bowl{flex:1 1 11rem;text-align:center;padding:1.2rem .8rem;background:var(--vibe-surface-bg);border:1px dashed var(--vibe-border)}
.yx-bowl div{width:5.4rem;height:2.7rem;margin:0 auto .8rem;border-radius:0 0 5.4rem 5.4rem;border:2px solid var(--vibe-action-fg);background:radial-gradient(circle at 30% 20%,var(--vibe-chart-highlight) 14%,transparent 15%),radial-gradient(circle at 60% 25%,var(--vibe-chart-highlight) 14%,transparent 15%),radial-gradient(circle at 50% 8%,var(--vibe-chart-highlight) 14%,transparent 15%)}
.yx-bowl b{display:block;font:400 1.1rem var(--font-display);letter-spacing:.14em}
.yx-bowl span{font-size:.76rem;color:var(--vibe-muted-fg)}
.yx-foot{padding:1rem;text-align:center;border-top:1px solid var(--vibe-border);font-size:.72rem;letter-spacing:.2em;color:var(--vibe-muted-fg)}
@media(max-width:820px){.yx-grid{grid-template-columns:1fr 1fr}}@media(max-width:520px){.yx-grid{grid-template-columns:1fr}}
`,
  body: () => `
<main class="yx">
  <nav class="yx-nav" aria-label="Primary"><a href="#lights">灯会</a><a href="#riddles">灯谜</a><a href="#stall">汤圆</a><a href="#lights">行程</a></nav>
  <section class="yx-sky" id="lights">
    <div class="yx-string">${[8, 22, 36, 50, 64, 78, 92].map((l) => `<i style="left:${l}%"></i>`).join("")}</div>
    <div class="yx-hero"><h1>元宵灯会</h1><p>正月十五，月圆灯满。沿河一路亮到午夜，猜中灯谜的人，可以带走一盏小灯。</p></div>
  </section>
  <section class="yx-board" id="riddles">
    <h2>灯谜墙</h2>
    <div class="yx-grid">
      ${[
        ["十一", "有头无颈，有眼无眉，无脚能行，无翅能飞。（打一物）", "球"],
        ["廿三", "千条线，万条线，掉到水里看不见。（打一自然现象）", "雨"],
        ["三十", "一口咬掉牛尾巴。（打一字）", "告"],
        ["四十", "白胖娃娃，下水就沉，捞起才圆。（打一食品）", "汤圆"],
      ].map(([n, q, a]) => `<div class="yx-card" data-n="第${n}题"><p>${q}</p><details><summary>揭晓</summary><span>答案：${a}</span></details></div>`).join("")}
    </div>
  </section>
  <section class="yx-stall" id="stall">
    <h2>河畔汤圆摊</h2>
    <div class="yx-bowls">
      <div class="yx-bowl"><div></div><b>黑芝麻</b><span>浓香流心 · 八元</span></div>
      <div class="yx-bowl"><div></div><b>桂花酒酿</b><span>微醺暖胃 · 九元</span></div>
      <div class="yx-bowl"><div></div><b>花生红糖</b><span>外婆做法 · 八元</span></div>
    </div>
  </section>
  <footer class="yx-foot">灯会开放至二十二时 · 沿河步道请靠右行走 · 月亮会等你</footer>
</main>`,
  div: () => `
<div class="lf-yx" data-lookfeel-div="dark-february">
<style>
.lf-yx{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-yx-s{position:relative;height:6.2rem;background:linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-window-bg));border-bottom:2px solid var(--vibe-border)}
.lf-yx-s i{position:absolute;top:1.1rem;width:1.8rem;height:2.2rem;margin-left:-.9rem;border-radius:50% 50% 46% 46%;background:radial-gradient(circle at 50% 40%,var(--vibe-quote-glow),var(--vibe-action-fg) 72%);box-shadow:0 0 1rem var(--vibe-quote-glow)}
.lf-yx-s i::before{content:"";position:absolute;left:50%;top:-1.1rem;width:1px;height:1.1rem;background:var(--vibe-muted-fg)}
.lf-yx-s h4{position:absolute;bottom:.3rem;left:0;right:0;margin:0;text-align:center;font:400 1.3rem var(--font-display);letter-spacing:.3em;color:var(--vibe-chart-highlight)}
.lf-yx-g{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;padding:.9rem 1rem}
.lf-yx-g div{padding:.7rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-top:2px solid var(--vibe-action-fg);font:400 .88rem/1.5 var(--font-display)}
.lf-yx-g small{display:block;margin-bottom:.2rem;font-family:var(--font-body);font-size:.62rem;letter-spacing:.14em;color:var(--vibe-action-fg)}
@media(max-width:560px){.lf-yx-g{grid-template-columns:1fr}}
</style>
  <div class="lf-yx-s">${[14, 36, 58, 80].map((l) => `<i style="left:${l}%"></i>`).join("")}<h4>元宵灯会</h4></div>
  <div class="lf-yx-g"><div><small>第十一题</small>有头无颈，有眼无眉，无脚能行。</div><div><small>第四十题</small>白胖娃娃，下水就沉，捞起才圆。</div></div>
</div>`,
};
