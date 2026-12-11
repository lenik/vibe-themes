/** February (Light) — Chunjie greetings: couplets, upside-down 福, red-envelope wall, reunion table. */
export default {
  fonts: "Ma+Shan+Zheng&family=Noto+Serif+SC:wght@400;600;900&family=Noto+Sans+SC:wght@400;500",
  fontVars: `--font-display:"Ma Shan Zheng","Noto Serif SC","STKaiti",serif;--font-body:"Noto Sans SC","PingFang SC",sans-serif;--font-serif:"Noto Serif SC",serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.cj-top{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.8rem clamp(1rem,4vw,3rem);background:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.cj-top b{font:400 1.7rem/1 var(--font-display)}
.cj-top nav{display:flex;gap:1.2rem;font:600 .86rem var(--font-serif);flex-wrap:wrap}
.cj-top a{color:inherit;text-decoration:none;opacity:.9}
.cj-door{display:grid;grid-template-columns:5.5rem 1fr 5.5rem;gap:0;background:var(--vibe-prompt-bg);padding:1.5rem clamp(.6rem,3vw,2.4rem)}
.cj-lian{writing-mode:vertical-rl;display:flex;align-items:center;justify-content:center;margin:0 .3rem;padding:1.2rem .4rem;font:400 2rem/1.25 var(--font-display);letter-spacing:.2em;color:var(--vibe-chart-highlight);background:var(--vibe-card-bg);border:2px solid var(--vibe-action-fg);box-shadow:inset 0 0 0 4px var(--vibe-surface-bg)}
.cj-core{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.4rem;padding:2rem 1rem;text-align:center}
.cj-heng{padding:.5rem 2.4rem;font:400 clamp(1.8rem,5vw,3rem) var(--font-display);letter-spacing:.3em;background:var(--vibe-card-bg);border:2px solid var(--vibe-action-fg);color:var(--vibe-chart-highlight)}
.cj-fu{width:min(52vw,13rem);aspect-ratio:1;transform:rotate(45deg);display:flex;align-items:center;justify-content:center;background:var(--vibe-action-fg);box-shadow:0 .8rem 2.4rem color-mix(in srgb,var(--vibe-action-fg) 35%,transparent)}
.cj-fu span{transform:rotate(180deg) rotate(-45deg);font:400 clamp(5rem,16vw,8rem)/1 var(--font-display);color:var(--vibe-quote-text)}
.cj-core p{margin:0;max-width:28rem;font:400 .95rem/1.9 var(--font-serif);color:var(--vibe-muted-fg)}
.cj-wall{padding:2.2rem clamp(1rem,4vw,3rem);background:var(--vibe-surface-bg)}
.cj-wall h2,.cj-table h2{margin:0 0 1.2rem;font:400 1.9rem var(--font-display);color:var(--vibe-chart-highlight)}
.cj-env{display:grid;grid-template-columns:repeat(6,1fr);gap:.8rem}
.cj-env div{position:relative;padding:2.2rem .6rem .8rem;text-align:center;background:var(--vibe-action-fg);color:var(--vibe-quote-text);border-radius:.3rem;clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
.cj-env div::before{content:"";position:absolute;top:0;left:0;right:0;height:1.8rem;background:var(--vibe-prompt-bg);opacity:.35;clip-path:polygon(0 0,100% 0,50% 100%)}
.cj-env div::after{content:"";position:absolute;top:.85rem;left:50%;width:.7rem;height:.7rem;margin-left:-.35rem;border-radius:50%;background:var(--vibe-quote-glow)}
.cj-env b{display:block;font:400 1.3rem var(--font-display)}
.cj-env span{font-size:.7rem;opacity:.9}
.cj-table{padding:2.2rem clamp(1rem,4vw,3rem) 3rem}
.cj-menu{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}
.cj-menu article{padding:1.1rem;background:var(--vibe-card-bg);border-top:4px solid var(--vibe-action-fg)}
.cj-menu em{font-style:normal;font:600 .7rem var(--font-body);letter-spacing:.2em;color:var(--vibe-action-fg)}
.cj-menu b{display:block;margin:.4rem 0;font:900 1.1rem var(--font-serif)}
.cj-menu span{font-size:.8rem;line-height:1.65;color:var(--vibe-muted-fg)}
.cj-foot{padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.74rem;color:var(--vibe-muted-fg);text-align:center}
@media(max-width:860px){.cj-door{grid-template-columns:3.4rem 1fr 3.4rem}.cj-lian{font-size:1.2rem}.cj-env{grid-template-columns:repeat(3,1fr)}.cj-menu{grid-template-columns:1fr 1fr}}
`,
  body: () => `
<main>
  <header class="cj-top"><b>春节</b><nav aria-label="Primary"><a href="#door">贺岁</a><a href="#wall">红包墙</a><a href="#table">年夜饭</a><a href="#door">拜年</a></nav></header>
  <section class="cj-door" id="door">
    <div class="cj-lian">爆竹声中一岁除</div>
    <div class="cj-core">
      <div class="cj-heng">恭贺新禧</div>
      <div class="cj-fu"><span>福</span></div>
      <p>福字倒贴，福到家门。腊月二十九贴春联，正月初一第一句话说给最想念的人。</p>
    </div>
    <div class="cj-lian">春风送暖入屠苏</div>
  </section>
  <section class="cj-wall" id="wall">
    <h2>今年的红包墙</h2>
    <div class="cj-env">
      ${[["祝", "身体健康"], ["愿", "万事如意"], ["喜", "阖家团圆"], ["财", "恭喜发财"], ["安", "平安顺遂"], ["乐", "天天开心"]].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join("")}
    </div>
  </section>
  <section class="cj-table" id="table">
    <h2>团圆饭桌</h2>
    <div class="cj-menu">
      <article><em>北方</em><b>饺子</b><span>子时下锅，元宝形状，包进一枚硬币。</span></article>
      <article><em>南方</em><b>年糕</b><span>年年高升，红糖与桂花的甜。</span></article>
      <article><em>必备</em><b>鱼</b><span>年年有余，留一半到初一。</span></article>
      <article><em>甜品</em><b>汤圆</b><span>圆圆满满，等到元宵再煮一次。</span></article>
    </div>
  </section>
  <footer class="cj-foot">腊月廿三祭灶 · 除夕守岁 · 初五迎财神 · 十五闹元宵</footer>
</main>`,
  div: () => `
<div class="lf-cj" data-lookfeel-div="light-february">
<style>
.lf-cj{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-cj-t{display:flex;justify-content:space-between;align-items:center;padding:.5rem 1rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.lf-cj-t b{font:400 1.4rem var(--font-display)}.lf-cj-t span{font:600 .7rem var(--font-serif);letter-spacing:.14em}
.lf-cj-d{display:grid;grid-template-columns:3rem 1fr 3rem;padding:.9rem .5rem;background:var(--vibe-prompt-bg);gap:.3rem}
.lf-cj-d u{writing-mode:vertical-rl;text-decoration:none;text-align:center;font:400 1.1rem/1.3 var(--font-display);letter-spacing:.14em;color:var(--vibe-chart-highlight);background:var(--vibe-card-bg);border:1px solid var(--vibe-action-fg);padding:.5rem 0}
.lf-cj-m{text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.6rem}
.lf-cj-m b{font:400 1.5rem var(--font-display);letter-spacing:.3em;color:var(--vibe-chart-highlight)}
.lf-cj-m i{display:flex;width:4.2rem;aspect-ratio:1;transform:rotate(45deg);align-items:center;justify-content:center;background:var(--vibe-action-fg)}
.lf-cj-m i s{text-decoration:none;transform:rotate(180deg) rotate(-45deg);font:400 2.6rem var(--font-display);color:var(--vibe-quote-text)}
.lf-cj-r{display:grid;grid-template-columns:repeat(4,1fr);gap:.4rem;padding:.7rem 1rem;background:var(--vibe-surface-bg)}
.lf-cj-r span{padding:.5rem .2rem;text-align:center;font:400 1rem var(--font-display);background:var(--vibe-action-fg);color:var(--vibe-quote-text);border-radius:.2rem}
</style>
  <div class="lf-cj-t"><b>春节</b><span>贺岁 · 红包墙 · 年夜饭</span></div>
  <div class="lf-cj-d"><u>爆竹声中一岁除</u><div class="lf-cj-m"><b>恭贺新禧</b><i><s>福</s></i></div><u>春风送暖入屠苏</u></div>
  <div class="lf-cj-r"><span>祝</span><span>愿</span><span>喜</span><span>财</span></div>
</div>`,
};
