/** Grape (Light) — family vineyard tasting room with harvest countdown. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Spectral:ital,wght@0,400;0,600;0,700;1,400&family=Albert+Sans:wght@300;400;500;600",
  fontVars: `--font-display:"Spectral",Georgia,serif;--font-body:"Albert Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:400 15.5px/1.65 var(--font-body)}
.gv-top{display:flex;justify-content:space-between;align-items:center;padding:1.1rem clamp(1.2rem,4vw,3.5rem);gap:1rem;flex-wrap:wrap}
.gv-top b{font:italic 600 1.55rem var(--font-display);color:var(--vibe-chart-highlight)}
.gv-top b small{font:500 .66rem var(--font-body);letter-spacing:.24em;text-transform:uppercase;font-style:normal;color:var(--vibe-interval-fg);margin-left:.7rem}
.gv-top nav{display:flex;gap:1.5rem;font-size:.86rem;font-weight:500}
.gv-top a{color:var(--vibe-window-fg);text-decoration:none}
.gv-hero{position:relative;min-height:32rem;display:flex;align-items:flex-end;padding:clamp(1.4rem,5vw,4rem);background:linear-gradient(180deg,var(--vibe-quote-bg) 0,var(--vibe-quote-bg) 38%,var(--vibe-interval-bg) 38%);overflow:hidden}
.gv-rows{position:absolute;inset:38% 0 0 0;background:repeating-linear-gradient(100deg,transparent 0 3.2rem,var(--vibe-interval-fg) 3.2rem calc(3.2rem + 2px));opacity:.35;transform:perspective(30rem) rotateX(24deg);transform-origin:bottom}
.gv-sun{position:absolute;right:14%;top:8%;width:6rem;height:6rem;border-radius:50%;background:var(--vibe-quote-glow);opacity:.45}
.gv-bunch{position:absolute;right:8%;bottom:14%;display:grid;grid-template-columns:repeat(4,1.6rem);gap:2px;transform:rotate(-8deg)}
.gv-bunch i{width:1.6rem;height:1.6rem;border-radius:50%;background:var(--vibe-action-fg);opacity:.9;box-shadow:inset -.3rem -.3rem .5rem -.2rem var(--vibe-chart-highlight)}
.gv-bunch i:nth-child(1),.gv-bunch i:nth-child(4){visibility:hidden}
.gv-bunch i:nth-child(n+9){grid-column:auto}
.gv-card{position:relative;max-width:30rem;padding:1.8rem 2rem;background:var(--vibe-surface-bg);border:1px solid var(--vibe-border)}
.gv-card small{font-size:.68rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-interval-fg);font-weight:600}
.gv-card h1{margin:.5rem 0;font:italic 600 clamp(2rem,4.6vw,3.2rem)/1.08 var(--font-display);color:var(--vibe-chart-highlight)}
.gv-card p{margin:0 0 1.2rem;color:var(--vibe-muted-fg)}
.gv-card a{display:inline-block;padding:.7rem 1.4rem;background:var(--vibe-action-fg);color:var(--vibe-surface-bg);text-decoration:none;font-weight:600;font-size:.86rem}
.gv-flight{padding:3rem clamp(1.2rem,4vw,3.5rem)}
.gv-flight h2{margin:0 0 1.2rem;font:italic 600 1.7rem var(--font-display);color:var(--vibe-chart-highlight)}
.gv-tab{width:100%;border-collapse:collapse;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.gv-tab th{text-align:left;padding:.7rem 1rem;font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-interval-fg);background:var(--vibe-interval-bg);font-weight:600}
.gv-tab td{padding:.9rem 1rem;border-top:1px solid var(--vibe-border)}
.gv-tab td:first-child{font:600 1.1rem var(--font-display)}
.gv-tab td:last-child{color:var(--vibe-action-fg);font-weight:600;text-align:right}
.gv-harv{margin:0 clamp(1.2rem,4vw,3.5rem) 2.4rem;display:grid;grid-template-columns:auto 1fr;gap:1.5rem;align-items:center;padding:1.4rem 1.8rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border-left:5px solid var(--vibe-quote-glow)}
.gv-harv b{font:italic 600 3rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.gv-foot{padding:0 clamp(1.2rem,4vw,3.5rem) 2rem;font-size:.78rem;color:var(--vibe-muted-fg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem}
@media(max-width:760px){.gv-hero{min-height:26rem}.gv-bunch{display:none}.gv-harv{grid-template-columns:1fr}}
`,
  body: () => `
<main>
  <header class="gv-top"><b>Domaine Violette<small>tasting room</small></b><nav aria-label="Primary"><a href="#">Wines</a><a href="#flight">Tastings</a><a href="#">Club</a><a href="#">Visit</a></nav></header>
  <section class="gv-hero">
    <div class="gv-rows"></div><div class="gv-sun"></div>
    <div class="gv-bunch" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="gv-card">
      <small>Family vineyard · fourth harvest</small>
      <h1>Taste the hillside, one glass at a time.</h1>
      <p>Pinot noir, riesling and a stubborn little block of old-vine zinfandel. Sit on the terrace; we'll bring the cheese.</p>
      <a href="#flight">Reserve a tasting</a>
    </div>
  </section>
  <section class="gv-flight" id="flight">
    <h2>The Saturday flight</h2>
    <table class="gv-tab">
      <thead><tr><th>Wine</th><th>Tasting note</th><th>Bottle</th></tr></thead>
      <tbody>
        <tr><td>Riesling, 2023</td><td>Lime peel, wet slate, a light petrol edge</td><td>$28</td></tr>
        <tr><td>Rosé of Pinot</td><td>Strawberry, white pepper, evening chill</td><td>$26</td></tr>
        <tr><td>Pinot noir, Block 4</td><td>Black cherry, forest floor, quiet tannin</td><td>$48</td></tr>
        <tr><td>Old-vine Zin</td><td>Plum jam, cocoa, a warm, dusty finish</td><td>$54</td></tr>
      </tbody>
    </table>
  </section>
  <div class="gv-harv"><b>19 days</b><span>until the first pick. Volunteers are welcome at dawn — lunch is included, gloves are lent, stained fingers are free.</span></div>
  <footer class="gv-foot"><span>Domaine Violette · Ridge Road · open Thu – Sun</span><span>Club members: first pour, first pick</span></footer>
</main>`,
  div: () => `
<div class="lf-gv" data-lookfeel-div="light-grape">
<style>
.lf-gv{font:14px/1.55 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-gv-t{display:flex;justify-content:space-between;align-items:baseline;padding:.7rem 1rem}
.lf-gv-t b{font:italic 600 1.2rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-gv-t span{font-size:.62rem;letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-interval-fg);font-weight:600}
.lf-gv-h{position:relative;margin:0 1rem;padding:1.2rem;background:linear-gradient(180deg,var(--vibe-quote-bg) 40%,var(--vibe-interval-bg) 40%)}
.lf-gv-h div{max-width:17rem;padding:.8rem 1rem;background:var(--vibe-surface-bg);border:1px solid var(--vibe-border)}
.lf-gv-h b{display:block;font:italic 600 1.2rem/1.15 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-gv-h span{font-size:.74rem;color:var(--vibe-muted-fg)}
.lf-gv-f{display:flex;justify-content:space-between;margin:.7rem 1rem 1rem;padding:.6rem .9rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border-left:4px solid var(--vibe-quote-glow);font-size:.78rem}
.lf-gv-f b{font:italic 600 1.2rem var(--font-display);color:var(--vibe-chart-highlight)}
</style>
  <div class="lf-gv-t"><b>Domaine Violette</b><span>tasting room</span></div>
  <div class="lf-gv-h"><div><b>Taste the hillside, one glass at a time.</b><span>Pinot · riesling · old-vine zin</span></div></div>
  <div class="lf-gv-f"><span>First pick, volunteers welcome</span><b>19 days</b></div>
</div>`,
};
