/** Greece (Light) — Alas Tis Thalassas: Cycladic sea-salt & sailing log, whitewashed stair-step layout. */
export default {
  fonts: "Gloock&family=Figtree:wght@300;400;500;700",
  fontVars: `--font-display:"Gloock",Georgia,serif;--font-body:"Figtree",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.as-sea{position:relative;padding:2rem clamp(1rem,5vw,4rem) 0;background:linear-gradient(180deg,var(--vibe-interval-bg),var(--vibe-window-bg) 75%)}
.as-top{display:flex;justify-content:space-between;align-items:baseline;font-size:.74rem;letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.as-top b{font:400 1.5rem var(--font-display);letter-spacing:0;text-transform:none;color:var(--vibe-interval-fg)}
.as-hero{display:grid;grid-template-columns:1.2fr 1fr;gap:2rem;align-items:end;padding:3rem 0 0}
.as-hero h1{margin:0;font:400 clamp(2.8rem,8vw,6rem)/.95 var(--font-display);color:var(--vibe-chart-highlight)}
.as-hero h1 span{display:block;color:var(--vibe-interval-fg)}
.as-hero p{margin:0 0 1rem;line-height:1.8;color:var(--vibe-muted-fg);max-width:24rem}
.as-stairs{display:flex;align-items:flex-end;margin-top:2rem}
.as-step{flex:1;border:1px solid var(--vibe-border);border-bottom:0;background:var(--vibe-surface-bg);position:relative}
.as-step:nth-child(1){height:3rem}.as-step:nth-child(2){height:5rem}.as-step:nth-child(3){height:7.4rem}.as-step:nth-child(4){height:4.2rem}.as-step:nth-child(5){height:6rem}.as-step:nth-child(6){height:2.6rem}
.as-step:nth-child(3)::before{content:"";position:absolute;left:50%;top:-1.6rem;width:2.6rem;height:1.6rem;margin-left:-1.3rem;border-radius:2.6rem 2.6rem 0 0;background:var(--vibe-interval-fg)}
.as-step:nth-child(5)::before{content:"";position:absolute;left:50%;top:1rem;width:1.4rem;height:2rem;margin-left:-.7rem;border-radius:1.4rem 1.4rem 0 0;background:var(--vibe-interval-fg);opacity:.85}
.as-step:nth-child(2)::before{content:"";position:absolute;left:20%;top:1rem;width:1rem;height:1.4rem;background:var(--vibe-interval-fg);opacity:.85}
.as-log{max-width:60rem;margin:3rem auto;padding:0 1.2rem;display:grid;grid-template-columns:repeat(3,1fr);gap:0}
.as-log article{padding:1.5rem 1.4rem;border:1px solid var(--vibe-border);margin:-.5px;background:var(--vibe-card-bg)}
.as-log small{font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg)}
.as-log b{display:block;margin:.5rem 0;font:400 1.5rem/1.15 var(--font-display);color:var(--vibe-window-fg)}
.as-log p{margin:0;font-size:.9rem;line-height:1.75;color:var(--vibe-muted-fg)}
.as-wind{padding:1.4rem 1.6rem;text-align:center;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:400 1.35rem/1.6 var(--font-display)}
@media(max-width:720px){.as-hero,.as-log{grid-template-columns:1fr}}
`,
  body: () => `
<header class="as-sea">
  <div class="as-top"><b>Άλας της Θάλασσας</b><span>Naxos · Κυκλάδες · Μελτέμι 5 Bf</span></div>
  <div class="as-hero"><h1>Αλάτι,<span>φως, πανιά</span></h1><p>A salt-pan, two sailing boats, and a log kept every day since 1978. We sell flaky fleur de sel and teach children to read the wind from a chapel roof.</p></div>
  <div class="as-stairs"><i class="as-step"></i><i class="as-step"></i><i class="as-step"></i><i class="as-step"></i><i class="as-step"></i><i class="as-step"></i></div>
</header>
<section class="as-log">
  <article><small>Ημερολόγιο · 9 Αυγούστου</small><b>Meltemi at dawn</b><p>Thirty knots by noon. We stay in port, grade the salt crystals, and mend the jib on the quay with an old fisherman's needle.</p></article>
  <article><small>Αλυκή · Salt pan</small><b>Seven days to a crust</b><p>Sea water pumped into clay basins; sun and wind do the rest. First harvest is raked at dusk, wet and glinting.</p></article>
  <article><small>Σχολή · Wind school</small><b>Read the sky</b><p>Children learn the names of eight winds and which of them brings the ferry, the rain, or the visiting cousins.</p></article>
</section>
<div class="as-wind">Ο μελτέμι δεν ρωτάει — μας διδάσκει υπομονή.</div>`,
  div: () => `
<div class="lf-as" data-lookfeel-div="country-greece">
<style>
.lf-as{padding:1.1rem 1.3rem 0;background:linear-gradient(180deg,var(--vibe-interval-bg),var(--vibe-window-bg) 80%);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-as b{font:400 1.7rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-as p{margin:.4rem 0 .9rem;font-size:.78rem;color:var(--vibe-muted-fg)}
.lf-as-s{display:flex;align-items:flex-end}
.lf-as-s i{flex:1;background:var(--vibe-surface-bg);border:1px solid var(--vibe-border);border-bottom:0}
.lf-as-s i:nth-child(1){height:1.4rem}.lf-as-s i:nth-child(2){height:2.4rem}.lf-as-s i:nth-child(3){height:3.4rem;box-shadow:inset 0 .5rem 0 var(--vibe-interval-fg)}.lf-as-s i:nth-child(4){height:2rem}.lf-as-s i:nth-child(5){height:2.8rem}
</style>
<b>Άλας της Θάλασσας</b><p>Naxos · salt-pan &amp; sailing log</p><div class="lf-as-s"><i></i><i></i><i></i><i></i><i></i></div>
</div>`,
};
