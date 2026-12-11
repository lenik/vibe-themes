/** April (Light) — Sakura forecast: bloom-front timeline, city status board, hanami picnic planner. */
export default {
  fonts: "Zen+Maru+Gothic:wght@400;500;700&family=Kiwi+Maru:wght@400;500",
  fontVars: `--font-display:"Kiwi Maru","Zen Maru Gothic",serif;--font-body:"Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.sk-head{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.9rem clamp(1rem,4vw,3rem);background:var(--vibe-card-bg);border-bottom:1px solid var(--vibe-border)}
.sk-head b{font:500 1.3rem var(--font-display);color:var(--vibe-chart-highlight)}
.sk-head b i{font-style:normal;display:inline-block;margin-right:.4rem;width:1.1rem;height:1.1rem;border-radius:60% 0 60% 0;background:var(--vibe-action-fg);transform:rotate(-20deg);vertical-align:-.1rem}
.sk-head nav{display:flex;gap:1rem;font-size:.84rem;font-weight:500}.sk-head a{color:var(--vibe-muted-fg);text-decoration:none}
.sk-intro{padding:2.2rem clamp(1rem,4vw,3rem) 1.4rem;background:linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-window-bg))}
.sk-intro small{font-size:.74rem;letter-spacing:.14em;color:var(--vibe-action-fg);font-weight:700}
.sk-intro h1{margin:.4rem 0 .5rem;font:500 clamp(1.9rem,5vw,3.2rem)/1.2 var(--font-display);color:var(--vibe-chart-highlight)}
.sk-intro p{margin:0;max-width:34rem;line-height:1.8;color:var(--vibe-muted-fg);font-size:.95rem}
.sk-front{position:relative;margin:1.6rem clamp(1rem,4vw,3rem) 0;padding:2.6rem 0 1.2rem}
.sk-front::before{content:"";position:absolute;left:0;right:0;top:3.2rem;height:.5rem;border-radius:1rem;background:linear-gradient(90deg,var(--vibe-surface-bg) 0,var(--vibe-interval-bg) 55%,var(--vibe-action-fg));opacity:.9}
.sk-front ol{position:relative;display:flex;justify-content:space-between;margin:0;padding:0;list-style:none}
.sk-front li{position:relative;text-align:center;width:6rem;font-size:.74rem;color:var(--vibe-muted-fg)}
.sk-front li::before{content:"";display:block;width:1.2rem;height:1.2rem;margin:0 auto .7rem;border-radius:50%;background:var(--vibe-card-bg);border:3px solid var(--vibe-action-fg)}
.sk-front li.on::before{background:var(--vibe-action-fg);box-shadow:0 0 0 .4rem color-mix(in srgb,var(--vibe-action-fg) 25%,transparent)}
.sk-front b{display:block;font:500 .95rem var(--font-display);color:var(--vibe-window-fg)}
.sk-board{padding:1.4rem clamp(1rem,4vw,3rem) 2rem}
.sk-board h2,.sk-pic h2{margin:0 0 1rem;font:500 1.4rem var(--font-display);color:var(--vibe-chart-highlight)}
.sk-table{width:100%;border-collapse:separate;border-spacing:0 .5rem}
.sk-table th{text-align:left;font-size:.68rem;letter-spacing:.16em;color:var(--vibe-muted-fg);font-weight:500;padding:0 .8rem}
.sk-table td{padding:.75rem .8rem;background:var(--vibe-card-bg);font-size:.88rem}
.sk-table td:first-child{border-radius:.9rem 0 0 .9rem;font-weight:700}
.sk-table td:last-child{border-radius:0 .9rem .9rem 0;text-align:right;color:var(--vibe-action-fg);font-weight:700}
.sk-bar{height:.55rem;border-radius:1rem;background:var(--vibe-surface-bg);overflow:hidden;min-width:8rem}
.sk-bar i{display:block;height:100%;border-radius:1rem;background:linear-gradient(90deg,var(--vibe-interval-bg),var(--vibe-action-fg))}
.sk-pic{padding:0 clamp(1rem,4vw,3rem) 3rem}
.sk-sheet{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:.8rem}
.sk-sheet article{padding:1.2rem;background:var(--vibe-card-bg);border-radius:1.1rem;border:1px solid var(--vibe-border)}
.sk-sheet article:first-child{background:var(--vibe-prompt-bg)}
.sk-sheet b{display:block;margin-bottom:.4rem;font:500 1.05rem var(--font-display)}
.sk-sheet span{font-size:.84rem;line-height:1.7;color:var(--vibe-muted-fg)}
.sk-foot{padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.74rem;color:var(--vibe-muted-fg)}
@media(max-width:760px){.sk-front ol{overflow-x:auto;gap:.6rem}.sk-sheet{grid-template-columns:1fr}.sk-table th:nth-child(3),.sk-table td:nth-child(3){display:none}}
`,
  body: () => `
<main>
  <header class="sk-head"><b><i></i>桜前線ナビ</b><nav aria-label="Primary"><a href="#front">開花前線</a><a href="#board">全国の状況</a><a href="#pic">お花見</a></nav></header>
  <section class="sk-intro">
    <small>2027年 桜開花予想 · 第4報</small>
    <h1>南から北へ、<br>花が歩いてくる。</h1>
    <p>気象台の観測木が五、六輪ひらいたら「開花」。八割がひらけば「満開」。その差はほんの一週間です。</p>
  </section>
  <section class="sk-front" id="front">
    <ol>
      ${[["福岡", "3/22"], ["東京", "3/26", 1], ["京都", "3/29"], ["仙台", "4/8"], ["札幌", "4/27"]].map(([c, d, on]) => `<li class="${on ? "on" : ""}"><b>${c}</b>${d}</li>`).join("")}
    </ol>
  </section>
  <section class="sk-board" id="board">
    <h2>いま、どこまで咲いた？</h2>
    <table class="sk-table">
      <thead><tr><th>都市</th><th>咲き具合</th><th>状態</th><th></th></tr></thead>
      <tbody>
        ${[["東京 · 千鳥ヶ淵", 92, "満開", "今週末が最後"], ["京都 · 哲学の道", 78, "七分咲き", "桜吹雪まで3日"], ["金沢 · 兼六園", 40, "咲き始め", "夜桜ライトアップ"], ["仙台 · 榴岡公園", 12, "つぼみ", "来週ひらく"]]
          .map(([n, p, s, m]) => `<tr><td>${n}</td><td><div class="sk-bar"><i style="width:${p}%"></i></div></td><td>${s}</td><td>${m}</td></tr>`).join("")}
      </tbody>
    </table>
  </section>
  <section class="sk-pic" id="pic">
    <h2>お花見のしたく</h2>
    <div class="sk-sheet">
      <article><b>場所取りは朝九時前</b><span>ブルーシートは風で飛ばないよう四隅に重しを。木の根元は踏まないでね。</span></article>
      <article><b>三色団子</b><span>桃・白・緑。春を食べるおやつ。</span></article>
      <article><b>花冷え対策</b><span>日が落ちると急に冷えます。ブランケット必須。</span></article>
    </div>
  </section>
  <footer class="sk-foot">予想は気象情報会社の観測にもとづきます。開花日は毎朝更新。</footer>
</main>`,
  div: () => `
<div class="lf-sk" data-lookfeel-div="light-april">
<style>
.lf-sk{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.9rem 1rem 1rem}
.lf-sk h4{margin:0 0 .6rem;font:500 1.1rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-sk-row{display:grid;grid-template-columns:7rem 1fr 4.2rem;gap:.7rem;align-items:center;padding:.5rem .8rem;margin-bottom:.35rem;background:var(--vibe-card-bg);border-radius:.8rem;font-size:.78rem}
.lf-sk-row b{font-weight:700}.lf-sk-row em{font-style:normal;text-align:right;color:var(--vibe-action-fg);font-weight:700}
.lf-sk-row s{display:block;height:.45rem;border-radius:1rem;background:var(--vibe-surface-bg);text-decoration:none;overflow:hidden}
.lf-sk-row s i{display:block;height:100%;background:linear-gradient(90deg,var(--vibe-interval-bg),var(--vibe-action-fg))}
</style>
  <h4>桜前線ナビ · 今日の咲き具合</h4>
  <div class="lf-sk-row"><b>東京</b><s><i style="width:92%"></i></s><em>満開</em></div>
  <div class="lf-sk-row"><b>京都</b><s><i style="width:78%"></i></s><em>七分</em></div>
  <div class="lf-sk-row"><b>金沢</b><s><i style="width:40%"></i></s><em>咲き始め</em></div>
  <div class="lf-sk-row"><b>仙台</b><s><i style="width:12%"></i></s><em>つぼみ</em></div>
</div>`,
};
