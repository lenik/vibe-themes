/** November (Light) — Maple Lane: last-leaf trail report, syrup-grade shelf, sugar-shack pancake board (Canadian maple country). */
export default {
  fonts: "Young+Serif&family=Public+Sans:wght@400;500;600;700",
  fontVars: `--font-display:"Young Serif",Georgia,serif;--font-body:"Public Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.mp-head{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.9rem clamp(1rem,4vw,3rem);background:var(--vibe-card-bg);border-bottom:1px solid var(--vibe-border)}
.mp-head b{font:400 1.35rem var(--font-display);color:var(--vibe-chart-highlight)}
.mp-head b::before{content:"";display:inline-block;width:1.1rem;height:1.1rem;margin-right:.5rem;background:var(--vibe-action-fg);clip-path:polygon(50% 0,60% 24%,82% 14%,76% 38%,100% 40%,82% 56%,92% 74%,66% 70%,56% 100%,50% 82%,44% 100%,34% 70%,8% 74%,18% 56%,0 40%,24% 38%,18% 14%,40% 24%);vertical-align:-.1rem}
.mp-head nav{display:flex;gap:1.2rem;font-size:.82rem;font-weight:600}.mp-head a{color:var(--vibe-muted-fg);text-decoration:none}
.mp-hero{padding:clamp(2rem,6vw,4.5rem) clamp(1rem,5vw,4rem);background:linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-surface-bg))}
.mp-hero small{font-weight:700;letter-spacing:.2em;text-transform:uppercase;font-size:.72rem;color:var(--vibe-action-fg)}
.mp-hero h1{margin:.5rem 0;font:400 clamp(2.4rem,7vw,5rem)/1 var(--font-display);color:var(--vibe-chart-highlight);max-width:14ch}
.mp-hero p{margin:0 0 1.6rem;max-width:32rem;line-height:1.7;color:var(--vibe-muted-fg)}
.mp-leaf{display:flex;height:2.4rem;border:2px solid var(--vibe-window-fg);max-width:36rem}
.mp-leaf i{flex:1;position:relative}
.mp-leaf i:nth-child(1){background:var(--vibe-interval-bg)}.mp-leaf i:nth-child(2){background:var(--vibe-quote-glow)}.mp-leaf i:nth-child(3){background:var(--vibe-action-fg)}.mp-leaf i:nth-child(4){background:var(--vibe-chart-highlight)}.mp-leaf i:nth-child(5){background:var(--vibe-muted-fg)}
.mp-leaf i:nth-child(4)::after{content:"▼ you are here";position:absolute;left:0;top:-1.5rem;font:700 .66rem var(--font-body);white-space:nowrap;color:var(--vibe-chart-highlight)}
.mp-legend{display:flex;max-width:36rem;margin-top:.4rem;font-size:.68rem;color:var(--vibe-muted-fg)}.mp-legend span{flex:1}
.mp-trails{padding:2.4rem clamp(1rem,4vw,3rem)}
.mp-trails h2,.mp-shack h2{margin:0 0 1rem;font:400 1.6rem var(--font-display);color:var(--vibe-chart-highlight)}
.mp-trail{display:grid;grid-template-columns:3rem 1fr auto auto;gap:1.2rem;align-items:center;padding:.9rem 0;border-bottom:1px solid var(--vibe-border)}
.mp-trail i{width:2.4rem;height:2.4rem;border-radius:50%;display:flex;align-items:center;justify-content:center;font:400 1rem var(--font-display);font-style:normal;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.mp-trail b{display:block;font-size:1.02rem}.mp-trail span{font-size:.82rem;color:var(--vibe-muted-fg)}
.mp-trail em{font-style:normal;font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:.2rem .6rem;border:1px solid var(--vibe-action-fg);color:var(--vibe-action-fg)}
.mp-trail strong{font-size:.86rem;color:var(--vibe-muted-fg);font-weight:500}
.mp-shack{padding:0 clamp(1rem,4vw,3rem) 3rem}
.mp-shelf{display:flex;gap:1rem;align-items:flex-end;padding:1.4rem 1.4rem 0;background:var(--vibe-surface-bg);border-bottom:10px solid var(--vibe-chart-highlight)}
.mp-jug{flex:1;max-width:9rem;text-align:center}
.mp-jug div{position:relative;height:6.6rem;margin:0 auto .7rem;width:4.2rem;border-radius:.6rem .6rem .8rem .8rem;border:2px solid var(--vibe-window-fg)}
.mp-jug div::before{content:"";position:absolute;left:1rem;right:1rem;top:-1.2rem;height:1.2rem;background:var(--vibe-window-fg);border-radius:.3rem .3rem 0 0}
.mp-jug:nth-child(1) div{background:var(--vibe-quote-glow)}.mp-jug:nth-child(2) div{background:var(--vibe-action-fg)}.mp-jug:nth-child(3) div{background:var(--vibe-chart-highlight)}.mp-jug:nth-child(4) div{background:var(--vibe-muted-fg)}
.mp-jug b{display:block;font-size:.84rem}.mp-jug span{display:block;padding-bottom:.9rem;font-size:.7rem;color:var(--vibe-muted-fg)}
.mp-foot{padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.76rem;color:var(--vibe-muted-fg)}
@media(max-width:700px){.mp-trail{grid-template-columns:2.4rem 1fr auto}.mp-trail strong{display:none}.mp-shelf{flex-wrap:wrap}}
`,
  body: () => `
<main>
  <header class="mp-head"><b>Maple Lane Conservation</b><nav aria-label="Primary"><a href="#trails">Trails</a><a href="#shack">Sugar shack</a><a href="#trails">Trail report</a></nav></header>
  <section class="mp-hero">
    <small>Eastern Ontario · early November</small>
    <h1>The last leaves are still gold.</h1>
    <p>Most of the colour has dropped, but the sugar maples on the ridge hold on until the first hard frost. Wear orange in hunting season; the pancake kitchen is open on weekends.</p>
    <div class="mp-leaf" role="img" aria-label="Leaf stage: late"><i></i><i></i><i></i><i></i><i></i></div>
    <div class="mp-legend"><span>Budding</span><span>Turning</span><span>Peak</span><span>Late</span><span>Bare</span></div>
  </section>
  <section class="mp-trails" id="trails">
    <h2>Trail report</h2>
    ${[["1", "Beaver Pond loop", "Boardwalk, flat, muddy at the north bend", "Easy", "2.4 km"], ["2", "Ridge Maples", "Carpet of leaves; poles recommended on the descent", "Moderate", "5.8 km"], ["3", "Old Sugarbush", "Tap-line tubing still hung; pancake stop at the cabin", "Moderate", "7.1 km"], ["4", "Cedar Gorge", "Closed for ice — reopens after freeze-up", "Closed", "—"]]
      .map(([n, t, d, l, k]) => `<div class="mp-trail"><i>${n}</i><div><b>${t}</b><span>${d}</span></div><em>${l}</em><strong>${k}</strong></div>`).join("")}
  </section>
  <section class="mp-shack" id="shack">
    <h2>Sugar-shack shelf</h2>
    <div class="mp-shelf">
      <div class="mp-jug"><div></div><b>Golden</b><span>delicate · on yoghurt</span></div>
      <div class="mp-jug"><div></div><b>Amber</b><span>rich · on pancakes</span></div>
      <div class="mp-jug"><div></div><b>Dark</b><span>robust · for baking</span></div>
      <div class="mp-jug"><div></div><b>Very dark</b><span>strong · glazing</span></div>
    </div>
  </section>
  <footer class="mp-foot">Pancake breakfast Sat–Sun 8:30–13:00 · day pass $8 · dogs on leash · tap season begins in March</footer>
</main>`,
  div: () => `
<div class="lf-mp" data-lookfeel-div="light-november">
<style>
.lf-mp{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-mp-h{padding:1.2rem 1rem;background:linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-surface-bg))}
.lf-mp-h small{font-size:.62rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-mp-h b{display:block;margin:.3rem 0 .7rem;font:400 1.6rem/1.05 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-mp-s{display:flex;height:1.2rem;border:2px solid var(--vibe-window-fg);max-width:20rem}
.lf-mp-s i{flex:1}.lf-mp-s i:nth-child(1){background:var(--vibe-interval-bg)}.lf-mp-s i:nth-child(2){background:var(--vibe-quote-glow)}.lf-mp-s i:nth-child(3){background:var(--vibe-action-fg)}.lf-mp-s i:nth-child(4){background:var(--vibe-chart-highlight)}.lf-mp-s i:nth-child(5){background:var(--vibe-muted-fg)}
.lf-mp-t{padding:.4rem 1rem .8rem}
.lf-mp-t div{display:flex;justify-content:space-between;gap:1rem;padding:.5rem 0;border-bottom:1px solid var(--vibe-border);font-size:.8rem}
.lf-mp-t em{font-style:normal;font-size:.62rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--vibe-action-fg)}
</style>
  <div class="lf-mp-h"><small>Maple Lane · early November</small><b>The last leaves are still gold.</b><div class="lf-mp-s"><i></i><i></i><i></i><i></i><i></i></div></div>
  <div class="lf-mp-t"><div><span>Beaver Pond loop · 2.4 km</span><em>Easy</em></div><div><span>Ridge Maples · 5.8 km</span><em>Moderate</em></div><div><span>Cedar Gorge</span><em>Closed</em></div></div>
</div>`,
};
