/** China (Light) — Liuyuan Garden Guide: Suzhou scholar-garden visitor scroll with moon gate. */
export default {
  fonts: "Noto+Serif+SC:wght@400;600;900&family=Noto+Sans+SC:wght@300;400",
  fontVars: `--font-display:"Noto Serif SC","Songti SC",serif;--font-body:"Noto Sans SC",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lg{display:grid;grid-template-columns:minmax(0,1fr) 22rem;min-height:100vh}
.lg-scroll{padding:3rem clamp(1.2rem,5vw,4.5rem);border-right:1px solid var(--vibe-border)}
.lg-seal{display:inline-grid;place-items:center;width:3rem;height:3rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font:900 1.2rem var(--font-display);line-height:1;writing-mode:vertical-rl;letter-spacing:.1em}
.lg-scroll h1{margin:1.4rem 0 .4rem;font:900 clamp(2.4rem,6vw,4rem)/1.1 var(--font-display);letter-spacing:.1em;color:var(--vibe-chart-highlight)}
.lg-scroll h1 small{display:block;margin-top:.7rem;font:400 .8rem var(--font-body);letter-spacing:.35em;color:var(--vibe-action-fg);text-transform:uppercase}
.lg-lede{max-width:32rem;line-height:2;color:var(--vibe-muted-fg);margin:1.6rem 0 2.4rem}
.lg-path{display:flex;flex-direction:column;gap:0}
.lg-stop{display:grid;grid-template-columns:3.5rem 1fr;gap:1.2rem;padding:1.3rem 0;border-top:1px solid var(--vibe-border)}
.lg-stop i{font:600 1.7rem var(--font-display);font-style:normal;color:var(--vibe-action-fg);writing-mode:vertical-rl;letter-spacing:.2em}
.lg-stop b{font:600 1.15rem var(--font-display);letter-spacing:.08em;color:var(--vibe-window-fg)}
.lg-stop p{margin:.4rem 0 0;line-height:1.85;color:var(--vibe-muted-fg);font-size:.9rem}
.lg-gate{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.5rem;padding:2rem;background:var(--vibe-panel-bg)}
.lg-moon{width:15rem;height:15rem;border-radius:50%;border:10px solid var(--vibe-border);background:radial-gradient(circle at 40% 40%,var(--vibe-quote-glow),transparent 60%),var(--vibe-quote-bg);box-shadow:inset 0 0 0 6px var(--vibe-panel-bg)}
.lg-gate q{font:600 1.1rem/1.9 var(--font-display);letter-spacing:.15em;text-align:center;color:var(--vibe-chart-highlight);quotes:none}
.lg-gate small{color:var(--vibe-muted-fg);letter-spacing:.2em;font-size:.7rem}
@media(max-width:820px){.lg{grid-template-columns:1fr}.lg-gate{padding:2rem 1rem}.lg-scroll{border-right:0}}
`,
  body: () => `
<div class="lg">
  <main class="lg-scroll">
    <span class="lg-seal">留园</span>
    <h1>留园 · 游园手札<small>Lingering Garden · a walker's guide, Suzhou</small></h1>
    <p class="lg-lede">Every window in this garden is a painting you may step through. Walk slowly: the corridor turns so that no view is shown twice, and the pond keeps the sky for last.</p>
    <div class="lg-path">
      <div class="lg-stop"><i>一</i><div><b>漏窗 · The pierced window</b><p>Bamboo shadows are cast through a stone lattice. Stand here at nine, when the sun is still low and the lattice draws the morning on the wall.</p></div></div>
      <div class="lg-stop"><i>二</i><div><b>冠云峰 · Cloud-crowned rock</b><p>Six metres of Taihu limestone, hollowed by water over centuries. Scholars were said to bow to it before writing.</p></div></div>
      <div class="lg-stop"><i>三</i><div><b>闻木樨香轩 · Osmanthus pavilion</b><p>Autumn tea is poured here; the scent arrives before the cup. Seats by the rail are kept for the oldest visitor.</p></div></div>
    </div>
  </main>
  <aside class="lg-gate"><div class="lg-moon" aria-hidden="true"></div><q>入园先静心<br>出园再回望</q><small>开园 7:30 – 17:00</small></aside>
</div>`,
  div: () => `
<div class="lf-lg" data-lookfeel-div="country-china">
<style>
.lf-lg{display:grid;grid-template-columns:1fr 7rem;background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-lg-m{padding:1.2rem 1.3rem}
.lf-lg-m b{font:900 1.7rem/1.1 var(--font-display);letter-spacing:.1em;color:var(--vibe-chart-highlight)}
.lf-lg-m p{margin:.5rem 0 0;font-size:.8rem;line-height:1.9;color:var(--vibe-muted-fg)}
.lf-lg-m em{font-style:normal;display:inline-block;margin-top:.6rem;padding:.15rem .5rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font:600 .75rem var(--font-display)}
.lf-lg-s{background:var(--vibe-panel-bg);display:grid;place-items:center;border-left:1px solid var(--vibe-border)}
.lf-lg-s span{width:4.4rem;height:4.4rem;border-radius:50%;border:5px solid var(--vibe-border);background:radial-gradient(circle at 40% 40%,var(--vibe-quote-glow),transparent 60%),var(--vibe-quote-bg)}
</style>
<div class="lf-lg-m"><b>留园 游园手札</b><p>每扇窗都是一幅画；慢慢走，曲廊不让同一景色出现两次。</p><em>漏窗 · 冠云峰 · 木樨香轩</em></div>
<div class="lf-lg-s"><span></span></div>
</div>`,
};
