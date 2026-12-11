/** Innocent (Light) — Petal Hours: a slow-morning notes site, one centered column under a paper arch. */
export default {
  fonts: "Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Nunito:wght@400;600;700",
  fontVars: `--font-display:"Fraunces",Georgia,serif;--font-body:"Nunito",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:linear-gradient(180deg,var(--vibe-today-bg),var(--vibe-window-bg) 22rem);color:var(--vibe-window-fg);font-family:var(--font-body);line-height:1.6}
.ph{max-width:46rem;margin:0 auto;padding:1.6rem 1.4rem 3rem}
.ph-head{text-align:center}
.ph-brand{font:italic 400 2rem/1 var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:.01em}
.ph-brand i{font-style:normal;color:var(--vibe-action-fg)}
.ph-nav{display:flex;justify-content:center;gap:1.4rem;margin-top:.9rem;font-size:.82rem;font-weight:600;color:var(--vibe-weekday-header)}
.ph-nav a{color:inherit;text-decoration:none;padding-bottom:.2rem;border-bottom:2px solid transparent}
.ph-nav a[aria-current]{border-color:var(--vibe-action-fg);color:var(--vibe-chart-highlight)}
.ph-arch{margin:2.4rem auto 0;width:min(100%,30rem);border-radius:15rem 15rem 1rem 1rem;padding:5.5rem 2rem 2.2rem;text-align:center;background:radial-gradient(circle at 50% 30%,var(--vibe-quote-glow),transparent 55%),linear-gradient(180deg,var(--vibe-selected-bg),var(--vibe-quote-bg));border:1px solid var(--vibe-border);box-shadow:0 1.5rem 3rem -1.5rem color-mix(in srgb,var(--vibe-action-fg) 35%,transparent)}
.ph-arch small{font-size:.7rem;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.ph-arch h1{margin:.6rem 0 .7rem;font:400 clamp(2rem,6vw,2.9rem)/1.08 var(--font-display);color:var(--vibe-chart-highlight)}
.ph-arch p{margin:0 auto;max-width:21rem;color:var(--vibe-quote-text)}
.ph-hours{margin:2.6rem 0 0;padding:0;list-style:none;border-top:1px dashed var(--vibe-border)}
.ph-hours li{display:grid;grid-template-columns:4.6rem 1fr;gap:1rem;padding:1.05rem 0;border-bottom:1px dashed var(--vibe-border)}
.ph-hours time{font:italic 400 1.15rem/1.3 var(--font-display);color:var(--vibe-action-fg)}
.ph-hours b{display:block;font-weight:700;color:var(--vibe-chart-highlight)}
.ph-hours span{color:var(--vibe-muted-fg);font-size:.93rem}
.ph-pair{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:2.4rem}
.ph-pebble{padding:1.4rem 1.3rem;border-radius:1.6rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.ph-pebble:nth-child(2){background:var(--vibe-interval-bg);border-radius:1.6rem 1.6rem 1.6rem .3rem}
.ph-pebble h3{margin:0 0 .4rem;font:400 1.2rem/1.2 var(--font-display);color:var(--vibe-interval-fg)}
.ph-pebble p{margin:0;font-size:.9rem;color:var(--vibe-muted-fg)}
.ph-foot{margin-top:3rem;text-align:center;font-size:.78rem;color:var(--vibe-muted-fg)}
.ph-foot i{display:block;margin-bottom:.4rem;font:italic 400 1rem var(--font-display);color:var(--vibe-action-fg)}
@media(max-width:560px){.ph-pair{grid-template-columns:1fr}.ph-arch{border-radius:9rem 9rem 1rem 1rem;padding-top:4rem}}
`,
  body: () => `
<main class="ph">
  <header class="ph-head">
    <div class="ph-brand">Petal <i>Hours</i></div>
    <nav class="ph-nav" aria-label="Primary"><a href="#today" aria-current="page">Today</a><a href="#hours">Hours</a><a href="#small">Small things</a><a href="#hello">Say hello</a></nav>
  </header>
  <section class="ph-arch" id="today">
    <small>Tuesday · before the post comes</small>
    <h1>Nothing needs hurrying yet</h1>
    <p>A notebook of gentle mornings — one window, one kettle, one thing worth noticing before the day wakes up.</p>
  </section>
  <ol class="ph-hours" id="hours">
    <li><time>6:40</time><div><b>Open the curtain halfway</b><span>The light arrives in pieces. Let it.</span></div></li>
    <li><time>8:15</time><div><b>Tea, then the letter you kept</b><span>Read it twice. Answer it once, kindly.</span></div></li>
    <li><time>10:00</time><div><b>Walk to the end of the street</b><span>Count the open gates. Wave at one dog.</span></div></li>
  </ol>
  <section class="ph-pair" id="small">
    <article class="ph-pebble"><h3>Window shelf</h3><p>Three jars, one sprig of mint, a stone from a beach nobody remembers.</p></article>
    <article class="ph-pebble"><h3>Reading nook</h3><p>A blanket the color of the inside of a shell, and a book you may never finish.</p></article>
  </section>
  <footer class="ph-foot"><i>Petal Hours</i>Written slowly in a small flat · new note every morning · say hello</footer>
</main>`,
  div: () => `
<div class="lf-ph" data-lookfeel-div="innocent">
<style>
.lf-ph{font-family:var(--font-body);background:linear-gradient(180deg,var(--vibe-today-bg),var(--vibe-window-bg));color:var(--vibe-window-fg);padding:1.1rem 1rem 1.2rem;text-align:center}
.lf-ph b{font:italic 400 1.3rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-ph-arch{margin:.9rem auto 0;max-width:19rem;padding:2.6rem 1rem 1rem;border-radius:9rem 9rem .8rem .8rem;background:radial-gradient(circle at 50% 30%,var(--vibe-quote-glow),transparent 55%),var(--vibe-selected-bg);border:1px solid var(--vibe-border)}
.lf-ph-arch strong{display:block;font:400 1.3rem/1.15 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-ph-arch span{display:block;margin-top:.35rem;font-size:.76rem;color:var(--vibe-quote-text)}
.lf-ph ul{list-style:none;margin:.9rem auto 0;padding:0;max-width:19rem;text-align:left;font-size:.8rem}
.lf-ph li{display:flex;gap:.8rem;padding:.45rem 0;border-bottom:1px dashed var(--vibe-border);color:var(--vibe-muted-fg)}
.lf-ph li em{font:italic 400 .95rem var(--font-display);color:var(--vibe-action-fg);min-width:2.8rem}
</style>
  <b>Petal Hours</b>
  <div class="lf-ph-arch"><strong>Nothing needs hurrying yet</strong><span>Tuesday · before the post comes</span></div>
  <ul><li><em>6:40</em>Open the curtain halfway</li><li><em>8:15</em>Tea, then the letter you kept</li><li><em>10:00</em>Walk to the end of the street</li></ul>
</div>`,
};
