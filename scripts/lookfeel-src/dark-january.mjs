/** January (Dark) — Ōmisoka / Joya no Kane: temple bell countdown, 108 strikes, toshikoshi soba night. */
export default {
  fonts: "Zen+Antique&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Space+Mono:wght@400;700",
  fontVars: `--font-display:"Zen Antique","Hiragino Mincho ProN",serif;--font-body:"Zen Kaku Gothic New","Hiragino Sans",sans-serif;--font-mono:"Space Mono",ui-monospace,monospace;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.jy{min-height:100vh;display:flex;flex-direction:column}
.jy-head{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:1rem clamp(1rem,4vw,3rem);border-bottom:1px solid var(--vibe-border)}
.jy-head b{font:400 1.2rem var(--font-display);letter-spacing:.3em;color:var(--vibe-chart-highlight)}
.jy-head span{font:400 .7rem var(--font-mono);color:var(--vibe-muted-fg);letter-spacing:.14em}
.jy-count{position:relative;text-align:center;padding:clamp(3rem,9vw,6rem) 1rem;background:radial-gradient(ellipse at 50% 0,var(--vibe-quote-glow) -20%,transparent 55%),linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-window-bg))}
.jy-count p{margin:0;font-size:.82rem;letter-spacing:.5em;color:var(--vibe-muted-fg)}
.jy-clock{margin:1rem 0 .4rem;font:700 clamp(3.4rem,13vw,8.5rem)/1 var(--font-mono);letter-spacing:.04em;color:var(--vibe-chart-highlight);text-shadow:0 0 2.5rem var(--vibe-quote-glow)}
.jy-clock i{font-style:normal;color:var(--vibe-action-fg);animation:jyb 1s steps(2) infinite}
@keyframes jyb{50%{opacity:.2}}
.jy-count h1{margin:1.4rem 0 0;font:400 clamp(1.6rem,4vw,2.6rem) var(--font-display);letter-spacing:.34em}
.jy-bell{padding:2.4rem clamp(1rem,4vw,3rem);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:2.4rem;align-items:center}
.jy-bell h2,.jy-soba h2{margin:0 0 .8rem;font:400 1.3rem var(--font-display);letter-spacing:.2em;color:var(--vibe-chart-highlight)}
.jy-bell p{margin:0;line-height:1.85;font-size:.9rem;color:var(--vibe-muted-fg)}
.jy-dots{display:grid;grid-template-columns:repeat(18,1fr);gap:5px}
.jy-dots span{aspect-ratio:1;border-radius:50%;border:1px solid var(--vibe-border);background:var(--vibe-surface-bg)}
.jy-dots span.r{background:var(--vibe-action-fg);border-color:var(--vibe-action-fg);box-shadow:0 0 .5rem var(--vibe-quote-glow)}
.jy-dots-cap{margin-top:.6rem;font:400 .7rem var(--font-mono);color:var(--vibe-muted-fg);display:flex;justify-content:space-between}
.jy-soba{padding:0 clamp(1rem,4vw,3rem) 3rem}
.jy-row{display:flex;gap:1px;background:var(--vibe-border);border:1px solid var(--vibe-border)}
.jy-row article{flex:1;padding:1.2rem;background:var(--vibe-card-bg)}
.jy-row time{font:400 .72rem var(--font-mono);color:var(--vibe-action-fg)}
.jy-row b{display:block;margin:.5rem 0 .3rem;font:400 1.05rem var(--font-display)}
.jy-row span{font-size:.8rem;line-height:1.6;color:var(--vibe-muted-fg)}
.jy-foot{margin-top:auto;padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.72rem;color:var(--vibe-muted-fg);letter-spacing:.16em}
@media(max-width:780px){.jy-bell{grid-template-columns:1fr}.jy-row{flex-direction:column}.jy-dots{grid-template-columns:repeat(12,1fr)}}
`,
  body: () => `
<main class="jy">
  <header class="jy-head"><b>除夜の鐘</b><span>12.31 · 23:47 · 増上寺 LIVE</span></header>
  <section class="jy-count">
    <p>年越しまで</p>
    <div class="jy-clock">00<i>:</i>12<i>:</i>41</div>
    <p>あと一打で百八つ</p>
    <h1>去りゆく年に、鐘ひとつ</h1>
  </section>
  <section class="jy-bell">
    <div>
      <h2>百八の煩悩</h2>
      <p>鐘は年が明ける前に百七つ、明けてから最後の一つ。境内の列は雪の匂いのする風の中で、ゆっくりと進みます。撞き手の名簿は日付が変わる直前に締め切り。</p>
    </div>
    <div>
      <div class="jy-dots" aria-label="108 strikes">
        ${Array.from({ length: 108 }, (_, i) => `<span${i < 81 ? ' class="r"' : ""}></span>`).join("")}
      </div>
      <div class="jy-dots-cap"><span>81 / 108</span><span>次の撞き手 · 第82番</span></div>
    </div>
  </section>
  <section class="jy-soba">
    <h2>年越しの夜の過ごし方</h2>
    <div class="jy-row">
      <article><time>22:30</time><b>年越し蕎麦</b><span>細く長く。食べきるのは日付が変わる前に。</span></article>
      <article><time>23:40</time><b>参道の灯り</b><span>提灯が一列に点り、甘酒の湯気が白く立つ。</span></article>
      <article><time>00:00</time><b>最後の一打</b><span>「あけましておめでとう」は鐘の余韻のあとで。</span></article>
    </div>
  </section>
  <footer class="jy-foot">除夜の鐘 実況 · 参拝の方は防寒を · 境内は午前二時まで</footer>
</main>`,
  div: () => `
<div class="lf-jy" data-lookfeel-div="dark-january">
<style>
.lf-jy{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-jy-c{text-align:center;padding:1.6rem 1rem;background:radial-gradient(ellipse at 50% 0,var(--vibe-quote-glow) -20%,transparent 60%),var(--vibe-prompt-bg)}
.lf-jy-c small{font-size:.68rem;letter-spacing:.4em;color:var(--vibe-muted-fg)}
.lf-jy-c div{margin:.4rem 0;font:700 2.8rem/1 var(--font-mono);color:var(--vibe-chart-highlight);text-shadow:0 0 1.4rem var(--vibe-quote-glow)}
.lf-jy-c b{font:400 1rem var(--font-display);letter-spacing:.3em}
.lf-jy-d{display:grid;grid-template-columns:repeat(27,1fr);gap:3px;padding:.9rem 1rem .4rem}
.lf-jy-d i{aspect-ratio:1;border-radius:50%;border:1px solid var(--vibe-border);background:var(--vibe-surface-bg)}
.lf-jy-d i.r{background:var(--vibe-action-fg);border-color:var(--vibe-action-fg)}
.lf-jy-f{display:flex;justify-content:space-between;padding:.2rem 1rem .8rem;font:400 .66rem var(--font-mono);color:var(--vibe-muted-fg)}
</style>
  <div class="lf-jy-c"><small>年越しまで</small><div>00:12:41</div><b>除夜の鐘</b></div>
  <div class="lf-jy-d">${Array.from({ length: 108 }, (_, i) => `<i${i < 81 ? ' class="r"' : ""}></i>`).join("")}</div>
  <div class="lf-jy-f"><span>81 / 108</span><span>増上寺 LIVE</span></div>
</div>`,
};
