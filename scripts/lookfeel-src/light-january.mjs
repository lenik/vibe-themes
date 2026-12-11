/** January (Light) — Shōgatsu portal: first sunrise, hatsumōde shrine guide, osechi tray, omikuji. */
export default {
  fonts: "Shippori+Mincho:wght@400;600;800&family=Zen+Kaku+Gothic+New:wght@400;500;700",
  fontVars: `--font-display:"Shippori Mincho","Hiragino Mincho ProN",serif;--font-body:"Zen Kaku Gothic New","Hiragino Sans",sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.sg-site{min-height:100vh}
.sg-bar{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.9rem clamp(1rem,4vw,3rem);background:var(--vibe-card-bg);border-bottom:3px double var(--vibe-border)}
.sg-logo{font:800 1.3rem/1 var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:.18em}
.sg-logo small{display:block;margin-top:.3rem;font:500 .6rem/1 var(--font-body);letter-spacing:.3em;color:var(--vibe-muted-fg)}
.sg-bar nav{display:flex;gap:1.1rem;flex-wrap:wrap;font-size:.8rem;letter-spacing:.12em}
.sg-bar nav a{color:var(--vibe-muted-fg);text-decoration:none}
.sg-bar nav a.on{color:var(--vibe-action-fg);border-bottom:2px solid var(--vibe-action-fg)}
.sg-stage{display:grid;grid-template-columns:7rem 1fr 18rem;min-height:min(70vh,38rem)}
.sg-tate{display:flex;justify-content:center;align-items:center;gap:1.2rem;padding:2rem 0;background:var(--vibe-surface-bg);border-right:1px solid var(--vibe-border)}
.sg-tate h1{margin:0;writing-mode:vertical-rl;font:800 clamp(2.4rem,5vw,3.6rem)/1.15 var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:.2em}
.sg-tate p{margin:0;writing-mode:vertical-rl;font-size:.85rem;letter-spacing:.3em;color:var(--vibe-muted-fg)}
.sg-sun{position:relative;overflow:hidden;display:flex;align-items:flex-end;justify-content:center;background:linear-gradient(180deg,var(--vibe-interval-bg),var(--vibe-prompt-bg) 62%,var(--vibe-window-bg))}
.sg-sun::before{content:"";position:absolute;left:50%;top:20%;width:min(46vw,18rem);aspect-ratio:1;border-radius:50%;transform:translateX(-50%);background:radial-gradient(circle,var(--vibe-quote-glow),var(--vibe-action-fg) 62%);box-shadow:0 0 5rem var(--vibe-quote-glow)}
.sg-sun::after{content:"";position:absolute;left:0;right:0;bottom:0;height:34%;background:linear-gradient(180deg,transparent,var(--vibe-window-bg) 85%);clip-path:polygon(0 60%,14% 38%,30% 56%,47% 30%,66% 52%,82% 34%,100% 58%,100% 100%,0 100%)}
.sg-time{position:relative;z-index:2;margin-bottom:1.4rem;padding:.5rem 1.2rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);font-size:.78rem;letter-spacing:.16em}
.sg-time b{color:var(--vibe-action-fg);font-family:var(--font-display);font-size:1.15rem}
.sg-fortune{padding:1.6rem 1.4rem;background:var(--vibe-card-bg);border-left:1px solid var(--vibe-border);display:flex;flex-direction:column;gap:1rem}
.sg-fortune h2{margin:0;font:700 1.05rem/1 var(--font-display);letter-spacing:.2em;color:var(--vibe-chart-highlight)}
.sg-slips{display:grid;grid-template-columns:repeat(4,1fr);gap:.45rem}
.sg-slips span{aspect-ratio:1/2.4;display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;font:700 .85rem var(--font-display);border:1px solid var(--vibe-border);background:var(--vibe-surface-bg);color:var(--vibe-muted-fg)}
.sg-slips span:nth-child(3){background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);transform:translateY(-.4rem)}
.sg-fortune p{margin:0;font-size:.82rem;line-height:1.7;color:var(--vibe-muted-fg)}
.sg-shrines{padding:2.4rem clamp(1rem,4vw,3rem)}
.sg-shrines h2,.sg-osechi h2{margin:0 0 1.2rem;font:800 1.5rem/1 var(--font-display);letter-spacing:.14em;color:var(--vibe-chart-highlight)}
.sg-list{margin:0;padding:0;list-style:none;border-top:1px solid var(--vibe-border)}
.sg-list li{display:grid;grid-template-columns:3.2rem 1fr auto;gap:1rem;align-items:center;padding:.9rem 0;border-bottom:1px solid var(--vibe-border)}
.sg-list i{font:800 1.5rem/1 var(--font-display);color:var(--vibe-action-fg);font-style:normal}
.sg-list b{display:block;font:700 1.05rem var(--font-display)}
.sg-list span{font-size:.8rem;color:var(--vibe-muted-fg)}
.sg-list em{font-style:normal;font-size:.72rem;letter-spacing:.1em;padding:.25rem .6rem;border:1px solid var(--vibe-action-fg);color:var(--vibe-action-fg)}
.sg-osechi{padding:0 clamp(1rem,4vw,3rem) 3rem}
.sg-box{display:grid;grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(2,minmax(7rem,1fr));gap:.5rem;max-width:36rem;padding:.6rem;background:var(--vibe-prompt-bg);border:4px solid var(--vibe-action-fg)}
.sg-box div{padding:.9rem;background:var(--vibe-card-bg);display:flex;flex-direction:column;justify-content:center}
.sg-box b{font:700 1rem var(--font-display);color:var(--vibe-chart-highlight)}
.sg-box span{font-size:.76rem;color:var(--vibe-muted-fg);margin-top:.3rem;line-height:1.5}
.sg-foot{padding:1.2rem clamp(1rem,4vw,3rem);border-top:3px double var(--vibe-border);font-size:.72rem;letter-spacing:.14em;color:var(--vibe-muted-fg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem}
@media(max-width:860px){.sg-stage{grid-template-columns:1fr}.sg-tate{flex-direction:row-reverse;padding:1.2rem}.sg-sun{min-height:18rem}.sg-fortune{border-left:0;border-top:1px solid var(--vibe-border)}}
`,
  body: () => `
<main class="sg-site">
  <header class="sg-bar">
    <div class="sg-logo">初詣ナビ<small>HATSUMODE · NEW YEAR GUIDE</small></div>
    <nav aria-label="Primary"><a class="on" href="#top">元日</a><a href="#shrines">社寺</a><a href="#osechi">おせち</a><a href="#omikuji">おみくじ</a></nav>
  </header>
  <section class="sg-stage" id="top">
    <div class="sg-tate"><h1>謹賀新年</h1><p>初日の出と、はじまりの参拝</p></div>
    <div class="sg-sun"><div class="sg-time">初日の出 <b>06:51</b> · 東京湾 · 快晴予報</div></div>
    <aside class="sg-fortune" id="omikuji">
      <h2>今年の運試し</h2>
      <div class="sg-slips"><span>大吉</span><span>中吉</span><span>小吉</span><span>末吉</span></div>
      <p>筒を振って、一本。結び所に結べば、願いは松の枝に残ります。</p>
    </aside>
  </section>
  <section class="sg-shrines" id="shrines">
    <h2>初詣 混雑ガイド</h2>
    <ul class="sg-list">
      ${[
        ["一", "明治神宮", "参道は元日朝がいちばん静か · 甘酒の無料接待", "午前 7–9時"],
        ["二", "浅草寺", "仲見世で破魔矢と人形焼 · 雷門前は入場規制あり", "午後 2時以降"],
        ["三", "川崎大師", "厄除けの初護摩 · 京急臨時ダイヤで参拝", "松の内"],
      ].map(([n, t, d, w]) => `<li><i>${n}</i><div><b>${t}</b><span>${d}</span></div><em>${w}</em></li>`).join("")}
    </ul>
  </section>
  <section class="sg-osechi" id="osechi">
    <h2>三段重 おせち</h2>
    <div class="sg-box">
      <div><b>祝い肴</b><span>黒豆 · 数の子 · 田作り — まめに、子孫繁栄、豊作</span></div>
      <div><b>口取り</b><span>伊達巻 · 紅白かまぼこ · 栗きんとん</span></div>
      <div><b>焼き物</b><span>鰤の照り焼き · 海老の鬼殻焼き</span></div>
      <div><b>煮物</b><span>れんこん · 里芋 · 干し椎茸の含め煮</span></div>
    </div>
  </section>
  <footer class="sg-foot"><span>門松は一月七日まで · 鏡開きは十一日</span><span>© 初詣ナビ 令和八年</span></footer>
</main>`,
  div: () => `
<div class="lf-sg" data-lookfeel-div="light-january">
<style>
.lf-sg{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-sg-top{display:flex;justify-content:space-between;align-items:center;padding:.7rem 1rem;background:var(--vibe-card-bg);border-bottom:3px double var(--vibe-border)}
.lf-sg-top b{font:800 1.05rem var(--font-display);letter-spacing:.18em;color:var(--vibe-chart-highlight)}
.lf-sg-top span{font-size:.62rem;letter-spacing:.2em;color:var(--vibe-muted-fg)}
.lf-sg-main{display:grid;grid-template-columns:3.4rem 1fr 1fr}
.lf-sg-t{writing-mode:vertical-rl;display:flex;align-items:center;justify-content:center;font:800 1.7rem var(--font-display);letter-spacing:.2em;color:var(--vibe-chart-highlight);background:var(--vibe-surface-bg);padding:.8rem 0}
.lf-sg-sun{min-height:9rem;position:relative;background:linear-gradient(180deg,var(--vibe-interval-bg),var(--vibe-prompt-bg))}
.lf-sg-sun::before{content:"";position:absolute;left:50%;top:22%;width:4.6rem;aspect-ratio:1;border-radius:50%;transform:translateX(-50%);background:radial-gradient(circle,var(--vibe-quote-glow),var(--vibe-action-fg))}
.lf-sg-sun small{position:absolute;bottom:.5rem;left:0;right:0;text-align:center;font-size:.66rem;letter-spacing:.14em;color:var(--vibe-quote-text)}
.lf-sg-l{padding:.5rem .9rem;background:var(--vibe-card-bg);display:flex;flex-direction:column;justify-content:center}
.lf-sg-l div{padding:.4rem 0;border-bottom:1px solid var(--vibe-border);font-size:.74rem;color:var(--vibe-muted-fg)}
.lf-sg-l b{display:block;font:700 .92rem var(--font-display);color:var(--vibe-window-fg)}
@media(max-width:640px){.lf-sg-main{grid-template-columns:1fr}.lf-sg-t{writing-mode:horizontal-tb}}
</style>
  <div class="lf-sg-top"><b>初詣ナビ</b><span>HATSUMODE</span></div>
  <div class="lf-sg-main">
    <div class="lf-sg-t">謹賀新年</div>
    <div class="lf-sg-sun"><small>初日の出 06:51 · 快晴</small></div>
    <div class="lf-sg-l"><div><b>明治神宮</b>朝7–9時が静か</div><div><b>浅草寺</b>午後2時以降</div><div><b>おみくじ</b>大吉 · 中吉 · 小吉</div></div>
  </div>
</div>`,
};
