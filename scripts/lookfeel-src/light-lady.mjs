/** Lady (Light) — Maison Vanity: a beauty editorial with a bulb-lit mirror hero and a "get ready" routine. */
export default {
  fonts: "Bodoni+Moda:ital,wght@0,400;0,600;1,400&family=Jost:wght@300;400;500",
  fontVars: `--font-display:"Bodoni Moda",Georgia,serif;--font-body:"Jost",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-weight:300}
.mv-top{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:1.2rem clamp(1rem,4vw,3rem);border-bottom:1px solid var(--vibe-border);font-size:.72rem;letter-spacing:.2em;text-transform:uppercase}
.mv-top nav{display:flex;gap:1.4rem;color:var(--vibe-weekday-header)}.mv-top nav a{color:inherit;text-decoration:none}
.mv-top h1{margin:0;font:italic 400 2rem/1 var(--font-display);text-transform:none;letter-spacing:.02em;color:var(--vibe-chart-highlight)}
.mv-top div:last-child{text-align:right;color:var(--vibe-action-fg);font-weight:500}
.mv-hero{display:grid;grid-template-columns:1fr 1fr;min-height:34rem}
.mv-mirror{display:grid;place-items:center;padding:3rem;background:linear-gradient(135deg,var(--vibe-quote-bg),var(--vibe-selected-bg))}
.mv-glass{position:relative;width:min(100%,20rem);aspect-ratio:3/4;border-radius:10rem 10rem 1rem 1rem;background:radial-gradient(ellipse at 30% 20%,var(--vibe-prompt-bg),var(--vibe-interval-bg) 55%,var(--vibe-quote-glow) 130%);border:.55rem solid var(--vibe-quote-glow);box-shadow:0 0 0 1px var(--vibe-border),0 1.6rem 3rem -1rem color-mix(in srgb,var(--vibe-chart-highlight) 40%,transparent)}
.mv-glass::before{content:"";position:absolute;inset:-1.7rem;border-radius:11rem 11rem 2rem 2rem;border:.7rem dotted var(--vibe-today-bg);opacity:.9;pointer-events:none}
.mv-glass span{position:absolute;inset:auto 0 18% 0;text-align:center;font:italic 400 1.5rem/1.2 var(--font-display);color:var(--vibe-chart-highlight);padding:0 1.5rem}
.mv-copy{padding:clamp(2rem,6vw,5rem);display:flex;flex-direction:column;justify-content:center;gap:1.2rem}
.mv-copy small{font-size:.72rem;letter-spacing:.26em;text-transform:uppercase;color:var(--vibe-interval-fg);font-weight:500}
.mv-copy h2{margin:0;font:400 clamp(2.4rem,5vw,4rem)/1.02 var(--font-display);color:var(--vibe-chart-highlight)}
.mv-copy h2 em{color:var(--vibe-action-fg)}
.mv-copy p{margin:0;max-width:26rem;font-size:1.02rem;line-height:1.7;color:var(--vibe-quote-text)}
.mv-copy a{align-self:flex-start;padding:.85rem 1.6rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);text-decoration:none;font-size:.74rem;letter-spacing:.2em;text-transform:uppercase;font-weight:500}
.mv-steps{padding:3rem clamp(1rem,4vw,3rem);background:var(--vibe-panel-bg);border-top:1px solid var(--vibe-border)}
.mv-steps h3{margin:0 0 1.6rem;text-align:center;font:italic 400 1.8rem var(--font-display);color:var(--vibe-chart-highlight)}
.mv-row{display:grid;grid-template-columns:repeat(4,1fr);gap:1.2rem}
.mv-step{text-align:center;padding:1.4rem 1rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.mv-step i{display:block;width:3.4rem;height:3.4rem;margin:0 auto .9rem;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 .25rem var(--vibe-card-bg),0 0 0 1px var(--vibe-border)}
.mv-step b{display:block;font:italic 400 1.2rem var(--font-display);color:var(--vibe-chart-highlight)}
.mv-step span{font-size:.82rem;color:var(--vibe-muted-fg)}
.mv-foot{padding:1.2rem clamp(1rem,4vw,3rem) 2rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
@media(max-width:820px){.mv-hero{grid-template-columns:1fr}.mv-row{grid-template-columns:1fr 1fr}.mv-top{grid-template-columns:1fr;gap:.6rem;text-align:center}.mv-top div:last-child{text-align:center}.mv-top nav{justify-content:center}}
`,
  body: () => `
<div class="mv">
  <header class="mv-top">
    <nav aria-label="Primary"><a href="#ritual">Ritual</a><a href="#faces">Faces</a><a href="#vanity">Vanity</a></nav>
    <h1>Maison Vanity</h1>
    <div>Issue 12 · Before Eight</div>
  </header>
  <section class="mv-hero">
    <div class="mv-mirror"><div class="mv-glass"><span>You, but finished.</span></div></div>
    <div class="mv-copy">
      <small>The evening-out issue</small>
      <h2>Dress the face <em>like you mean it</em></h2>
      <p>Forty minutes, one warm bulb, a coral lip you will wear all night. The grown-up pleasure of getting ready — without apology, and without hurry.</p>
      <a href="#ritual">Read the ritual</a>
    </div>
  </section>
  <section class="mv-steps" id="ritual">
    <h3>The forty-minute ritual</h3>
    <div class="mv-row">
      <div class="mv-step" style="--c:var(--vibe-quote-bg)"><i></i><b>Skin first</b><span>Cream, patience, a minute with your eyes closed</span></div>
      <div class="mv-step" style="--c:var(--vibe-selected-bg)"><i></i><b>Orchid shadow</b><span>One sweep, blended with a ring finger</span></div>
      <div class="mv-step" style="--c:var(--vibe-today-bg)"><i></i><b>Champagne glow</b><span>Cheekbone, brow, the corner of the eye</span></div>
      <div class="mv-step" style="--c:var(--vibe-action-fg)"><i></i><b>Lipstick coral</b><span>Press, blot, press again. Done.</span></div>
    </div>
  </section>
  <footer class="mv-foot" id="vanity"><span>Maison Vanity · a magazine for evenings out</span><span>Subscribe · Advertise · Contact</span></footer>
</div>`,
  div: () => `
<div class="lf-mv" data-lookfeel-div="light-lady">
<style>
.lf-mv{font-family:var(--font-body);font-weight:300;background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-mv-t{text-align:center;padding:.8rem;border-bottom:1px solid var(--vibe-border);font:italic 400 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-mv-h{display:grid;grid-template-columns:7rem 1fr;gap:1.2rem;padding:1.2rem;background:linear-gradient(135deg,var(--vibe-quote-bg),var(--vibe-selected-bg));align-items:center}
.lf-mv-g{aspect-ratio:3/4;border-radius:4rem 4rem .5rem .5rem;border:.35rem solid var(--vibe-quote-glow);background:radial-gradient(ellipse at 30% 20%,var(--vibe-prompt-bg),var(--vibe-interval-bg))}
.lf-mv-h small{font-size:.6rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-interval-fg);font-weight:500}
.lf-mv-h b{display:block;margin:.3rem 0 .5rem;font:400 1.5rem/1.05 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-mv-h span{display:inline-block;padding:.45rem .9rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font-size:.6rem;letter-spacing:.2em;text-transform:uppercase}
</style>
  <div class="lf-mv-t">Maison Vanity</div>
  <div class="lf-mv-h"><div class="lf-mv-g"></div><div><small>The evening-out issue</small><b>Dress the face like you mean it</b><span>Read the ritual</span></div></div>
</div>`,
};
