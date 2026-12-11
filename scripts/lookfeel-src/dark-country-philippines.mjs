/** Philippines (Dark) — Parol Pampanga: giant star-lantern workshop on the eve of Simbang Gabi. */
export default {
  fonts: "Lilita+One&family=Karla:wght@300;400;600&family=Gochi+Hand",
  fontVars: `--font-display:"Lilita One","Arial Black",sans-serif;--font-body:"Karla",system-ui,sans-serif;--font-hand:"Gochi Hand",cursive;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.pp{display:grid;grid-template-columns:1fr 1fr;min-height:100vh}
.pp-star{position:relative;display:grid;place-items:center;padding:3rem 1rem;background:radial-gradient(circle at 50% 50%,color-mix(in srgb,var(--vibe-action-fg) 45%,transparent),transparent 62%),var(--vibe-panel-bg);overflow:hidden}
.pp-parol{position:relative;width:min(78%,24rem);aspect-ratio:1;animation:pp 8s linear infinite}
@keyframes pp{to{transform:rotate(360deg)}}
.pp-parol i{position:absolute;inset:0;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)}
.pp-parol i:nth-child(1){background:var(--vibe-action-fg)}
.pp-parol i:nth-child(2){transform:rotate(36deg) scale(.82);background:var(--vibe-chart-highlight);opacity:.9}
.pp-parol i:nth-child(3){transform:rotate(72deg) scale(.6);background:var(--vibe-interval-fg);opacity:.9}
.pp-parol i:nth-child(4){transform:rotate(108deg) scale(.34);background:var(--vibe-quote-glow)}
.pp-tail{position:absolute;left:50%;bottom:6%;width:2px;height:20%;background:var(--vibe-chart-highlight);opacity:.7}
.pp-label{position:absolute;bottom:1.5rem;font:400 1.3rem var(--font-hand);color:var(--vibe-muted-fg)}
.pp-txt{padding:3.5rem clamp(1.4rem,5vw,4rem)}
.pp-txt small{font-size:.72rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg);font-weight:600}
.pp-txt h1{margin:.6rem 0 1rem;font:400 clamp(2.6rem,6vw,4.4rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.pp-txt>p{margin:0 0 2rem;line-height:1.8;font-weight:300;color:var(--vibe-muted-fg);max-width:30rem}
.pp-list{counter-reset:p;display:flex;flex-direction:column;gap:1rem}
.pp-list div{counter-increment:p;display:grid;grid-template-columns:2.6rem 1fr;gap:1rem;padding:1rem 1.1rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-radius:1.2rem}
.pp-list div::before{content:counter(p);display:grid;place-items:center;width:2.6rem;height:2.6rem;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);background:var(--vibe-action-fg);color:var(--vibe-window-bg);font:400 .95rem var(--font-display)}
.pp-list b{display:block;font:400 1.2rem var(--font-display);color:var(--vibe-window-fg)}
.pp-list span{font-size:.86rem;line-height:1.65;color:var(--vibe-muted-fg)}
.pp-bell{margin-top:1.6rem;padding:1.1rem 1.3rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:400 1.25rem/1.5 var(--font-hand);border-radius:1.2rem}
@media(max-width:780px){.pp{grid-template-columns:1fr}.pp-star{min-height:22rem}}
`,
  body: () => `
<div class="pp">
  <aside class="pp-star"><div class="pp-parol"><i></i><i></i><i></i><i></i></div><div class="pp-tail"></div><span class="pp-label">sampung talampakan ang lapad</span></aside>
  <main class="pp-txt">
    <small>San Fernando · Pampanga · Disyembre</small>
    <h1>Parol ng Pampanga</h1>
    <p>Before dawn Mass begins, the lantern-makers of Barangay Dolores string bulbs on a ten-foot frame. The star spins through coloured sequences; the street holds its breath.</p>
    <div class="pp-list">
      <div><span><b>Kawayan at papel</b>Split bamboo, folded into five points, wrapped in Japanese paper and glue.</span></div>
      <div><span><b>Kuryente at kulay</b>Four hundred bulbs, wired in loops so the star seems to breathe.</span></div>
      <div><span><b>Sayaw ng ilaw</b>A controller rotates sequences. Neighbours stand in the road to watch it finish a pattern.</span></div>
    </div>
    <div class="pp-bell">“Ang ilaw ay hindi para sa sarili — para ito sa dumaraan.”</div>
  </main>
</div>`,
  div: () => `
<div class="lf-pp" data-lookfeel-div="dark-country-philippines">
<style>
.lf-pp{display:grid;grid-template-columns:7rem 1fr;gap:1rem;align-items:center;padding:1rem 1.2rem;background:radial-gradient(circle at 12% 50%,color-mix(in srgb,var(--vibe-action-fg) 40%,transparent),transparent 55%),var(--vibe-panel-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-pp i{display:block;aspect-ratio:1;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);background:linear-gradient(135deg,var(--vibe-action-fg),var(--vibe-chart-highlight))}
.lf-pp b{font:400 1.6rem/1.05 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-pp p{margin:.4rem 0 0;font-size:.78rem;line-height:1.6;color:var(--vibe-muted-fg)}
@media(max-width:480px){.lf-pp{grid-template-columns:4.5rem 1fr}}
</style>
<i></i><div><b>Parol ng Pampanga</b><p>Four hundred bulbs, ten feet wide, one very patient street.</p></div>
</div>`,
};
