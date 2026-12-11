/** Resident Evil — heritage-estate tour brochure for a mountain mansion. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Special+Elite&family=Cormorant+SC:wght@500;700",
  fontVars: `--font-display:"Cormorant SC",Georgia,serif;--font-body:"Special Elite","Courier New",monospace;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:15px/1.65 var(--font-body)}
a{color:var(--vibe-chart-highlight)}
.re-top{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:1rem clamp(1.2rem,4vw,3rem);background:var(--vibe-prompt-bg);border-bottom:2px solid var(--vibe-action-fg)}
.re-seal{font:700 1.5rem/1 var(--font-display);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-window-fg)}
.re-seal small{display:block;font:italic 400 .8rem/1.3 var(--font-body);letter-spacing:.04em;text-transform:none;color:var(--vibe-muted-fg);margin-top:.25rem}
.re-nav{display:flex;gap:1.3rem;flex-wrap:wrap;font:500 .9rem var(--font-display);letter-spacing:.2em;text-transform:uppercase}
.re-nav a{color:var(--vibe-muted-fg);text-decoration:none}
.re-nav a.on{color:var(--vibe-action-fg)}
.re-hall{position:relative;padding:clamp(3rem,8vw,6rem) clamp(1.2rem,4vw,3rem);background:radial-gradient(ellipse at 50% 0,var(--vibe-interval-bg),transparent 60%),linear-gradient(180deg,var(--vibe-surface-bg),var(--vibe-window-bg));text-align:center;border-bottom:1px solid var(--vibe-border)}
.re-hall h1{margin:0;font:500 clamp(2.6rem,8vw,6rem)/.95 var(--font-display);letter-spacing:.12em;text-transform:uppercase}
.re-hall h1 em{display:block;font-style:normal;color:var(--vibe-action-fg);font-size:.45em;letter-spacing:.5em;margin-bottom:.6rem}
.re-hall p{max-width:36rem;margin:1.3rem auto 0;font-style:italic;color:var(--vibe-muted-fg)}
.re-btn{display:inline-block;margin-top:1.6rem;padding:.8rem 1.6rem;border:1px solid var(--vibe-action-fg);color:var(--vibe-window-fg);text-decoration:none;font:500 .9rem var(--font-display);letter-spacing:.3em;text-transform:uppercase;background:var(--vibe-quote-bg)}
.re-plan{display:grid;grid-template-columns:1.1fr .9fr;gap:2rem;padding:3rem clamp(1.2rem,4vw,3rem)}
.re-map{display:grid;grid-template-columns:repeat(6,1fr);grid-auto-rows:3rem;gap:3px;padding:.8rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.re-map i{border:1px solid var(--vibe-border);background:var(--vibe-surface-bg);display:flex;align-items:center;justify-content:center;font:italic .7rem var(--font-body);color:var(--vibe-muted-fg)}
.re-map i.k{background:var(--vibe-interval-bg);color:var(--vibe-interval-fg)}
.re-map i.r{background:var(--vibe-quote-bg);color:var(--vibe-chart-highlight);border-color:var(--vibe-quote-glow)}
.re-map .hall{grid-column:2/6;grid-row:2}.re-map .dining{grid-column:1/3;grid-row:1}.re-map .lib{grid-column:3/5;grid-row:1}.re-map .gal{grid-column:5/7;grid-row:1}.re-map .cour{grid-column:1/2;grid-row:3/5}.re-map .lab{grid-column:2/4;grid-row:3/5}.re-map .crypt{grid-column:4/7;grid-row:3/5}
.re-info h2{margin:0 0 .8rem;font:500 1.6rem/1.1 var(--font-display);letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.re-info ol{margin:0;padding:0;list-style:none;counter-reset:s}
.re-info li{counter-increment:s;padding:.7rem 0 .7rem 2.8rem;border-bottom:1px solid var(--vibe-border);position:relative}
.re-info li::before{content:counter(s,upper-roman);position:absolute;left:0;top:.7rem;font:700 1rem var(--font-display);color:var(--vibe-action-fg)}
.re-info li b{display:block;font:500 1.05rem var(--font-display);letter-spacing:.1em;text-transform:uppercase}
.re-tape{margin:0 clamp(1.2rem,4vw,3rem) 2rem;padding:1.3rem 1.5rem;background:var(--vibe-quote-bg);border:1px solid var(--vibe-quote-glow);color:var(--vibe-quote-text);font:.95rem/1.7 var(--font-body);display:grid;grid-template-columns:auto 1fr;gap:1.2rem;align-items:center}
.re-tape strong{font:700 .85rem var(--font-display);letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-chart-highlight);padding:.5rem .8rem;border:1px dashed var(--vibe-chart-highlight)}
.re-foot{padding:1.2rem clamp(1.2rem,4vw,3rem) 2rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem;font-size:.85rem;color:var(--vibe-muted-fg);border-top:1px solid var(--vibe-border)}
@media(max-width:800px){.re-plan{grid-template-columns:1fr}.re-tape{grid-template-columns:1fr}}
`,
  body: () => `
<main>
  <header class="re-top">
    <div class="re-seal">Arklay Heritage<small>guided estate tours · by lantern only</small></div>
    <nav class="re-nav" aria-label="Primary"><a class="on" href="#">Estate</a><a href="#plan">Floor plan</a><a href="#tape">Field notes</a><a href="#book">Book</a></nav>
  </header>
  <section class="re-hall">
    <h1><em>est. 1967</em>The Mountain<br>Mansion</h1>
    <p>A hunting lodge turned residence turned very private research seat. Tour the main hall, the east gallery and the garden crypt with a licensed guide — please stay on the carpet.</p>
    <a class="re-btn" href="#book">Reserve a tour</a>
  </section>
  <section class="re-plan" id="plan">
    <div class="re-map" aria-label="Ground floor plan">
      <i class="dining">Dining</i><i class="lib k">Library</i><i class="gal">Gallery</i>
      <i class="hall r">Main hall</i>
      <i class="cour">Court</i><i class="lab k">Lab stair</i><i class="crypt">Garden crypt</i>
    </div>
    <div class="re-info">
      <h2>The Route</h2>
      <ol>
        <li><b>Main hall</b>Grand stair, a clock that is always correct, and an emblem you will be asked not to touch.</li>
        <li><b>East gallery</b>Portraits of the trustees. Their eyes are painted, we assure you.</li>
        <li><b>Library</b>Locked shelves. Ask your guide about the red volume.</li>
        <li><b>Garden crypt</b>Optional. Torches provided. Waivers required.</li>
      </ol>
    </div>
  </section>
  <aside class="re-tape" id="tape"><strong>Ribbon 3 / 3</strong><span>Typewriter room: you may save your name in the guest ledger. Ink ribbons are sold at the lodge, one per visitor, while supplies last.</span></aside>
  <footer class="re-foot" id="book"><span>Arklay Heritage Trust · Route 7 north, past the last petrol station</span><span>Tours depart 09:00 · 13:00 · dusk</span></footer>
</main>`,
  div: () => `
<div class="lf-re" data-lookfeel-div="resident-evil">
<style>
.lf-re{font:13px/1.5 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-re-top{display:flex;justify-content:space-between;align-items:baseline;padding:.7rem 1rem;background:var(--vibe-prompt-bg);border-bottom:2px solid var(--vibe-action-fg)}
.lf-re-top b{font:700 1.1rem var(--font-display);letter-spacing:.18em;text-transform:uppercase}
.lf-re-top span{font:italic .75rem var(--font-body);color:var(--vibe-muted-fg)}
.lf-re-hall{padding:1.4rem 1rem;text-align:center;background:radial-gradient(ellipse at 50% 0,var(--vibe-interval-bg),transparent 65%),var(--vibe-surface-bg)}
.lf-re-hall h3{margin:0;font:500 1.9rem/1 var(--font-display);letter-spacing:.12em;text-transform:uppercase}
.lf-re-hall p{margin:.5rem auto 0;max-width:24rem;font-style:italic;font-size:.82rem;color:var(--vibe-muted-fg)}
.lf-re-row{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;padding:.7rem}
.lf-re-row div{padding:.55rem .6rem;border:1px solid var(--vibe-border);background:var(--vibe-card-bg);font-size:.78rem}
.lf-re-row b{display:block;font:500 .85rem var(--font-display);letter-spacing:.12em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.lf-re-note{margin:0 .7rem .7rem;padding:.6rem .8rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border:1px solid var(--vibe-quote-glow);font:.76rem/1.5 var(--font-body)}
@media(max-width:560px){.lf-re-row{grid-template-columns:1fr}}
</style>
  <div class="lf-re-top"><b>Arklay Heritage</b><span>guided estate tours</span></div>
  <div class="lf-re-hall"><h3>The Mountain Mansion</h3><p>Main hall, east gallery, garden crypt — please stay on the carpet.</p></div>
  <div class="lf-re-row"><div><b>Main hall</b>Always-correct clock</div><div><b>Library</b>Ask about the red volume</div><div><b>Crypt</b>Torches provided</div></div>
  <div class="lf-re-note">Ink ribbons sold at the lodge, one per visitor.</div>
</div>`,
};
