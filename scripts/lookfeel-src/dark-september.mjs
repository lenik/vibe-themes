/** September (Dark) — Mid-Autumn moon-viewing night: giant moon, moonrise clock, round-table seating, verse wall. */
export default {
  fonts: "Long+Cang&family=Noto+Serif+SC:wght@300;400;600&family=Noto+Sans+SC:wght@300;400",
  fontVars: `--font-display:"Long Cang","Noto Serif SC","STKaiti",serif;--font-body:"Noto Sans SC","PingFang SC",sans-serif;--font-serif:"Noto Serif SC",serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.zy-sky{position:relative;overflow:hidden;min-height:min(92vh,42rem);display:grid;place-items:center;text-align:center;background:radial-gradient(circle at 50% 46%,color-mix(in srgb,var(--vibe-quote-glow) 24%,transparent),transparent 52%),linear-gradient(180deg,var(--vibe-window-bg),var(--vibe-prompt-bg) 140%)}
.zy-moon{position:absolute;left:50%;top:46%;width:min(70vw,26rem);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 40% 36%,var(--vibe-quote-glow),var(--vibe-chart-highlight) 82%);box-shadow:0 0 6rem 1.4rem color-mix(in srgb,var(--vibe-quote-glow) 45%,transparent);opacity:.92}
.zy-moon::before,.zy-moon::after{content:"";position:absolute;border-radius:50%;background:color-mix(in srgb,var(--vibe-window-bg) 14%,transparent)}
.zy-moon::before{left:24%;top:30%;width:18%;aspect-ratio:1}.zy-moon::after{left:58%;top:52%;width:26%;aspect-ratio:1}
.zy-nav{position:absolute;top:0;left:0;right:0;display:flex;justify-content:space-between;padding:1.1rem clamp(1rem,4vw,3rem);font-size:.78rem;letter-spacing:.3em;color:var(--vibe-muted-fg)}
.zy-nav b{font:400 1.7rem var(--font-display);letter-spacing:.1em;color:var(--vibe-chart-highlight)}
.zy-cap{position:relative;padding:1rem 1.6rem;background:color-mix(in srgb,var(--vibe-window-bg) 74%,transparent);backdrop-filter:blur(5px);border:1px solid var(--vibe-border)}
.zy-cap h1{margin:0;font:300 clamp(1.8rem,5vw,3.2rem)/1.3 var(--font-serif);letter-spacing:.32em;padding-left:.32em}
.zy-cap p{margin:.5rem 0 0;font-size:.82rem;letter-spacing:.3em;color:var(--vibe-action-fg)}
.zy-clock{display:flex;flex-wrap:wrap;gap:1px;background:var(--vibe-border);border-block:1px solid var(--vibe-border)}
.zy-clock div{flex:1 1 9rem;padding:1.1rem 1.2rem;background:var(--vibe-card-bg);text-align:center}
.zy-clock em{display:block;font-style:normal;font-size:.7rem;letter-spacing:.3em;color:var(--vibe-muted-fg)}
.zy-clock b{display:block;margin-top:.3rem;font:300 1.6rem var(--font-serif);color:var(--vibe-chart-highlight)}
.zy-table{padding:3rem clamp(1rem,4vw,3rem);display:grid;grid-template-columns:1fr 1fr;gap:2.4rem;align-items:center}
.zy-round{position:relative;width:min(80vw,22rem);aspect-ratio:1;margin:0 auto}
.zy-round::before{content:"";position:absolute;inset:18%;border-radius:50%;background:var(--vibe-surface-bg);border:2px solid var(--vibe-border)}
.zy-round .cake{position:absolute;left:50%;top:50%;width:26%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,var(--vibe-quote-glow) 0 22%,var(--vibe-action-fg) 23%);box-shadow:0 0 1.6rem var(--vibe-quote-glow)}
.zy-round i{position:absolute;left:50%;top:50%;width:3.1rem;height:3.1rem;margin:-1.55rem;border-radius:50%;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);display:flex;align-items:center;justify-content:center;font:400 1.1rem var(--font-display);color:var(--vibe-chart-highlight);font-style:normal}
.zy-verse h2{margin:0 0 1rem;font:400 1.9rem var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:.1em}
.zy-verse blockquote{margin:0;padding:1.2rem 1.4rem;border-left:3px solid var(--vibe-action-fg);background:var(--vibe-card-bg);font:300 1.25rem/2 var(--font-serif);letter-spacing:.14em}
.zy-verse cite{display:block;margin-top:.6rem;font-style:normal;font-size:.78rem;letter-spacing:.2em;color:var(--vibe-muted-fg)}
.zy-verse p{margin:1rem 0 0;font-size:.88rem;line-height:1.9;color:var(--vibe-muted-fg)}
.zy-foot{padding:1rem;text-align:center;border-top:1px solid var(--vibe-border);font-size:.74rem;letter-spacing:.24em;color:var(--vibe-muted-fg)}
@media(max-width:800px){.zy-table{grid-template-columns:1fr}}
`,
  body: () => `
<main>
  <section class="zy-sky">
    <div class="zy-moon"></div>
    <div class="zy-nav"><b>赏月</b><span>农历八月十五 · 月升 18:12</span></div>
    <div class="zy-cap"><h1>但愿人长久</h1><p>千 里 共 婵 娟</p></div>
  </section>
  <section class="zy-clock" aria-label="Moon data">
    <div><em>月升</em><b>18:12</b></div><div><em>最圆</em><b>22:07</b></div><div><em>月龄</em><b>14.8 天</b></div><div><em>云量</em><b>少云</b></div>
  </section>
  <section class="zy-table">
    <div class="zy-round" aria-label="Round table for eight">
      <span class="cake"></span>
      ${["祖", "母", "父", "我", "弟", "妹", "友", "邻"].map((n, i) => `<i style="transform:rotate(${i * 45}deg) translateY(-9.4rem) rotate(${-i * 45}deg)">${n}</i>`).join("")}
    </div>
    <div class="zy-verse">
      <h2>今夜的圆桌</h2>
      <blockquote>明月几时有，把酒问青天。<br>人有悲欢离合，月有阴晴圆缺。<cite>— 苏轼《水调歌头》</cite></blockquote>
      <p>桌上留一把空椅子给远方的人。月饼切成八块，每人一块，第九块留给月亮。孩子们提着小灯笼在院子里追兔子的影子。</p>
    </div>
  </section>
  <footer class="zy-foot">灯火渐稀 · 夜凉添衣 · 愿此夜长在</footer>
</main>`,
  div: () => `
<div class="lf-zy" data-lookfeel-div="dark-september">
<style>
.lf-zy{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-zy-s{position:relative;overflow:hidden;height:11rem;display:grid;place-items:center;background:radial-gradient(circle at 50% 46%,color-mix(in srgb,var(--vibe-quote-glow) 24%,transparent),transparent 56%),var(--vibe-prompt-bg)}
.lf-zy-s::before{content:"";position:absolute;left:50%;top:50%;width:8.4rem;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 40% 36%,var(--vibe-quote-glow),var(--vibe-chart-highlight) 82%);box-shadow:0 0 2.6rem color-mix(in srgb,var(--vibe-quote-glow) 50%,transparent)}
.lf-zy-s b{position:relative;padding:.5rem 1rem;background:color-mix(in srgb,var(--vibe-window-bg) 74%,transparent);border:1px solid var(--vibe-border);font:300 1.25rem var(--font-serif);letter-spacing:.3em}
.lf-zy-c{display:flex;gap:1px;background:var(--vibe-border)}
.lf-zy-c div{flex:1;padding:.6rem;background:var(--vibe-card-bg);text-align:center;font-size:.62rem;letter-spacing:.2em;color:var(--vibe-muted-fg)}
.lf-zy-c b{display:block;margin-top:.2rem;font:300 1.05rem var(--font-serif);letter-spacing:.04em;color:var(--vibe-chart-highlight)}
</style>
  <div class="lf-zy-s"><b>但愿人长久</b></div>
  <div class="lf-zy-c"><div>月升<b>18:12</b></div><div>最圆<b>22:07</b></div><div>月龄<b>14.8</b></div></div>
</div>`,
};
