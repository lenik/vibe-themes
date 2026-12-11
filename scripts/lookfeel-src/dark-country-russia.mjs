/** Russia (Dark) — Sibir Express: Trans-Siberian night-car journal as a timetable board. */
export default {
  fonts: "Oswald:wght@400;600&family=PT+Serif:ital@0;1&family=Share+Tech+Mono",
  fontVars: `--font-display:"Oswald",Impact,sans-serif;--font-body:"PT Serif",Georgia,serif;--font-mono:"Share Tech Mono",ui-monospace,monospace;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.sx-head{display:flex;justify-content:space-between;align-items:center;padding:1rem clamp(1rem,4vw,3rem);background:var(--vibe-panel-bg);border-bottom:3px solid var(--vibe-action-fg)}
.sx-head b{font:600 1.5rem var(--font-display);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.sx-head span{font:400 .85rem var(--font-mono);color:var(--vibe-muted-fg)}
.sx-win{margin:1.5rem auto;max-width:60rem;padding:0 1rem}
.sx-pane{position:relative;height:15rem;border:10px solid var(--vibe-border);border-radius:1.2rem;overflow:hidden;background:linear-gradient(180deg,var(--vibe-surface-bg) 0 55%,var(--vibe-panel-bg) 55%)}
.sx-pane::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 78% 24%,var(--vibe-quote-glow) 0 1.2rem,transparent 1.4rem),repeating-linear-gradient(90deg,transparent 0 3.2rem,var(--vibe-border) 3.2rem 3.4rem) 0 55%/100% 25% no-repeat}
.sx-pane::after{content:"";position:absolute;left:0;right:0;bottom:0;height:45%;background:repeating-linear-gradient(90deg,var(--vibe-surface-bg) 0 1.5rem,transparent 1.5rem 4rem);clip-path:polygon(0 60%,8% 20%,16% 60%,24% 10%,34% 60%,44% 25%,54% 60%,64% 5%,74% 60%,86% 20%,100% 60%,100% 100%,0 100%)}
.sx-pane h1{position:absolute;left:1.5rem;top:1.2rem;margin:0;z-index:2;font:600 clamp(1.8rem,5vw,3rem)/1 var(--font-display);text-transform:uppercase;color:var(--vibe-chart-highlight);text-shadow:0 2px 12px var(--vibe-surface-bg)}
.sx-board{margin:1.2rem auto 0;max-width:60rem;padding:0 1rem 2rem}
.sx-row{display:grid;grid-template-columns:5rem 1fr 6rem;gap:1rem;align-items:baseline;padding:.8rem .4rem;border-bottom:1px solid var(--vibe-border);font-family:var(--font-mono)}
.sx-row.h{font-size:.7rem;letter-spacing:.2em;color:var(--vibe-action-fg);text-transform:uppercase}
.sx-row time{color:var(--vibe-chart-highlight);font-size:1.15rem}
.sx-row b{font:400 1.1rem var(--font-body);color:var(--vibe-window-fg)}.sx-row b small{display:block;font-style:italic;font-size:.85rem;color:var(--vibe-muted-fg);margin-top:.2rem}
.sx-row em{font-style:normal;text-align:right;font-size:.8rem;color:var(--vibe-muted-fg)}
.sx-tea{max-width:60rem;margin:0 auto 3rem;padding:0 1rem}
.sx-tea p{margin:0;padding:1.2rem 1.4rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:italic 400 1.15rem/1.6 var(--font-body);border-left:4px solid var(--vibe-quote-glow)}
`,
  body: () => `
<header class="sx-head"><b>Сибирь Экспресс</b><span>Поезд № 002 · Москва → Владивосток</span></header>
<div class="sx-win"><div class="sx-pane"><h1>Ночь, купе 7, окно налево</h1></div></div>
<section class="sx-board">
  <div class="sx-row h"><span>Time</span><span>Station</span><span>Stop</span></div>
  <div class="sx-row"><time>21:40</time><b>Ярославль<small>Chai from the provodnitsa's coal-fired titan</small></b><em>10 min</em></div>
  <div class="sx-row"><time>03:15</time><b>Пермь<small>Platform sellers with smoked omul and pelmeni</small></b><em>20 min</em></div>
  <div class="sx-row"><time>08:02</time><b>Екатеринбург<small>The Europe–Asia obelisk waves past the window</small></b><em>15 min</em></div>
  <div class="sx-row"><time>—</time><b>Байкал<small>Day five. The lake is a mirror the train follows for hours.</small></b><em>—</em></div>
</section>
<div class="sx-tea"><p>Свет в коридоре гасят в одиннадцать, но чай в подстаканнике не остывает до рассвета.</p></div>`,
  div: () => `
<div class="lf-sx" data-lookfeel-div="dark-country-russia">
<style>
.lf-sx{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-sx-h{display:flex;justify-content:space-between;padding:.7rem 1rem;background:var(--vibe-panel-bg);border-bottom:3px solid var(--vibe-action-fg)}
.lf-sx-h b{font:600 1.1rem var(--font-display);letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.lf-sx-h span{font:400 .72rem var(--font-mono);color:var(--vibe-muted-fg)}
.lf-sx-r{display:grid;grid-template-columns:3.6rem 1fr auto;gap:.6rem;padding:.55rem 1rem;border-bottom:1px solid var(--vibe-border);font-family:var(--font-mono);font-size:.78rem}
.lf-sx-r time{color:var(--vibe-chart-highlight)}.lf-sx-r em{font-style:normal;color:var(--vibe-muted-fg)}
</style>
<div class="lf-sx-h"><b>Сибирь Экспресс</b><span>№ 002</span></div>
<div class="lf-sx-r"><time>21:40</time><span>Ярославль</span><em>10 min</em></div><div class="lf-sx-r"><time>03:15</time><span>Пермь</span><em>20 min</em></div><div class="lf-sx-r"><time>08:02</time><span>Екатеринбург</span><em>15 min</em></div>
</div>`,
};
