/** India (Dark) — Diya Kumhar: a potters' lane on Diwali eve, radial glow layout. */
export default {
  fonts: "Cormorant+Garamond:ital,wght@0,500;0,700;1,500&family=Poppins:wght@300;400;500",
  fontVars: `--font-display:"Cormorant Garamond",Georgia,serif;--font-body:"Poppins",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-weight:300}
.dk-top{display:flex;justify-content:space-between;align-items:center;padding:1.2rem clamp(1.2rem,5vw,4rem);font-size:.75rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.dk-top b{font:700 1.5rem var(--font-display);letter-spacing:.02em;text-transform:none;color:var(--vibe-chart-highlight)}
.dk-hero{position:relative;text-align:center;padding:4rem 1rem 5rem;overflow:hidden}
.dk-hero::before{content:"";position:absolute;left:50%;top:48%;width:44rem;height:44rem;transform:translate(-50%,-50%);background:radial-gradient(circle,var(--vibe-quote-glow) 0,transparent 55%);opacity:.3}
.dk-ring{position:absolute;left:50%;top:48%;transform:translate(-50%,-50%);border:1px solid var(--vibe-border);border-radius:50%}
.dk-ring.a{width:20rem;height:20rem}.dk-ring.b{width:30rem;height:30rem;border-style:dashed}.dk-ring.c{width:40rem;height:40rem;opacity:.5}
.dk-flame{position:relative;display:block;margin:0 auto 1rem;width:1.6rem;height:2.6rem;border-radius:50% 50% 50% 50%/70% 70% 30% 30%;background:linear-gradient(var(--vibe-chart-highlight),var(--vibe-action-fg));box-shadow:0 0 30px 8px var(--vibe-action-fg)}
.dk-hero h1{position:relative;margin:0;font:700 clamp(2.6rem,7vw,5rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.dk-hero h1 i{color:var(--vibe-action-fg)}
.dk-hero p{position:relative;max-width:28rem;margin:1rem auto 0;line-height:1.8;color:var(--vibe-muted-fg)}
.dk-row{display:flex;gap:1rem;overflow-x:auto;padding:0 clamp(1.2rem,5vw,4rem) 3rem;scroll-snap-type:x mandatory}
.dk-card{flex:0 0 17rem;scroll-snap-align:start;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);padding:1.5rem;border-radius:12rem 12rem .6rem .6rem;text-align:center}
.dk-card em{display:block;font:italic 500 .9rem var(--font-display);color:var(--vibe-action-fg);margin-top:2.4rem}
.dk-card b{display:block;margin:.4rem 0;font:700 1.5rem var(--font-display);color:var(--vibe-window-fg)}
.dk-card span{font-size:.8rem;line-height:1.7;color:var(--vibe-muted-fg)}
.dk-foot{padding:1.5rem;text-align:center;font:italic 500 1.2rem var(--font-display);background:var(--vibe-quote-bg);color:var(--vibe-quote-text)}
`,
  body: () => `
<header class="dk-top"><b>Diya Kumhar</b><span>Kumhar Colony · Dharavi</span></header>
<section class="dk-hero">
  <div class="dk-ring a"></div><div class="dk-ring b"></div><div class="dk-ring c"></div>
  <span class="dk-flame"></span>
  <h1>A thousand small <i>flames</i>, one wheel</h1>
  <p>Eleven nights before Diwali the potters of the colony spin four thousand clay lamps a day. Come watch the wheel; leave with a diya still warm from the kiln.</p>
</section>
<div class="dk-row">
  <article class="dk-card"><em>Step one</em><b>Wedge the clay</b><span>Red earth from the Gujarat banks, trodden by foot until it hums.</span></article>
  <article class="dk-card"><em>Step two</em><b>Pull the lip</b><span>A flick of the thumb makes the spout where the wick will rest.</span></article>
  <article class="dk-card"><em>Step three</em><b>Dry on the roof</b><span>Rows of lamps bake in the afternoon sun before the kiln at dusk.</span></article>
  <article class="dk-card"><em>Step four</em><b>Light the lane</b><span>Mustard oil, cotton wick, one match — and the whole alley answers.</span></article>
</div>
<div class="dk-foot">Shubh Deepavali — light a lamp for someone who is far away.</div>`,
  div: () => `
<div class="lf-dk" data-lookfeel-div="dark-country-india">
<style>
.lf-dk{position:relative;text-align:center;padding:1.4rem 1rem 1.2rem;background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body);overflow:hidden}
.lf-dk::before{content:"";position:absolute;left:50%;top:40%;width:20rem;height:20rem;transform:translate(-50%,-50%);background:radial-gradient(circle,var(--vibe-quote-glow),transparent 60%);opacity:.3}
.lf-dk>*{position:relative}
.lf-dk i{display:block;margin:0 auto .5rem;width:1rem;height:1.7rem;border-radius:50%/70% 70% 30% 30%;background:linear-gradient(var(--vibe-chart-highlight),var(--vibe-action-fg));box-shadow:0 0 18px 5px var(--vibe-action-fg)}
.lf-dk b{font:700 1.9rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-dk p{margin:.5rem auto 0;max-width:20rem;font-size:.78rem;line-height:1.7;color:var(--vibe-muted-fg)}
</style>
<i></i><b>Diya Kumhar</b><p>Four thousand clay lamps a day, eleven nights before Diwali.</p>
</div>`,
};
