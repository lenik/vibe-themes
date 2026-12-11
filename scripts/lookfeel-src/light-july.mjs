/** July (Light) — Greek island summer: Piraeus ferry board, whitewashed island cards, taverna day sheet. */
export default {
  fonts: "Playfair+Display:ital,wght@0,500;0,700;1,500&family=Jost:wght@300;400;500;600",
  fontVars: `--font-display:"Playfair Display",Georgia,serif;--font-body:"Jost",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.gr-top{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1rem clamp(1rem,4vw,3rem);background:var(--vibe-window-bg)}
.gr-top b{font:italic 700 1.5rem var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:.02em}
.gr-top nav{display:flex;gap:1.3rem;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;font-weight:500}.gr-top a{color:var(--vibe-muted-fg);text-decoration:none}
.gr-sea{position:relative;overflow:hidden;min-height:min(60vh,28rem);display:flex;align-items:flex-end;padding:clamp(1.4rem,5vw,3.6rem);background:linear-gradient(180deg,var(--vibe-prompt-bg) 0,var(--vibe-interval-bg) 62%,var(--vibe-action-fg) 62%,var(--vibe-chart-highlight))}
.gr-town{position:absolute;right:6%;bottom:38%;display:flex;align-items:flex-end;gap:.15rem}
.gr-town i{display:block;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.gr-town i:nth-child(1){width:4rem;height:3rem}.gr-town i:nth-child(2){width:3rem;height:4.4rem;position:relative}
.gr-town i:nth-child(2)::before{content:"";position:absolute;left:0;right:0;top:-1.5rem;height:1.5rem;background:var(--vibe-action-fg);border-radius:3rem 3rem 0 0}
.gr-town i:nth-child(3){width:5rem;height:2.3rem}.gr-town i:nth-child(4){width:3.2rem;height:3.6rem}
.gr-sea::after{content:"";position:absolute;left:0;right:0;bottom:0;height:38%;background:repeating-linear-gradient(0deg,transparent 0 1.2rem,color-mix(in srgb,var(--vibe-quote-text) 22%,transparent) 1.2rem 1.3rem)}
.gr-sea div{position:relative;z-index:1;padding:1.2rem 1.5rem;background:var(--vibe-card-bg);max-width:30rem;border-left:6px solid var(--vibe-action-fg)}
.gr-sea small{font-size:.7rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg);font-weight:600}
.gr-sea h1{margin:.3rem 0 .5rem;font:italic 700 clamp(2.2rem,6vw,4rem)/1 var(--font-display)}
.gr-sea p{margin:0;line-height:1.65;color:var(--vibe-muted-fg)}
.gr-board{padding:2.2rem clamp(1rem,4vw,3rem)}
.gr-board h2,.gr-isles h2{margin:0 0 1rem;font:italic 500 1.6rem var(--font-display);color:var(--vibe-chart-highlight)}
.gr-table{width:100%;border-collapse:collapse;font-size:.88rem}
.gr-table th{padding:.6rem .8rem;text-align:left;background:var(--vibe-chart-highlight);color:var(--vibe-window-bg);font-weight:500;font-size:.68rem;letter-spacing:.18em;text-transform:uppercase}
.gr-table td{padding:.8rem;border-bottom:1px solid var(--vibe-border);background:var(--vibe-card-bg)}
.gr-table td:first-child{font:700 1.15rem var(--font-display);width:5.4rem}
.gr-table .ok{color:var(--vibe-action-fg);font-weight:600}.gr-table .late{color:var(--vibe-muted-fg);font-style:italic}
.gr-isles{padding:0 clamp(1rem,4vw,3rem) 3rem}
.gr-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:.8rem}
.gr-cards article{padding:1rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-bottom:6px solid var(--vibe-action-fg)}
.gr-cards article:nth-child(even){border-bottom-color:var(--vibe-chart-highlight)}
.gr-cards em{font-style:normal;font-size:.66rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.gr-cards b{display:block;margin:.3rem 0;font:italic 700 1.4rem var(--font-display)}
.gr-cards span{font-size:.82rem;line-height:1.55;color:var(--vibe-muted-fg)}
.gr-foot{padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.76rem;color:var(--vibe-muted-fg)}
@media(max-width:820px){.gr-cards{grid-template-columns:1fr 1fr}.gr-town{display:none}}@media(max-width:520px){.gr-cards{grid-template-columns:1fr}}
`,
  body: () => `
<main>
  <header class="gr-top"><b>Aegean Days</b><nav aria-label="Primary"><a href="#board">Ferries</a><a href="#isles">Islands</a><a href="#isles">Tavernas</a></nav></header>
  <section class="gr-sea">
    <div class="gr-town"><i></i><i></i><i></i><i></i></div>
    <div><small>Cyclades · July</small><h1>Whitewash,<br>blue, repeat.</h1><p>Take the 07:25 from Piraeus, drop the schedule once you land. Four islands, one cardigan, many afternoons that end in watermelon.</p></div>
  </section>
  <section class="gr-board" id="board">
    <h2>Departures · Piraeus</h2>
    <table class="gr-table">
      <thead><tr><th>Time</th><th>To</th><th>Vessel</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td>07:25</td><td>Paros · Naxos</td><td>Blue Star Delos</td><td class="ok">On time</td></tr>
        <tr><td>08:00</td><td>Milos</td><td>SeaJet 2</td><td class="ok">Boarding</td></tr>
        <tr><td>10:40</td><td>Santorini</td><td>Fast Ferry</td><td class="late">Meltemi · +25 min</td></tr>
        <tr><td>17:15</td><td>Sifnos</td><td>Aegean Spirit</td><td class="ok">On time</td></tr>
      </tbody>
    </table>
  </section>
  <section class="gr-isles" id="isles">
    <h2>Four islands, four moods</h2>
    <div class="gr-cards">
      <article><em>Paros</em><b>Naoussa harbour</b><span>Grilled octopus on the quay at six; the fishing boats come home.</span></article>
      <article><em>Naxos</em><b>Portara at noon</b><span>Climb the marble gate for the long view over Chora's alleys.</span></article>
      <article><em>Milos</em><b>Sarakiniko</b><span>White volcanic rock, blue water, no shade — bring a hat.</span></article>
      <article><em>Sifnos</em><b>Pottery &amp; chickpeas</b><span>Revithada baked overnight in clay. Order it the day before.</span></article>
    </div>
  </section>
  <footer class="gr-foot">Book decks early in July · the meltemi can delay fast ferries · sunset at 20:40</footer>
</main>`,
  div: () => `
<div class="lf-gr" data-lookfeel-div="light-july">
<style>
.lf-gr{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-gr-h{display:flex;justify-content:space-between;align-items:center;padding:.7rem 1rem}
.lf-gr-h b{font:italic 700 1.1rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-gr-h span{font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lf-gr-s{padding:1.6rem 1rem .8rem;background:linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-interval-bg) 62%,var(--vibe-action-fg) 62%,var(--vibe-chart-highlight))}
.lf-gr-s div{display:inline-block;padding:.7rem 1rem;background:var(--vibe-card-bg);border-left:5px solid var(--vibe-action-fg)}
.lf-gr-s b{font:italic 700 1.6rem/1 var(--font-display)}
.lf-gr-t{width:100%;border-collapse:collapse;font-size:.76rem}
.lf-gr-t td{padding:.5rem 1rem;border-bottom:1px solid var(--vibe-border);background:var(--vibe-card-bg)}
.lf-gr-t td:first-child{font:700 .95rem var(--font-display);width:4.2rem}.lf-gr-t td:last-child{text-align:right;color:var(--vibe-action-fg);font-weight:600}
</style>
  <div class="lf-gr-h"><b>Aegean Days</b><span>Piraeus · departures</span></div>
  <div class="lf-gr-s"><div><b>Whitewash, blue, repeat.</b></div></div>
  <table class="lf-gr-t"><tr><td>07:25</td><td>Paros · Naxos</td><td>On time</td></tr><tr><td>08:00</td><td>Milos</td><td>Boarding</td></tr><tr><td>10:40</td><td>Santorini</td><td>+25 min</td></tr></table>
</div>`,
};
