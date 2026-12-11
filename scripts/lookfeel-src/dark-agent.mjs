/** Agent (Dark) — NIGHTDESK: an operations console with status grid, event stream and chrome-trim panels. */
export default {
  fonts: "Chakra+Petch:wght@400;500;600;700&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500",
  fontVars: `--font-display:"Chakra Petch",system-ui,sans-serif;--font-body:"Inter",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.nd{min-height:100vh;display:grid;grid-template-rows:auto 1fr auto}
.nd-top{display:grid;grid-template-columns:auto 1fr auto;gap:1.6rem;align-items:center;padding:.7rem 1.2rem;background:var(--vibe-panel-bg);border-bottom:1px solid var(--vibe-border)}
.nd-top b{font:700 1.05rem var(--font-display);letter-spacing:.3em;color:var(--vibe-chart-highlight)}
.nd-top nav{display:flex;gap:1.2rem;font:500 .78rem var(--font-display);letter-spacing:.14em;text-transform:uppercase}
.nd-top nav a{color:var(--vibe-weekday-header);text-decoration:none;padding:.3rem 0;border-bottom:2px solid transparent}
.nd-top nav a[aria-current]{color:var(--vibe-chart-highlight);border-color:var(--vibe-action-fg)}
.nd-top time{font:400 .78rem "JetBrains Mono",monospace;color:var(--vibe-muted-fg)}
.nd-body{display:grid;grid-template-columns:minmax(0,1fr) 22rem;gap:1px;background:var(--vibe-border)}
.nd-grid{background:var(--vibe-window-bg);padding:1.2rem;display:grid;grid-template-columns:repeat(4,1fr);gap:.8rem;align-content:start}
.nd-head{grid-column:1/-1;padding:.4rem 0 .8rem}
.nd-head h1{margin:0;font:700 1.6rem var(--font-display);letter-spacing:.04em;color:var(--vibe-chart-highlight)}
.nd-head p{margin:.3rem 0 0;font-size:.88rem;color:var(--vibe-muted-fg)}
.nd-tile{padding:.9rem 1rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-top:2px solid var(--c)}
.nd-tile small{display:block;font:500 .64rem "JetBrains Mono",monospace;letter-spacing:.16em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.nd-tile b{display:block;margin:.3rem 0;font:600 1.6rem var(--font-display);color:var(--vibe-window-fg)}
.nd-tile span{font:400 .72rem "JetBrains Mono",monospace;color:var(--c)}
.nd-wide{grid-column:span 2}
.nd-map{grid-column:1/-1;position:relative;height:11rem;border:1px solid var(--vibe-border);background:linear-gradient(var(--vibe-border) 1px,transparent 1px) 0 0/2.4rem 2.4rem,linear-gradient(90deg,var(--vibe-border) 1px,transparent 1px) 0 0/2.4rem 2.4rem,var(--vibe-prompt-bg);overflow:hidden}
.nd-pt{position:absolute;width:.7rem;height:.7rem;border-radius:50%;background:var(--vibe-chart-highlight);box-shadow:0 0 0 .3rem color-mix(in srgb,var(--vibe-action-fg) 30%,transparent),0 0 1rem var(--vibe-quote-glow)}
.nd-map i{position:absolute;left:0;right:0;top:50%;height:1px;background:linear-gradient(90deg,transparent,var(--vibe-quote-glow),transparent)}
.nd-log{background:var(--vibe-window-bg);padding:1.2rem;font:400 .76rem/1.5 "JetBrains Mono",monospace}
.nd-log h2{margin:0 0 .8rem;font:600 .74rem var(--font-display);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.nd-ev{display:grid;grid-template-columns:3.6rem 1fr;gap:.6rem;padding:.55rem 0;border-bottom:1px solid var(--vibe-border);color:var(--vibe-quote-text)}
.nd-ev time{color:var(--vibe-muted-fg)}
.nd-ev b{font-weight:500;color:var(--vibe-chart-highlight)}
.nd-ev.warn b{color:var(--vibe-quote-glow)}
.nd-foot{padding:.6rem 1.2rem;background:var(--vibe-panel-bg);border-top:1px solid var(--vibe-border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;font:400 .68rem "JetBrains Mono",monospace;color:var(--vibe-muted-fg)}
@media(max-width:900px){.nd-body{grid-template-columns:1fr}.nd-grid{grid-template-columns:1fr 1fr}.nd-top{grid-template-columns:1fr}.nd-top nav{flex-wrap:wrap}}
`,
  body: () => `
<div class="nd">
  <header class="nd-top"><b>NIGHTDESK</b><nav aria-label="Primary"><a href="#board" aria-current="page">Board</a><a href="#assets">Assets</a><a href="#routes">Routes</a><a href="#archive">Archive</a></nav><time>02:14:09Z · SHIFT B</time></header>
  <div class="nd-body">
    <main class="nd-grid" id="board">
      <div class="nd-head"><h1>Overnight watch</h1><p>Quiet board. Three items need an owner before the 06:00 handoff.</p></div>
      <div class="nd-tile" style="--c:var(--vibe-chart-highlight)"><small>Assets online</small><b>128</b><span>▲ 2 since 00:00</span></div>
      <div class="nd-tile" style="--c:var(--vibe-quote-glow)"><small>Open tickets</small><b>03</b><span>owner required</span></div>
      <div class="nd-tile nd-wide" style="--c:var(--vibe-action-fg)"><small>Handoff</small><b>06:00 · Shift C</b><span>brief ready · 11 items</span></div>
      <div class="nd-map" id="assets" aria-hidden="true"><i></i><span class="nd-pt" style="left:18%;top:30%"></span><span class="nd-pt" style="left:44%;top:62%"></span><span class="nd-pt" style="left:67%;top:38%"></span><span class="nd-pt" style="left:84%;top:70%"></span></div>
    </main>
    <aside class="nd-log" id="routes">
      <h2>Event stream</h2>
      <div class="nd-ev"><time>02:11</time><div><b>ROUTE-4</b> courier checkpoint reached, no deviation</div></div>
      <div class="nd-ev warn"><time>01:58</time><div><b>RELAY-9</b> latency above threshold, failover armed</div></div>
      <div class="nd-ev"><time>01:42</time><div><b>DESK</b> shift B acknowledged brief 26-0417</div></div>
      <div class="nd-ev"><time>01:15</time><div><b>VAULT</b> access window closed on schedule</div></div>
    </aside>
  </div>
  <footer class="nd-foot" id="archive"><span>NIGHTDESK · internal · session 0x7F2A</span><span>Policy · Audit trail · Sign out</span></footer>
</div>`,
  div: () => `
<div class="lf-nd" data-lookfeel-div="dark-agent">
<style>
.lf-nd{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-nd-t{display:flex;justify-content:space-between;padding:.6rem 1rem;background:var(--vibe-panel-bg);border-bottom:1px solid var(--vibe-border);font:700 .9rem var(--font-display);letter-spacing:.3em;color:var(--vibe-chart-highlight)}
.lf-nd-t span{font:400 .64rem "JetBrains Mono",monospace;letter-spacing:.04em;color:var(--vibe-muted-fg);align-self:center}
.lf-nd-g{display:grid;grid-template-columns:repeat(3,1fr);gap:.6rem;padding:.8rem 1rem}
.lf-nd-g div{padding:.6rem .7rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-top:2px solid var(--vibe-action-fg);font:500 .56rem "JetBrains Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lf-nd-g b{display:block;font:600 1.3rem var(--font-display);letter-spacing:0;color:var(--vibe-window-fg)}
.lf-nd-e{padding:0 1rem .8rem;font:400 .68rem "JetBrains Mono",monospace;color:var(--vibe-quote-text)}
.lf-nd-e div{padding:.3rem 0;border-bottom:1px solid var(--vibe-border)}.lf-nd-e b{font-weight:500;color:var(--vibe-chart-highlight)}
</style>
  <div class="lf-nd-t">NIGHTDESK<span>02:14:09Z · SHIFT B</span></div>
  <div class="lf-nd-g"><div>Assets online<b>128</b></div><div>Open tickets<b>03</b></div><div>Handoff<b>06:00</b></div></div>
  <div class="lf-nd-e"><div><b>RELAY-9</b> latency above threshold, failover armed</div><div><b>DESK</b> shift B acknowledged brief 26-0417</div></div>
</div>`,
};
