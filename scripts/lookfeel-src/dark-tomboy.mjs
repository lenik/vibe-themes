/** Tomboy (Dark) — Floodlight League: a night-league fixtures board with scoreboard, table and match report. */
export default {
  fonts: "Oswald:wght@400;500;700&family=Inter:wght@400;500;600&family=Share+Tech+Mono",
  fontVars: `--font-display:"Oswald",Impact,sans-serif;--font-body:"Inter",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.fl{min-height:100vh;display:grid;grid-template-rows:auto auto 1fr auto}
.fl-top{display:flex;justify-content:space-between;align-items:center;padding:.9rem clamp(1rem,3vw,2.4rem);background:var(--vibe-panel-bg);border-bottom:2px solid var(--vibe-action-fg)}
.fl-top b{font:700 1.5rem var(--font-display);letter-spacing:.14em;text-transform:uppercase}
.fl-top b i{color:var(--vibe-quote-glow);font-style:normal}
.fl-top nav{display:flex;gap:1.2rem;font:500 .86rem var(--font-display);letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.fl-top nav a{color:inherit;text-decoration:none}
.fl-board{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:1rem;padding:2rem clamp(1rem,3vw,2.4rem);background:radial-gradient(ellipse at 50% -20%,color-mix(in srgb,var(--vibe-quote-glow) 30%,transparent),transparent 60%),var(--vibe-window-bg);border-bottom:1px solid var(--vibe-border)}
.fl-team{display:flex;align-items:center;gap:1rem}
.fl-team:last-child{flex-direction:row-reverse;text-align:right}
.fl-crest{width:4.4rem;height:4.4rem;display:grid;place-items:center;font:700 1.8rem var(--font-display);border-radius:50%;background:var(--vibe-selected-bg);border:3px solid var(--vibe-action-fg);color:var(--vibe-action-fg)}
.fl-team:last-child .fl-crest{border-color:var(--vibe-quote-glow);color:var(--vibe-quote-glow);background:var(--vibe-today-bg)}
.fl-team b{display:block;font:700 1.5rem/1 var(--font-display);text-transform:uppercase}
.fl-team small{font-size:.74rem;color:var(--vibe-muted-fg)}
.fl-score{text-align:center}
.fl-score output{display:block;font:400 clamp(2.6rem,7vw,4.6rem)/1 "Share Tech Mono",monospace;color:var(--vibe-chart-highlight);letter-spacing:.1em;text-shadow:0 0 1.4rem color-mix(in srgb,var(--vibe-quote-glow) 60%,transparent)}
.fl-score small{display:inline-block;margin-top:.4rem;padding:.15rem .6rem;border-radius:99px;font:600 .7rem var(--font-body);letter-spacing:.14em;background:var(--vibe-quote-glow);color:var(--vibe-surface-bg)}
.fl-main{display:grid;grid-template-columns:1fr 20rem;gap:1px;background:var(--vibe-border)}
.fl-report{padding:2rem clamp(1rem,3vw,2.4rem);background:var(--vibe-window-bg)}
.fl-report small{font:500 .76rem var(--font-display);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.fl-report h1{margin:.4rem 0 .8rem;font:700 clamp(1.8rem,4vw,2.8rem)/1.05 var(--font-display);text-transform:uppercase;color:var(--vibe-chart-highlight)}
.fl-report p{margin:0 0 1rem;max-width:40rem;line-height:1.7;color:var(--vibe-quote-text)}
.fl-report blockquote{margin:1.2rem 0 0;padding:.4rem 1rem;border-left:4px solid var(--vibe-quote-glow);font:500 1.2rem/1.4 var(--font-display);color:var(--vibe-window-fg)}
.fl-table{background:var(--vibe-card-bg);padding:1.4rem 1.2rem}
.fl-table h2{margin:0 0 .8rem;font:700 1rem var(--font-display);letter-spacing:.16em;text-transform:uppercase;color:var(--vibe-action-fg)}
.fl-table table{width:100%;border-collapse:collapse;font:400 .82rem "Share Tech Mono",monospace}
.fl-table th{text-align:left;font-weight:400;color:var(--vibe-muted-fg);padding:.3rem 0;border-bottom:1px solid var(--vibe-border)}
.fl-table td{padding:.5rem 0;border-bottom:1px solid var(--vibe-border);color:var(--vibe-quote-text)}
.fl-table tr:first-child td{color:var(--vibe-interval-fg);font-weight:700}
.fl-foot{padding:1rem clamp(1rem,3vw,2.4rem) 1.6rem;background:var(--vibe-panel-bg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;font-size:.74rem;color:var(--vibe-muted-fg)}
@media(max-width:820px){.fl-board{grid-template-columns:1fr;text-align:center}.fl-team,.fl-team:last-child{flex-direction:column;text-align:center}.fl-main{grid-template-columns:1fr}.fl-top nav{display:none}}
`,
  body: () => `
<div class="fl">
  <header class="fl-top"><b>Floodlight <i>League</i></b><nav aria-label="Primary"><a href="#live">Live</a><a href="#fixtures">Fixtures</a><a href="#table">Table</a><a href="#pitch">Pitches</a></nav></header>
  <section class="fl-board" id="live">
    <div class="fl-team"><div class="fl-crest">NR</div><div><b>North Row Rovers</b><small>Mixed 7s · Pitch 2</small></div></div>
    <div class="fl-score"><output>2 – 2</output><small>78' · UNDER LIGHTS</small></div>
    <div class="fl-team"><div class="fl-crest">CY</div><div><b>Canal Yard FC</b><small>Mixed 7s · Pitch 2</small></div></div>
  </section>
  <div class="fl-main">
    <article class="fl-report" id="fixtures">
      <small>Match report · Tuesday night</small>
      <h1>Late equaliser keeps Canal Yard in the hunt</h1>
      <p>Nobody had planned on a 78th-minute header from a centre-back who'd been playing in borrowed boots. The floodlights buzzed, the goalie swore politely, and the bench came off the line like a flock of startled geese.</p>
      <p>Rovers had led twice from set pieces. Yard answered with the sort of pressing you can only do after eight weeks of Thursday practice in the rain.</p>
      <blockquote>"We don't win pretty. We win loud." — Canal Yard captain, after the whistle</blockquote>
    </article>
    <aside class="fl-table" id="table">
      <h2>League table</h2>
      <table><thead><tr><th>#</th><th>Team</th><th>P</th><th>Pts</th></tr></thead>
      <tbody><tr><td>1</td><td>Gasworks United</td><td>9</td><td>22</td></tr><tr><td>2</td><td>North Row Rovers</td><td>9</td><td>18</td></tr><tr><td>3</td><td>Canal Yard FC</td><td>9</td><td>17</td></tr><tr><td>4</td><td>Tide Line SC</td><td>9</td><td>12</td></tr></tbody></table>
    </aside>
  </div>
  <footer class="fl-foot"><span>Floodlight League · night football, any gender, any footwear</span><span>Kit sponsors · Refs wanted · Safe-walk home</span></footer>
</div>`,
  div: () => `
<div class="lf-fl" data-lookfeel-div="dark-tomboy">
<style>
.lf-fl{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-fl-t{padding:.6rem 1rem;background:var(--vibe-panel-bg);border-bottom:2px solid var(--vibe-action-fg);font:700 1.1rem var(--font-display);letter-spacing:.14em;text-transform:uppercase}
.lf-fl-t i{color:var(--vibe-quote-glow);font-style:normal}
.lf-fl-s{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:.6rem;padding:1.1rem 1rem;text-align:center;background:radial-gradient(ellipse at 50% -20%,color-mix(in srgb,var(--vibe-quote-glow) 30%,transparent),transparent 65%)}
.lf-fl-s b{font:700 .95rem var(--font-display);text-transform:uppercase}
.lf-fl-s output{font:400 2.2rem "Share Tech Mono",monospace;color:var(--vibe-chart-highlight);letter-spacing:.08em}
.lf-fl-s small{display:block;font-size:.58rem;letter-spacing:.14em;color:var(--vibe-quote-glow)}
</style>
  <div class="lf-fl-t">Floodlight <i>League</i></div>
  <div class="lf-fl-s"><b>North Row Rovers</b><div><output>2 – 2</output><small>78' · UNDER LIGHTS</small></div><b>Canal Yard FC</b></div>
</div>`,
};
