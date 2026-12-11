/** April (Dark) — Yozakura light-up: illuminated canal stroll, ticket stubs, route map, last-train notes. */
export default {
  fonts: "Klee+One:wght@400;600&family=Zen+Old+Mincho:wght@400;700",
  fontVars: `--font-display:"Zen Old Mincho","Hiragino Mincho ProN",serif;--font-body:"Klee One","Hiragino Maru Gothic ProN",sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.yz-top{display:flex;justify-content:space-between;align-items:center;padding:.9rem clamp(1rem,4vw,3rem);border-bottom:1px solid var(--vibe-border)}
.yz-top b{font:700 1.3rem var(--font-display);letter-spacing:.2em;color:var(--vibe-chart-highlight)}
.yz-top span{font-size:.76rem;color:var(--vibe-muted-fg);letter-spacing:.1em}
.yz-hero{position:relative;overflow:hidden;min-height:min(66vh,30rem);display:flex;align-items:flex-end;padding:clamp(1.4rem,5vw,3.6rem);background:linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-window-bg))}
.yz-hero::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 22% 26% at 14% 22%,var(--vibe-action-fg),transparent 70%),radial-gradient(ellipse 28% 30% at 40% 14%,var(--vibe-interval-bg),transparent 70%),radial-gradient(ellipse 24% 28% at 68% 24%,var(--vibe-action-fg),transparent 70%),radial-gradient(ellipse 26% 26% at 92% 12%,var(--vibe-interval-bg),transparent 70%);opacity:.55;filter:blur(6px)}
.yz-hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:34%;background:linear-gradient(180deg,transparent,var(--vibe-quote-glow) 260%),repeating-linear-gradient(90deg,transparent 0 3.2rem,color-mix(in srgb,var(--vibe-quote-glow) 40%,transparent) 3.2rem 3.3rem);opacity:.35}
.yz-hero>div{position:relative;z-index:1}
.yz-hero small{font-size:.74rem;letter-spacing:.34em;color:var(--vibe-action-fg)}
.yz-hero h1{margin:.5rem 0;font:700 clamp(2.4rem,7vw,5rem)/1.05 var(--font-display);letter-spacing:.08em}
.yz-hero p{margin:0;max-width:30rem;line-height:1.9;color:var(--vibe-muted-fg)}
.yz-main{display:grid;grid-template-columns:1.15fr 1fr;gap:2rem;padding:2.4rem clamp(1rem,4vw,3rem) 3rem}
.yz-main h2{margin:0 0 1rem;font:700 1.35rem var(--font-display);letter-spacing:.14em;color:var(--vibe-chart-highlight)}
.yz-stub{display:grid;grid-template-columns:5rem 1fr auto;margin-bottom:.8rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-radius:.3rem;overflow:hidden}
.yz-stub time{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:.8rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font:700 1.2rem var(--font-display)}
.yz-stub time small{font-size:.58rem;letter-spacing:.14em;font-family:var(--font-body)}
.yz-stub div{padding:.8rem 1rem;border-left:2px dashed var(--vibe-border)}
.yz-stub b{display:block;font:700 1rem var(--font-display)}.yz-stub span{font-size:.8rem;color:var(--vibe-muted-fg)}
.yz-stub em{align-self:center;margin-right:.9rem;font-style:normal;font-size:.7rem;color:var(--vibe-action-fg);letter-spacing:.1em}
.yz-map{position:relative;padding:1.2rem;background:var(--vibe-surface-bg);border:1px solid var(--vibe-border);min-height:20rem}
.yz-map svg{position:absolute;inset:0;width:100%;height:100%}
.yz-map path{fill:none;stroke:var(--vibe-action-fg);stroke-width:2;stroke-dasharray:4 6;opacity:.8}
.yz-map .river{stroke:var(--vibe-border);stroke-width:18;stroke-dasharray:none;opacity:.7}
.yz-pin{position:absolute;display:flex;align-items:center;gap:.5rem;font-size:.78rem}
.yz-pin i{width:1.5rem;height:1.5rem;border-radius:50%;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font:700 .8rem/1.5rem var(--font-display);text-align:center;font-style:normal;box-shadow:0 0 .9rem var(--vibe-quote-glow)}
.yz-foot{padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.76rem;color:var(--vibe-muted-fg)}
@media(max-width:800px){.yz-main{grid-template-columns:1fr}.yz-stub{grid-template-columns:4rem 1fr}.yz-stub em{display:none}}
`,
  body: () => `
<main>
  <header class="yz-top"><b>夜桜</b><span>目黒川 ライトアップ · 18:00 – 21:30</span></header>
  <section class="yz-hero"><div><small>YOZAKURA · 川沿い三キロ</small><h1>灯りの下で、<br>もう一度咲く。</h1><p>昼の淡い桜が、提灯の橙で濃く染まる時間。川面に映る花筏まで、歩いて一時間半。</p></div></section>
  <section class="yz-main">
    <div>
      <h2>今夜の整理券</h2>
      ${[
        ["18:00", "点灯式", "中目黒駅前 · 鐘の合図", "無料"],
        ["19:00", "屋台通り", "焼き鳥 · 桜餅ラテ · 甘酒", "開催中"],
        ["20:15", "ジャズ橋", "ピアノトリオ · 橋の上で15分", "席なし"],
        ["21:30", "消灯", "混雑時は入場制限あり", "終了"],
      ].map(([t, a, b, c]) => `<div class="yz-stub"><time>${t}<small>PM</small></time><div><b>${a}</b><span>${b}</span></div><em>${c}</em></div>`).join("")}
    </div>
    <div>
      <h2>散歩ルート</h2>
      <div class="yz-map" role="img" aria-label="Stroll route map">
        <svg viewBox="0 0 300 320" preserveAspectRatio="none"><path class="river" d="M-10 40 C80 70 120 160 180 190 S280 280 320 300"/><path d="M20 20 C90 60 110 140 170 170 S270 250 290 290"/></svg>
        <div class="yz-pin" style="left:8%;top:6%"><i>1</i>中目黒駅</div>
        <div class="yz-pin" style="left:34%;top:34%"><i>2</i>屋台通り</div>
        <div class="yz-pin" style="left:42%;top:58%"><i>3</i>ジャズ橋</div>
        <div class="yz-pin" style="left:60%;top:84%"><i>4</i>池尻大橋</div>
      </div>
    </div>
  </section>
  <footer class="yz-foot">終電は23:48 · 川沿いは一方通行 · 桜の枝には触れないでください</footer>
</main>`,
  div: () => `
<div class="lf-yz" data-lookfeel-div="dark-april">
<style>
.lf-yz{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-yz-h{position:relative;overflow:hidden;padding:1.4rem 1.2rem 1.1rem;background:linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-window-bg))}
.lf-yz-h::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 25% 40% at 20% 20%,var(--vibe-action-fg),transparent 70%),radial-gradient(ellipse 25% 40% at 75% 15%,var(--vibe-interval-bg),transparent 70%);opacity:.5;filter:blur(5px)}
.lf-yz-h div{position:relative}.lf-yz-h small{font-size:.62rem;letter-spacing:.3em;color:var(--vibe-action-fg)}
.lf-yz-h b{display:block;margin-top:.3rem;font:700 1.55rem/1.15 var(--font-display);letter-spacing:.08em}
.lf-yz-s{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;padding:.8rem 1rem 1rem}
.lf-yz-s div{display:grid;grid-template-columns:3.4rem 1fr;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);font-size:.72rem}
.lf-yz-s time{display:flex;align-items:center;justify-content:center;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font:700 .95rem var(--font-display)}
.lf-yz-s span{padding:.5rem .6rem;border-left:2px dashed var(--vibe-border);color:var(--vibe-muted-fg)}
.lf-yz-s b{display:block;color:var(--vibe-window-fg);font-family:var(--font-display)}
@media(max-width:640px){.lf-yz-s{grid-template-columns:1fr}}
</style>
  <div class="lf-yz-h"><div><small>夜桜 · 目黒川</small><b>灯りの下で、もう一度咲く。</b></div></div>
  <div class="lf-yz-s"><div><time>18:00</time><span><b>点灯式</b>駅前</span></div><div><time>19:00</time><span><b>屋台通り</b>桜餅ラテ</span></div><div><time>20:15</time><span><b>ジャズ橋</b>トリオ</span></div></div>
</div>`,
};
