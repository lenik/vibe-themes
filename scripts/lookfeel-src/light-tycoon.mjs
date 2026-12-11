/** Tycoon (Light) — Brassmoor & Sons: a family merchant bank's annual-letter site with ledger tables and a brass seal. */
export default {
  fonts: "Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Libre+Franklin:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500",
  fontVars: `--font-display:"Libre Caslon Text",Georgia,serif;--font-body:"Libre Franklin",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.bm{max-width:64rem;margin:0 auto;padding:0 clamp(1rem,4vw,2.4rem) 3rem}
.bm-top{display:flex;justify-content:space-between;align-items:center;padding:1.4rem 0;border-bottom:1px solid var(--vibe-window-fg)}
.bm-brand{display:flex;align-items:center;gap:1rem}
.bm-seal{width:3.2rem;height:3.2rem;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,var(--vibe-quote-glow),var(--vibe-action-fg));color:var(--vibe-prompt-bg);font:700 1.2rem var(--font-display);box-shadow:0 0 0 3px var(--vibe-window-bg),0 0 0 4px var(--vibe-action-fg)}
.bm-brand b{display:block;font:700 1.5rem/1 var(--font-display);letter-spacing:.02em}
.bm-brand small{font-size:.68rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.bm-top nav{display:flex;gap:1.6rem;font-size:.8rem;font-weight:500;letter-spacing:.06em;text-transform:uppercase}
.bm-top nav a{color:var(--vibe-weekday-header);text-decoration:none}
.bm-ticker{display:flex;gap:2rem;padding:.55rem 0;border-bottom:3px double var(--vibe-border);font:400 .78rem "IBM Plex Mono",monospace;color:var(--vibe-muted-fg);overflow:hidden;white-space:nowrap}
.bm-ticker b{color:var(--vibe-window-fg);font-weight:500}.bm-ticker i{font-style:normal;color:var(--vibe-action-fg)}
.bm-letter{display:grid;grid-template-columns:1fr 17rem;gap:3rem;padding:3rem 0 2rem}
.bm-letter small{font-size:.72rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-action-fg);font-weight:600}
.bm-letter h1{margin:.6rem 0 1.2rem;font:700 clamp(2.2rem,5vw,3.6rem)/1.08 var(--font-display)}
.bm-letter p{margin:0 0 1rem;font:400 1.08rem/1.75 var(--font-display);color:var(--vibe-quote-text)}
.bm-letter p:first-of-type::first-letter{float:left;font:700 3.6rem/.82 var(--font-display);padding:.3rem .5rem 0 0;color:var(--vibe-action-fg)}
.bm-sig{font:italic 400 1.1rem var(--font-display);color:var(--vibe-chart-highlight)}
.bm-side{border-left:1px solid var(--vibe-border);padding-left:1.6rem}
.bm-side h2{margin:0 0 1rem;font:700 .76rem var(--font-body);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.bm-stat{padding:.9rem 0;border-bottom:1px solid var(--vibe-border)}
.bm-stat b{display:block;font:700 2.2rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.bm-stat span{font-size:.8rem;color:var(--vibe-muted-fg)}
.bm-ledger{margin-top:1rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-window-fg)}
.bm-ledger h2{margin:0;padding:.8rem 1.2rem;background:var(--vibe-quote-bg);border-bottom:1px solid var(--vibe-window-fg);font:700 1.1rem var(--font-display)}
.bm-ledger table{width:100%;border-collapse:collapse;font:400 .86rem "IBM Plex Mono",monospace}
.bm-ledger th,.bm-ledger td{padding:.65rem 1.2rem;text-align:right;border-bottom:1px solid var(--vibe-border)}
.bm-ledger th:first-child,.bm-ledger td:first-child{text-align:left;font-family:var(--font-body)}
.bm-ledger th{font-size:.68rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg);font-weight:500}
.bm-ledger tr.tot td{font-weight:500;background:var(--vibe-selected-bg);border-top:2px solid var(--vibe-window-fg)}
.bm-foot{margin-top:2rem;padding-top:1rem;border-top:1px solid var(--vibe-window-fg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;font-size:.74rem;color:var(--vibe-muted-fg)}
@media(max-width:780px){.bm-letter{grid-template-columns:1fr}.bm-side{border-left:0;padding-left:0}.bm-top nav{display:none}}
`,
  body: () => `
<div class="bm">
  <header class="bm-top">
    <div class="bm-brand"><div class="bm-seal">B</div><div><b>Brassmoor &amp; Sons</b><small>merchant bankers · since 1891</small></div></div>
    <nav aria-label="Primary"><a href="#letter">Annual letter</a><a href="#ledger">Ledger</a><a href="#partners">Partners</a><a href="#reach">Correspondence</a></nav>
  </header>
  <div class="bm-ticker"><span><b>BRM</b> 412.60 <i>▲ 1.4%</i></span><span><b>Gilt 10y</b> 3.91</span><span><b>Brent</b> 78.20 <i>▲ 0.6%</i></span><span><b>Cable</b> 1.2740</span><span>Market close · London</span></div>
  <section class="bm-letter" id="letter">
    <article>
      <small>Annual letter to partners · 2026</small>
      <h1>Patient capital builds the longest bridges</h1>
      <p>It was a year in which most of our clients asked us to be clever, and a few asked us to be patient. We were pleased to oblige the latter. The harbour concession we financed in March now carries a third more freight than projected, and our partners have been quietly paid for waiting.</p>
      <p>We do not chase the quarter. We keep the books in brass-bound volumes and the promises in the same ink. Next year's work is a rail depot, two shipyards, and — if the committee will indulge me — a modest library for the apprentices.</p>
      <div class="bm-sig">— Edmund Brassmoor, Senior Partner</div>
    </article>
    <aside class="bm-side" id="partners"><h2>The year in figures</h2>
      <div class="bm-stat"><b>£2.4bn</b><span>capital deployed in infrastructure</span></div>
      <div class="bm-stat"><b>11.8%</b><span>net return to partners</span></div>
      <div class="bm-stat"><b>0</b><span>covenants waived under pressure</span></div>
    </aside>
  </section>
  <section class="bm-ledger" id="ledger">
    <h2>Condensed ledger · year ended 31 December</h2>
    <table><thead><tr><th>Account</th><th>2025</th><th>2026</th><th>Change</th></tr></thead><tbody>
      <tr><td>Advisory fees</td><td>41.2</td><td>46.9</td><td>+13.8%</td></tr>
      <tr><td>Infrastructure notes</td><td>118.5</td><td>131.0</td><td>+10.5%</td></tr>
      <tr><td>Operating costs</td><td>(39.0)</td><td>(41.3)</td><td>+5.9%</td></tr>
      <tr class="tot"><td>Net to partners</td><td>120.7</td><td>136.6</td><td>+13.2%</td></tr>
    </tbody></table>
  </section>
  <footer class="bm-foot" id="reach"><span>Brassmoor &amp; Sons · 14 Threadneedle Court · by appointment only</span><span>Regulatory notices · Privacy · Careers</span></footer>
</div>`,
  div: () => `
<div class="lf-bm" data-lookfeel-div="light-tycoon">
<style>
.lf-bm{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1rem 1.2rem}
.lf-bm-t{display:flex;align-items:center;gap:.7rem;padding-bottom:.7rem;border-bottom:1px solid var(--vibe-window-fg)}
.lf-bm-t i{width:2rem;height:2rem;border-radius:50%;display:grid;place-items:center;font:700 .9rem var(--font-display);font-style:normal;background:radial-gradient(circle at 35% 30%,var(--vibe-quote-glow),var(--vibe-action-fg));color:var(--vibe-prompt-bg)}
.lf-bm-t b{font:700 1.1rem var(--font-display)}
.lf-bm table{width:100%;margin-top:.7rem;border-collapse:collapse;font:400 .78rem "IBM Plex Mono",monospace}
.lf-bm td{padding:.45rem 0;text-align:right;border-bottom:1px solid var(--vibe-border)}.lf-bm td:first-child{text-align:left;font-family:var(--font-body)}
.lf-bm tr:last-child td{background:var(--vibe-selected-bg);font-weight:500;border-top:2px solid var(--vibe-window-fg)}
</style>
  <div class="lf-bm-t"><i>B</i><b>Brassmoor &amp; Sons</b></div>
  <table><tr><td>Advisory fees</td><td>41.2</td><td>46.9</td></tr><tr><td>Infrastructure notes</td><td>118.5</td><td>131.0</td></tr><tr><td>Net to partners</td><td>120.7</td><td>136.6</td></tr></table>
</div>`,
};
