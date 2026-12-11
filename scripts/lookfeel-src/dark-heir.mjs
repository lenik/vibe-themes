/** Heir (Dark) — The Walnut Room: a members' dining club with paneled menu, wine card and a portrait-hung hero. */
export default {
  fonts: "Playfair+Display+SC:wght@400;700&family=Crimson+Pro:ital,wght@0,300;0,400;1,300;1,400&family=Lato:wght@400;700",
  fontVars: `--font-display:"Playfair Display SC",Georgia,serif;--font-body:"Crimson Pro",Georgia,serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-size:1.1rem}
.wr{min-height:100vh;background:repeating-linear-gradient(90deg,var(--vibe-window-bg) 0 9rem,var(--vibe-panel-bg) 9rem calc(9rem + 2px)),var(--vibe-window-bg)}
.wr-top{display:flex;justify-content:space-between;align-items:center;padding:1.1rem clamp(1.2rem,5vw,4rem);background:linear-gradient(180deg,var(--vibe-surface-bg),transparent)}
.wr-top b{font:700 1.3rem var(--font-display);letter-spacing:.14em;color:var(--vibe-chart-highlight)}
.wr-top nav{display:flex;gap:1.8rem;font:400 .72rem "Lato",sans-serif;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.wr-top nav a{color:inherit;text-decoration:none}
.wr-hero{display:grid;grid-template-columns:1fr 18rem;gap:3rem;align-items:center;padding:3rem clamp(1.2rem,5vw,4rem) 3.4rem}
.wr-hero small{font:700 .7rem "Lato",sans-serif;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-interval-fg)}
.wr-hero h1{margin:.8rem 0 1rem;font:400 clamp(2.2rem,5.4vw,3.8rem)/1.1 var(--font-display);color:var(--vibe-window-fg)}
.wr-hero h1 em{font-family:var(--font-body);font-style:italic;color:var(--vibe-chart-highlight)}
.wr-hero p{margin:0;max-width:30rem;line-height:1.7;color:var(--vibe-quote-text)}
.wr-portrait{position:relative;aspect-ratio:3/4;padding:.7rem;background:var(--vibe-prompt-bg);border:2px solid var(--vibe-action-fg);box-shadow:0 0 0 .5rem var(--vibe-panel-bg),0 0 0 calc(.5rem + 1px) var(--vibe-border),0 1.6rem 3rem color-mix(in srgb,var(--vibe-window-shadow) 40%,transparent)}
.wr-portrait div{height:100%;background:radial-gradient(ellipse at 50% 36%,var(--vibe-quote-bg) 0 16%,transparent 17%),radial-gradient(ellipse at 50% 100%,var(--vibe-quote-bg) 0 38%,transparent 39%),linear-gradient(180deg,var(--vibe-interval-bg),var(--vibe-surface-bg))}
.wr-portrait span{position:absolute;left:50%;bottom:-2.2rem;transform:translateX(-50%);padding:.25rem 1rem;background:var(--vibe-quote-glow);color:var(--vibe-surface-bg);font:700 .6rem "Lato",sans-serif;letter-spacing:.18em;text-transform:uppercase;white-space:nowrap}
.wr-menu{margin:0 clamp(1.2rem,5vw,4rem) 2.4rem;padding:2.4rem clamp(1.2rem,4vw,3rem);background:var(--vibe-card-bg);border:1px solid var(--vibe-border);outline:1px solid var(--vibe-action-fg);outline-offset:-.6rem;display:grid;grid-template-columns:1fr 1px 1fr;gap:2.4rem}
.wr-menu hr{border:0;background:var(--vibe-border);margin:0}
.wr-menu h2{margin:0 0 1.2rem;text-align:center;font:400 1.1rem var(--font-display);letter-spacing:.24em;color:var(--vibe-action-fg)}
.wr-menu div p{margin:0 0 1.1rem;text-align:center;line-height:1.35}
.wr-menu b{display:block;font-weight:400;font-size:1.15rem;color:var(--vibe-window-fg)}
.wr-menu em{font-size:.95rem;color:var(--vibe-muted-fg)}
.wr-card{margin:0 clamp(1.2rem,5vw,4rem) 2.4rem;padding:1.2rem 1.6rem;border-left:3px solid var(--vibe-action-fg);background:var(--vibe-quote-bg);font:italic 300 1.3rem/1.5 var(--font-body);color:var(--vibe-quote-text)}
.wr-card cite{display:block;margin-top:.5rem;font:400 .72rem "Lato",sans-serif;letter-spacing:.2em;text-transform:uppercase;font-style:normal;color:var(--vibe-weekday-header)}
.wr-foot{padding:1.2rem clamp(1.2rem,5vw,4rem) 2rem;border-top:1px solid var(--vibe-border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;font:400 .7rem "Lato",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
@media(max-width:800px){.wr-hero{grid-template-columns:1fr}.wr-portrait{max-width:15rem;margin-bottom:2rem}.wr-menu{grid-template-columns:1fr}.wr-menu hr{display:none}.wr-top nav{display:none}}
`,
  body: () => `
<div class="wr">
  <header class="wr-top"><b>THE WALNUT ROOM</b><nav aria-label="Primary"><a href="#tonight">Tonight</a><a href="#cellar">Cellar</a><a href="#house">The house</a><a href="#proposers">Proposers</a></nav></header>
  <section class="wr-hero">
    <div>
      <small>Members' dining club · est. 1887</small>
      <h1>Dinner is at eight, <em>and has been for a century</em></h1>
      <p>Wood panelling, deep leather, a fire that someone has been tending since breakfast. The Walnut Room asks very little of you except that you arrive on time and leave late.</p>
    </div>
    <figure class="wr-portrait" style="margin:0" aria-hidden="true"><div></div><span>Founder · Hon. A. Wynfield</span></figure>
  </section>
  <section class="wr-menu" id="tonight">
    <div><h2>TO BEGIN</h2><p><b>Potted shrimp on brown toast</b><em>mace butter, watercress</em></p><p><b>Game consommé</b><em>sherry, a single quenelle</em></p><p><b>Dressed crab</b><em>brown meat, lemon, rye</em></p></div>
    <hr>
    <div><h2>TO FOLLOW</h2><p><b>Roast saddle of venison</b><em>red cabbage, juniper, claret jus</em></p><p><b>Steak and kidney pudding</b><em>suet crust, bone-marrow gravy</em></p><p><b>Treacle tart, clotted cream</b><em>served with an apology for the calories</em></p></div>
  </section>
  <aside class="wr-card" id="cellar">"The port goes to the left. It has always gone to the left, and the club will not be argued out of it."<cite>— from the house rules, 1902</cite></aside>
  <footer class="wr-foot" id="house"><span>The Walnut Room · 9 Pall Chapel Row · members and guests</span><span id="proposers">Dress code · Proposers · Club history</span></footer>
</div>`,
  div: () => `
<div class="lf-wr" data-lookfeel-div="dark-heir">
<style>
.lf-wr{font-family:var(--font-body);background:repeating-linear-gradient(90deg,var(--vibe-window-bg) 0 5rem,var(--vibe-panel-bg) 5rem calc(5rem + 2px));color:var(--vibe-window-fg);padding:1rem 1.2rem}
.lf-wr-t{display:flex;justify-content:space-between;align-items:baseline;font:700 1.05rem var(--font-display);letter-spacing:.14em;color:var(--vibe-chart-highlight)}
.lf-wr-t span{font:400 .56rem "Lato",sans-serif;letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.lf-wr h4{margin:.9rem 0 .8rem;font:400 1.5rem/1.1 var(--font-display);max-width:16ch}
.lf-wr h4 em{font-family:var(--font-body);color:var(--vibe-chart-highlight)}
.lf-wr-m{padding:.8rem 1rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);outline:1px solid var(--vibe-action-fg);outline-offset:-.35rem;text-align:center;font-size:.9rem;line-height:1.4;color:var(--vibe-quote-text)}
.lf-wr-m b{display:block;font-weight:400;color:var(--vibe-window-fg)}
</style>
  <div class="lf-wr-t">THE WALNUT ROOM<span>est. 1887</span></div>
  <h4>Dinner is at eight, <em>and has been for a century</em></h4>
  <div class="lf-wr-m"><b>Roast saddle of venison</b>red cabbage, juniper, claret jus</div>
</div>`,
};
