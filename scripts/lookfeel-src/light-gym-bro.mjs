/** Gym Bro (Light) — Dawn Rep: a morning training log with set tables, macro rings and a streak calendar. */
export default {
  fonts: "Archivo:wght@400;600;800;900&family=Archivo+Narrow:wght@500;700&family=JetBrains+Mono:wght@400;600",
  fontVars: `--font-display:"Archivo",system-ui,sans-serif;--font-body:"Archivo Narrow","Archivo",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-size:1.02rem}
.dr{display:grid;grid-template-columns:4.2rem 1fr;min-height:100vh}
.dr-rail{display:flex;flex-direction:column;align-items:center;gap:1.4rem;padding:1.2rem 0;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.dr-rail b{font:900 1.3rem var(--font-display);writing-mode:vertical-rl;transform:rotate(180deg);letter-spacing:.1em;text-transform:uppercase}
.dr-rail a{width:2.2rem;height:2.2rem;border-radius:.6rem;display:grid;place-items:center;font:700 .8rem "JetBrains Mono",monospace;color:var(--vibe-prompt-bg);text-decoration:none;border:2px solid color-mix(in srgb,var(--vibe-prompt-bg) 50%,transparent)}
.dr-rail a[aria-current]{background:var(--vibe-prompt-bg);color:var(--vibe-action-fg)}
.dr-main{padding:clamp(1.2rem,3vw,2.4rem)}
.dr-hd{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;padding-bottom:1.2rem;border-bottom:4px solid var(--vibe-chart-highlight)}
.dr-hd small{font:600 .76rem "JetBrains Mono",monospace;letter-spacing:.12em;color:var(--vibe-weekday-header);text-transform:uppercase}
.dr-hd h1{margin:.3rem 0 0;font:900 clamp(2.4rem,6vw,4.2rem)/.9 var(--font-display);text-transform:uppercase;letter-spacing:-.03em;color:var(--vibe-chart-highlight)}
.dr-streak{padding:.7rem 1.1rem;background:var(--vibe-quote-bg);border:2px solid var(--vibe-quote-glow);font:800 2rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.dr-streak small{display:block;font:600 .64rem "JetBrains Mono",monospace;letter-spacing:.12em;color:var(--vibe-interval-fg)}
.dr-grid{display:grid;grid-template-columns:1.5fr 1fr;gap:1.4rem;margin-top:1.4rem}
.dr-card{background:var(--vibe-card-bg);border:2px solid var(--vibe-border);padding:1.2rem 1.4rem}
.dr-card h2{margin:0 0 .8rem;font:800 1.1rem var(--font-display);text-transform:uppercase;letter-spacing:.04em;color:var(--vibe-action-fg)}
.dr-sets{width:100%;border-collapse:collapse;font:400 .9rem "JetBrains Mono",monospace}
.dr-sets th{padding:.4rem .3rem;text-align:left;font-weight:600;font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:var(--vibe-muted-fg);border-bottom:2px solid var(--vibe-border)}
.dr-sets td{padding:.6rem .3rem;border-bottom:1px solid var(--vibe-border)}
.dr-sets td:first-child{font:700 1rem var(--font-body)}
.dr-sets .pr{color:var(--vibe-chart-highlight);background:var(--vibe-selected-bg);font-weight:600}
.dr-macros{display:flex;gap:1rem;justify-content:space-between}
.dr-ring{flex:1;text-align:center}
.dr-ring i{display:grid;place-items:center;width:4.8rem;height:4.8rem;margin:0 auto .4rem;border-radius:50%;background:conic-gradient(var(--c) calc(var(--p)*1%),var(--vibe-selected-bg) 0);font:700 .9rem "JetBrains Mono",monospace;font-style:normal;position:relative}
.dr-ring i::before{content:"";position:absolute;inset:.45rem;border-radius:50%;background:var(--vibe-card-bg)}
.dr-ring i span{position:relative}
.dr-ring small{font-size:.76rem;font-weight:700;text-transform:uppercase;color:var(--vibe-muted-fg)}
.dr-week{display:grid;grid-template-columns:repeat(7,1fr);gap:.4rem;margin-top:.4rem}
.dr-week span{aspect-ratio:1;display:grid;place-items:center;font:600 .74rem "JetBrains Mono",monospace;background:var(--vibe-selected-bg);color:var(--vibe-chart-highlight)}
.dr-week span.on{background:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.dr-week span.today{background:var(--vibe-quote-glow);color:var(--vibe-quote-text)}
.dr-foot{margin-top:1.4rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem;font-size:.82rem;color:var(--vibe-muted-fg)}
@media(max-width:820px){.dr{grid-template-columns:1fr}.dr-rail{flex-direction:row;justify-content:center}.dr-rail b{writing-mode:horizontal-tb;transform:none}.dr-grid{grid-template-columns:1fr}}
`,
  body: () => `
<div class="dr">
  <aside class="dr-rail"><b>Dawn Rep</b><a href="#log" aria-current="page">LG</a><a href="#fuel">FU</a><a href="#streak">ST</a></aside>
  <main class="dr-main">
    <header class="dr-hd">
      <div><small>Thu · 05:48 · garage gym · 4°C</small><h1>Push day, before the sun</h1></div>
      <div class="dr-streak"><small>Morning streak</small>41 days</div>
    </header>
    <div class="dr-grid">
      <section class="dr-card" id="log">
        <h2>Session log</h2>
        <table class="dr-sets"><thead><tr><th>Lift</th><th>Set 1</th><th>Set 2</th><th>Set 3</th><th>Top</th></tr></thead><tbody>
          <tr><td>Bench press</td><td>80 × 8</td><td>85 × 6</td><td class="pr">90 × 4</td><td class="pr">PR</td></tr>
          <tr><td>Overhead press</td><td>45 × 10</td><td>50 × 8</td><td>50 × 7</td><td>—</td></tr>
          <tr><td>Incline DB</td><td>28 × 12</td><td>30 × 10</td><td>30 × 9</td><td>—</td></tr>
          <tr><td>Dips</td><td>BW × 15</td><td>BW × 13</td><td>BW × 11</td><td>—</td></tr>
        </tbody></table>
      </section>
      <section class="dr-card" id="fuel">
        <h2>Fuel</h2>
        <div class="dr-macros">
          <div class="dr-ring"><i style="--p:82;--c:var(--vibe-action-fg)"><span>164g</span></i><small>Protein</small></div>
          <div class="dr-ring"><i style="--p:64;--c:var(--vibe-quote-glow)"><span>248g</span></i><small>Carbs</small></div>
          <div class="dr-ring"><i style="--p:55;--c:var(--vibe-chart-highlight)"><span>62g</span></i><small>Fat</small></div>
        </div>
      </section>
      <section class="dr-card" id="streak">
        <h2>This week</h2>
        <div class="dr-week"><span class="on">M</span><span class="on">T</span><span class="on">W</span><span class="today">T</span><span>F</span><span>S</span><span>S</span></div>
      </section>
      <section class="dr-card">
        <h2>Coach note</h2>
        <p style="margin:0;line-height:1.5;color:var(--vibe-muted-fg)">Bench moved clean. Eat before the next session, sleep eight, and don't skip warm-up sets for the shoulders.</p>
      </section>
    </div>
    <footer class="dr-foot"><span>Dawn Rep — a training log for people who train before work</span><span>Export CSV · Programs · Help</span></footer>
  </main>
</div>`,
  div: () => `
<div class="lf-dr" data-lookfeel-div="light-gym-bro">
<style>
.lf-dr{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1rem}
.lf-dr-h{display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:.6rem;border-bottom:3px solid var(--vibe-chart-highlight)}
.lf-dr-h b{font:900 1.5rem/.95 var(--font-display);text-transform:uppercase;letter-spacing:-.02em;color:var(--vibe-chart-highlight)}
.lf-dr-h span{font:800 1.1rem var(--font-display);color:var(--vibe-chart-highlight);padding:.25rem .6rem;background:var(--vibe-quote-bg);border:2px solid var(--vibe-quote-glow)}
.lf-dr table{width:100%;margin-top:.6rem;border-collapse:collapse;font:400 .8rem "JetBrains Mono",monospace}
.lf-dr td{padding:.4rem .2rem;border-bottom:1px solid var(--vibe-border)}.lf-dr td:first-child{font:700 .9rem var(--font-body)}
.lf-dr .pr{background:var(--vibe-selected-bg);color:var(--vibe-chart-highlight);font-weight:600}
</style>
  <div class="lf-dr-h"><b>Dawn Rep<br>push day</b><span>41 days</span></div>
  <table><tr><td>Bench press</td><td>80 × 8</td><td>85 × 6</td><td class="pr">90 × 4 PR</td></tr><tr><td>Overhead</td><td>45 × 10</td><td>50 × 8</td><td>50 × 7</td></tr><tr><td>Dips</td><td>BW × 15</td><td>BW × 13</td><td>BW × 11</td></tr></table>
</div>`,
};
