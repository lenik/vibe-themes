/** Gal (Light) — POPGAL Mag: sticker-collage gyaru magazine cover with ranking boxes and tilted stamps. */
export default {
  fonts: "Rubik+Mono+One&family=Poppins:wght@400;500;600;700&family=Pacifico",
  fontVars: `--font-display:"Rubik Mono One",Impact,sans-serif;--font-body:"Poppins",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.pg{position:relative;overflow:hidden;max-width:72rem;margin:0 auto;padding:1rem clamp(.8rem,3vw,2rem) 2rem;background:radial-gradient(circle at 12% 8%,var(--vibe-selected-bg) 0 9rem,transparent 9.1rem),radial-gradient(circle at 92% 30%,var(--vibe-today-bg) 0 7rem,transparent 7.1rem)}
.pg-strip{display:flex;justify-content:space-between;font-size:.66rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--vibe-weekday-header);padding-bottom:.5rem;border-bottom:2px solid var(--vibe-action-fg)}
.pg-mast{margin:.4rem 0 0;font:400 clamp(3rem,13vw,8.5rem)/.85 var(--font-display);letter-spacing:-.04em;color:var(--vibe-action-fg);text-shadow:.08em .08em 0 var(--vibe-quote-glow)}
.pg-mast small{display:block;margin-top:.5rem;font:400 1.5rem "Pacifico",cursive;letter-spacing:0;text-shadow:none;color:var(--vibe-chart-highlight)}
.pg-cover{display:grid;grid-template-columns:1fr 1.15fr;gap:1.4rem;margin-top:1.4rem}
.pg-model{position:relative;min-height:26rem;border-radius:1.4rem;background:linear-gradient(160deg,var(--vibe-quote-glow) 0,var(--vibe-today-bg) 45%,var(--vibe-selected-bg));border:3px solid var(--vibe-action-fg);overflow:hidden}
.pg-model::after{content:"";position:absolute;left:50%;bottom:-4rem;width:14rem;height:20rem;transform:translateX(-50%);border-radius:50% 50% 0 0;background:var(--vibe-interval-bg);border:3px solid var(--vibe-chart-highlight)}
.pg-sticker{position:absolute;z-index:2;padding:.5rem .8rem;font:700 .9rem var(--font-body);transform:rotate(var(--r));background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);border-radius:.6rem;box-shadow:.25rem .25rem 0 var(--vibe-chart-highlight)}
.pg-sticker.alt{background:var(--vibe-prompt-bg);color:var(--vibe-chart-highlight);border:2px dashed var(--vibe-action-fg);box-shadow:none}
.pg-side{display:flex;flex-direction:column;gap:1rem}
.pg-lead{padding:1.4rem;border-radius:1.4rem;background:var(--vibe-quote-bg);border:3px solid var(--vibe-chart-highlight)}
.pg-lead small{font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:.68rem;color:var(--vibe-interval-fg)}
.pg-lead h2{margin:.5rem 0;font:400 clamp(1.6rem,3.4vw,2.4rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.pg-lead p{margin:0;font-size:.95rem;line-height:1.55;color:var(--vibe-quote-text)}
.pg-rank{padding:1.2rem 1.4rem;border-radius:1.4rem;background:var(--vibe-card-bg);border:2px solid var(--vibe-border)}
.pg-rank h3{margin:0 0 .6rem;font:400 1rem var(--font-display);color:var(--vibe-action-fg)}
.pg-rank li{display:grid;grid-template-columns:2rem 1fr auto;align-items:center;gap:.6rem;padding:.45rem 0;border-bottom:1px dotted var(--vibe-action-fg);font-weight:600;font-size:.9rem;list-style:none}
.pg-rank ul{margin:0;padding:0}
.pg-rank li b{font:400 1.2rem var(--font-display);color:var(--vibe-quote-glow);-webkit-text-stroke:1px var(--vibe-chart-highlight)}
.pg-rank li span{font-size:.7rem;color:var(--vibe-muted-fg)}
.pg-tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:.8rem;margin-top:1.4rem}
.pg-tile{padding:1rem;border-radius:1rem;background:var(--vibe-interval-bg);border:2px solid var(--vibe-border);font-weight:600;font-size:.86rem}
.pg-tile:nth-child(even){background:var(--vibe-selected-bg);transform:rotate(1.4deg)}
.pg-tile:nth-child(odd){transform:rotate(-1.2deg)}
.pg-tile b{display:block;margin-bottom:.3rem;font:400 .95rem var(--font-display);color:var(--vibe-chart-highlight)}
.pg-foot{margin-top:1.6rem;padding-top:.7rem;border-top:2px solid var(--vibe-action-fg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;font-size:.72rem;font-weight:600;color:var(--vibe-muted-fg)}
@media(max-width:760px){.pg-cover{grid-template-columns:1fr}.pg-tiles{grid-template-columns:1fr 1fr}.pg-model{min-height:18rem}}
`,
  body: () => `
<main class="pg">
  <div class="pg-strip"><span>Summer Special · No. 88</span><span>Shibuya · Okinawa · your phone</span><span>¥ free if you share it</span></div>
  <h1 class="pg-mast">POPGAL<small>sweet, loud, and sunburned</small></h1>
  <div class="pg-cover">
    <div class="pg-model" aria-hidden="true">
      <span class="pg-sticker" style="--r:-8deg;top:1.4rem;left:1rem">NEW SUN-KISS GLOSS ✦</span>
      <span class="pg-sticker alt" style="--r:6deg;top:5rem;right:1rem">100% unbothered</span>
      <span class="pg-sticker" style="--r:-4deg;bottom:2rem;left:1rem">BFF-APPROVED ♡</span>
    </div>
    <div class="pg-side">
      <section class="pg-lead">
        <small>Cover story</small>
        <h2>Strawberry nails, gold hoops, zero dull days</h2>
        <p>The squad hits the beach with a cooler of pink lemonade, nine shades of gloss and one rule: nobody leaves without a group photo.</p>
      </section>
      <section class="pg-rank">
        <h3>THIS WEEK'S TOP 3</h3>
        <ul><li><b>1</b>Strawberry-milk gloss<span>▲ up 4</span></li><li><b>2</b>Honey-gold anklets<span>▲ up 1</span></li><li><b>3</b>Sunset beach selfie spots<span>NEW</span></li></ul>
      </section>
    </div>
  </div>
  <div class="pg-tiles">
    <div class="pg-tile"><b>Hair</b>Caramel highs that last all summer</div>
    <div class="pg-tile"><b>Nails</b>Tiny gold stars, huge confidence</div>
    <div class="pg-tile"><b>Snacks</b>Mango everything. Seriously.</div>
    <div class="pg-tile"><b>Squad</b>How to share one bathroom mirror</div>
  </div>
  <footer class="pg-foot"><span>POPGAL Magazine · published by girls who actually wear this stuff</span><span>Back issues · Be a model · Ad rates</span></footer>
</main>`,
  div: () => `
<div class="lf-pg" data-lookfeel-div="light-gal">
<style>
.lf-pg{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1rem;overflow:hidden}
.lf-pg h4{margin:0;font:400 2.6rem/.85 var(--font-display);letter-spacing:-.04em;color:var(--vibe-action-fg);text-shadow:.07em .07em 0 var(--vibe-quote-glow)}
.lf-pg-r{display:grid;grid-template-columns:1fr 1fr;gap:.7rem;margin-top:.8rem}
.lf-pg-r div{padding:.8rem;border-radius:.9rem;border:2px solid var(--vibe-chart-highlight);background:var(--vibe-quote-bg);font-size:.78rem;font-weight:600}
.lf-pg-r div b{display:block;font:400 .95rem/1.1 var(--font-display);color:var(--vibe-chart-highlight);margin-bottom:.3rem}
.lf-pg-r div:last-child{background:var(--vibe-selected-bg);transform:rotate(1.5deg);border-color:var(--vibe-action-fg)}
</style>
  <h4>POPGAL</h4>
  <div class="lf-pg-r"><div><b>Strawberry nails, gold hoops</b>Cover story · No. 88</div><div><b>TOP 3</b>1 Strawberry-milk gloss · 2 Honey anklets</div></div>
</div>`,
};
