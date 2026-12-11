/** September (Light) — Mid-Autumn daytime: mooncake gift-box shop, countdown strip, 烤肉 plan, pomelo stall. */
export default {
  fonts: "Noto+Serif+TC:wght@400;600;900&family=Noto+Sans+TC:wght@400;500;700",
  fontVars: `--font-display:"Noto Serif TC","Songti TC",serif;--font-body:"Noto Sans TC","PingFang TC",sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.zq-strip{display:flex;justify-content:center;gap:1.4rem;flex-wrap:wrap;padding:.5rem 1rem;background:var(--vibe-chart-highlight);color:var(--vibe-window-bg);font-size:.78rem;font-weight:500;letter-spacing:.1em}
.zq-head{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1rem clamp(1rem,4vw,3rem);border-bottom:1px solid var(--vibe-border);background:var(--vibe-card-bg)}
.zq-head b{font:900 1.5rem var(--font-display);letter-spacing:.2em;color:var(--vibe-chart-highlight)}
.zq-head nav{display:flex;gap:1.2rem;font-size:.84rem;font-weight:500}.zq-head a{color:var(--vibe-muted-fg);text-decoration:none}
.zq-head .cart{padding:.4rem 1rem;border-radius:2rem;border:1px solid var(--vibe-action-fg);color:var(--vibe-action-fg);font-size:.78rem}
.zq-banner{position:relative;display:grid;grid-template-columns:1.1fr 1fr;align-items:center;gap:1rem;padding:clamp(1.6rem,5vw,3.6rem) clamp(1rem,5vw,4rem);background:linear-gradient(110deg,var(--vibe-prompt-bg),var(--vibe-surface-bg))}
.zq-banner h1{margin:0;font:900 clamp(2.2rem,6vw,4.2rem)/1.18 var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:.1em}
.zq-banner p{margin:.8rem 0 1.2rem;line-height:1.9;color:var(--vibe-muted-fg);max-width:26rem}
.zq-banner .go{display:inline-block;padding:.7rem 1.6rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);text-decoration:none;font-weight:700;letter-spacing:.2em;border-radius:.2rem}
.zq-moon{justify-self:center;width:min(60vw,17rem);aspect-ratio:1;border-radius:50%;position:relative;background:radial-gradient(circle at 36% 34%,var(--vibe-quote-glow),var(--vibe-action-fg) 70%);box-shadow:0 0 0 .9rem color-mix(in srgb,var(--vibe-action-fg) 18%,transparent),0 0 0 2rem color-mix(in srgb,var(--vibe-action-fg) 9%,transparent)}
.zq-moon::after{content:"月";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 6rem var(--font-display);color:var(--vibe-quote-text);opacity:.8}
.zq-shop{padding:2.4rem clamp(1rem,4vw,3rem)}
.zq-shop h2,.zq-bbq h2{margin:0 0 1rem;font:900 1.5rem var(--font-display);letter-spacing:.14em;color:var(--vibe-chart-highlight)}
.zq-chips{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1.2rem}
.zq-chips span{padding:.3rem .9rem;border-radius:2rem;border:1px solid var(--vibe-border);font-size:.78rem;background:var(--vibe-card-bg)}
.zq-chips span:first-child{background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);border-color:var(--vibe-action-fg)}
.zq-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}
.zq-box{background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.zq-lid{position:relative;aspect-ratio:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:.4rem;padding:.8rem;background:var(--vibe-prompt-bg)}
.zq-lid i{border-radius:50%;background:radial-gradient(circle,var(--vibe-quote-glow) 0 16%,var(--vibe-action-fg) 17% 56%,var(--vibe-surface-bg) 57%);border:1px solid var(--vibe-border)}
.zq-box:nth-child(2) .zq-lid{background:var(--vibe-interval-bg)}.zq-box:nth-child(3) .zq-lid{background:var(--vibe-surface-bg)}.zq-box:nth-child(4) .zq-lid{background:var(--vibe-chart-highlight)}
.zq-info{padding:.8rem 1rem 1rem}
.zq-info b{display:block;font:600 1rem var(--font-display)}.zq-info span{display:block;margin:.2rem 0 .5rem;font-size:.76rem;color:var(--vibe-muted-fg)}
.zq-info em{font:900 1.1rem var(--font-display);font-style:normal;color:var(--vibe-action-fg)}
.zq-bbq{padding:0 clamp(1rem,4vw,3rem) 3rem}
.zq-plan{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--vibe-border);border:1px solid var(--vibe-border)}
.zq-plan div{padding:1.1rem 1.2rem;background:var(--vibe-card-bg)}
.zq-plan b{font:600 1rem var(--font-display)}.zq-plan span{display:block;margin-top:.3rem;font-size:.82rem;line-height:1.7;color:var(--vibe-muted-fg)}
.zq-foot{padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.74rem;color:var(--vibe-muted-fg);text-align:center}
@media(max-width:860px){.zq-banner{grid-template-columns:1fr}.zq-grid{grid-template-columns:1fr 1fr}.zq-plan{grid-template-columns:1fr}}
`,
  body: () => `
<main>
  <div class="zq-strip"><span>距離中秋 3 天</span><span>滿 1,200 免運</span><span>9/14 前下單，中秋前送達</span></div>
  <header class="zq-head"><b>餅舖 · 中秋</b><nav aria-label="Primary"><a href="#shop">月餅禮盒</a><a href="#bbq">烤肉聚會</a><a href="#shop">柚子</a></nav><span class="cart">購物袋 (2)</span></header>
  <section class="zq-banner">
    <div><h1>月圓人團圓<br>一盒送到家</h1><p>蛋黃酥、鳳梨酥、廣式蓮蓉。老店以傳統木模壓出圓月，每一盒都附一張手寫的祝福卡。</p><a class="go" href="#shop">選禮盒</a></div>
    <div class="zq-moon" aria-hidden="true"></div>
  </section>
  <section class="zq-shop" id="shop">
    <h2>今年的禮盒</h2>
    <div class="zq-chips"><span>全部</span><span>蛋奶素</span><span>低糖</span><span>企業送禮</span><span>少量家庭裝</span></div>
    <div class="zq-grid">
      ${[["團圓四入", "蛋黃酥・鳳梨酥・綠豆椪・蓮蓉", "NT$ 680"], ["月影雙喜", "咖啡核桃・桂花棗泥", "NT$ 520"], ["清秋低糖", "地瓜・南瓜子・烏龍茶", "NT$ 580"], ["金桂全家福", "八入 · 附柚子一顆", "NT$ 1,280"]]
        .map(([n, d, p]) => `<article class="zq-box"><div class="zq-lid"><i></i><i></i><i></i><i></i></div><div class="zq-info"><b>${n}</b><span>${d}</span><em>${p}</em></div></article>`).join("")}
    </div>
  </section>
  <section class="zq-bbq" id="bbq">
    <h2>騎樓下的烤肉夜</h2>
    <div class="zq-plan">
      <div><b>下午四點 · 備料</b><span>醬油、米酒、蒜頭醃好的豬肉片；玉米、青椒、香菇串起來。</span></div>
      <div><b>傍晚六點 · 生火</b><span>炭要提前燒透，鄰居都來借夾子。</span></div>
      <div><b>晚上八點 · 賞月</b><span>柚子皮戴在頭上，孩子們繞著巷子跑一圈。</span></div>
    </div>
  </section>
  <footer class="zq-foot">年年今夜 · 月圓時節 · 客服時間 9:00–18:00</footer>
</main>`,
  div: () => `
<div class="lf-zq" data-lookfeel-div="light-september">
<style>
.lf-zq{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-zq-s{padding:.35rem 1rem;text-align:center;background:var(--vibe-chart-highlight);color:var(--vibe-window-bg);font-size:.68rem;letter-spacing:.1em}
.lf-zq-b{display:grid;grid-template-columns:1fr 6rem;align-items:center;gap:.8rem;padding:1.1rem 1rem;background:linear-gradient(110deg,var(--vibe-prompt-bg),var(--vibe-surface-bg))}
.lf-zq-b b{font:900 1.5rem/1.2 var(--font-display);letter-spacing:.1em;color:var(--vibe-chart-highlight)}
.lf-zq-m{width:5.4rem;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 36% 34%,var(--vibe-quote-glow),var(--vibe-action-fg) 70%);box-shadow:0 0 0 .3rem color-mix(in srgb,var(--vibe-action-fg) 18%,transparent)}
.lf-zq-g{display:grid;grid-template-columns:repeat(4,1fr);gap:.5rem;padding:.8rem 1rem 1rem}
.lf-zq-g div{background:var(--vibe-card-bg);border:1px solid var(--vibe-border);font-size:.66rem}
.lf-zq-g i{display:block;aspect-ratio:1.4;background:var(--vibe-prompt-bg) radial-gradient(circle at 50% 50%,var(--vibe-action-fg) 0 26%,transparent 27%)}
.lf-zq-g span{display:block;padding:.4rem .5rem;color:var(--vibe-muted-fg)}.lf-zq-g b{display:block;font:600 .8rem var(--font-display);color:var(--vibe-window-fg)}
@media(max-width:560px){.lf-zq-g{grid-template-columns:1fr 1fr}}
</style>
  <div class="lf-zq-s">距離中秋 3 天 · 滿 1,200 免運</div>
  <div class="lf-zq-b"><b>月圓人團圓<br>一盒送到家</b><div class="lf-zq-m"></div></div>
  <div class="lf-zq-g"><div><i></i><span><b>團圓四入</b>NT$ 680</span></div><div><i></i><span><b>月影雙喜</b>NT$ 520</span></div><div><i></i><span><b>清秋低糖</b>NT$ 580</span></div><div><i></i><span><b>金桂全家福</b>NT$ 1,280</span></div></div>
</div>`,
};
