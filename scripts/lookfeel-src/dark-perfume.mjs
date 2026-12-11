/** Perfume (Dark) — nocturnal scent library with vial rack and accord index cards. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Marcellus&family=Instrument+Sans:wght@400;500;600",
  fontVars: `--font-display:"Marcellus",Georgia,serif;--font-body:"Instrument Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:400 14.5px/1.65 var(--font-body)}
.sl{max-width:70rem;margin:0 auto;padding:0 clamp(1.2rem,4vw,2.5rem) 3rem}
.sl-top{display:flex;justify-content:space-between;align-items:center;padding:1.6rem 0;border-bottom:1px solid var(--vibe-border);flex-wrap:wrap;gap:1rem}
.sl-top b{font:400 1.4rem var(--font-display);letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.sl-top nav{display:flex;gap:1.6rem;font-size:.74rem;letter-spacing:.16em;text-transform:uppercase}
.sl-top a{color:var(--vibe-muted-fg);text-decoration:none}
.sl-head{padding:3rem 0 1.6rem;display:grid;grid-template-columns:1fr 18rem;gap:2rem;align-items:end}
.sl-head h1{margin:0;font:400 clamp(2.2rem,5vw,3.8rem)/1.05 var(--font-display)}
.sl-head h1 em{font-style:normal;color:var(--vibe-action-fg)}
.sl-head p{margin:0;color:var(--vibe-muted-fg);font-size:.88rem}
.sl-rack{display:grid;grid-template-columns:repeat(6,1fr);gap:.8rem;padding:1.6rem 1rem 0;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-bottom:6px solid var(--vibe-border)}
.sl-v{display:flex;flex-direction:column;align-items:center;text-align:center;gap:.5rem;padding-bottom:1rem}
.sl-v i{display:block;width:1.8rem;height:5.4rem;border-radius:.25rem .25rem .6rem .6rem;border:1px solid var(--vibe-action-fg);position:relative;background:linear-gradient(180deg,transparent 28%,var(--vibe-action-fg) 28%);opacity:.9}
.sl-v i::before{content:"";position:absolute;left:25%;right:25%;top:-.55rem;height:.55rem;background:var(--vibe-chart-highlight)}
.sl-v:nth-child(2n) i{background:linear-gradient(180deg,transparent 40%,var(--vibe-interval-fg) 40%);border-color:var(--vibe-interval-fg)}
.sl-v:nth-child(3n) i{background:linear-gradient(180deg,transparent 18%,var(--vibe-quote-glow) 18%);border-color:var(--vibe-quote-glow)}
.sl-v b{font:400 .85rem var(--font-display);letter-spacing:.06em}
.sl-v span{font-size:.66rem;color:var(--vibe-muted-fg);letter-spacing:.12em;text-transform:uppercase}
.sl-cards{display:grid;grid-template-columns:1.4fr 1fr;gap:1rem;margin-top:1.6rem}
.sl-idx{padding:1.5rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border:1px solid var(--vibe-quote-glow);background-image:repeating-linear-gradient(180deg,transparent 0 1.8rem,var(--vibe-border) 1.8rem calc(1.8rem + 1px))}
.sl-idx small{font-size:.66rem;letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.sl-idx h2{margin:.2rem 0 .6rem;font:400 1.8rem var(--font-display)}
.sl-idx p{margin:0;max-width:30rem;line-height:1.8rem}
.sl-wheel{display:flex;align-items:center;justify-content:center;padding:1.4rem;background:var(--vibe-surface-bg);border:1px solid var(--vibe-border)}
.sl-ring{width:11rem;height:11rem;border-radius:50%;background:conic-gradient(var(--vibe-action-fg) 0 22%,var(--vibe-interval-fg) 22% 41%,var(--vibe-quote-glow) 41% 63%,var(--vibe-chart-highlight) 63% 80%,var(--vibe-border) 80% 100%);position:relative}
.sl-ring::after{content:"accord";position:absolute;inset:28%;border-radius:50%;background:var(--vibe-surface-bg);display:flex;align-items:center;justify-content:center;font:400 .8rem var(--font-display);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.sl-foot{margin-top:1.6rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
@media(max-width:860px){.sl-head,.sl-cards{grid-template-columns:1fr}.sl-rack{grid-template-columns:repeat(3,1fr)}}
`,
  body: () => `
<main class="sl">
  <header class="sl-top"><b>Archive Nocturne</b><nav aria-label="Primary"><a href="#">The library</a><a href="#">Accords</a><a href="#">Perfumers</a><a href="#">Sample club</a></nav></header>
  <section class="sl-head">
    <h1>A library of things that <em>only exist after dark</em></h1>
    <p>Four hundred niche fragrances catalogued by accord, mood and hour — with a note from the nose who made each one.</p>
  </section>
  <section class="sl-rack" aria-label="On the rack">
    <div class="sl-v"><i></i><b>Vétiver Noir</b><span>woody</span></div>
    <div class="sl-v"><i></i><b>Bal d'Hiver</b><span>powdery</span></div>
    <div class="sl-v"><i></i><b>Orchidée</b><span>floral</span></div>
    <div class="sl-v"><i></i><b>Cuir Lent</b><span>leather</span></div>
    <div class="sl-v"><i></i><b>Marée Basse</b><span>aquatic</span></div>
    <div class="sl-v"><i></i><b>Fumée Sucrée</b><span>gourmand</span></div>
  </section>
  <section class="sl-cards">
    <article class="sl-idx">
      <small>Card 0231 · perfumer M. Delacroix</small>
      <h2>Vétiver Noir</h2>
      <p>Smoked vetiver, black tea, a drop of rose absolute and the cold smell of a stone staircase. Wear it after eleven. Projection: low; mystery: high.</p>
    </article>
    <div class="sl-wheel" aria-hidden="true"><div class="sl-ring"></div></div>
  </section>
  <footer class="sl-foot"><span>Sample club · six vials a month</span><span>Archive Nocturne · Paris 11e</span></footer>
</main>`,
  div: () => `
<div class="lf-sl" data-lookfeel-div="dark-perfume">
<style>
.lf-sl{font:13px/1.55 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1rem 1.2rem}
.lf-sl-t{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:.6rem;border-bottom:1px solid var(--vibe-border)}
.lf-sl-t b{font:400 1.1rem var(--font-display);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.lf-sl-t span{font-size:.62rem;letter-spacing:.16em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lf-sl-r{display:flex;justify-content:space-around;gap:.5rem;margin-top:.8rem;padding:1rem .6rem .4rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-bottom:5px solid var(--vibe-border)}
.lf-sl-r i{display:block;width:1.2rem;height:3.4rem;border:1px solid var(--vibe-action-fg);border-radius:.2rem .2rem .45rem .45rem;background:linear-gradient(180deg,transparent 30%,var(--vibe-action-fg) 30%)}
.lf-sl-r i:nth-child(even){border-color:var(--vibe-interval-fg);background:linear-gradient(180deg,transparent 42%,var(--vibe-interval-fg) 42%)}
.lf-sl h3{margin:.8rem 0 .2rem;font:400 1.3rem var(--font-display)}
.lf-sl p{margin:0;font-size:.78rem;color:var(--vibe-muted-fg)}
</style>
  <div class="lf-sl-t"><b>Archive Nocturne</b><span>the library</span></div>
  <div class="lf-sl-r"><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <h3>Vétiver Noir</h3><p>Smoked vetiver, black tea, cold stone. Wear after eleven.</p>
</div>`,
};
