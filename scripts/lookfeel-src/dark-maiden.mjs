/** Maiden (Dark) — The Candle Archive: a lamplit manuscript reading room, wax seals and marginalia. */
export default {
  fonts: "IM+Fell+English:ital@0;1&family=IM+Fell+English+SC&family=Spectral:wght@300;400",
  fontVars: `--font-display:"IM Fell English",Georgia,serif;--font-body:"Spectral",Georgia,serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-weight:300}
.ca{min-height:100vh;display:grid;grid-template-columns:15rem minmax(0,1fr)}
.ca-spine{position:sticky;top:0;height:100vh;padding:2rem 1.4rem;background:linear-gradient(180deg,var(--vibe-panel-bg),var(--vibe-window-bg));border-right:1px solid var(--vibe-border);display:flex;flex-direction:column;gap:1.8rem}
.ca-seal{width:4.2rem;height:4.2rem;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,var(--vibe-chart-highlight),var(--vibe-action-fg) 70%);color:var(--vibe-surface-bg);font:italic 400 1.9rem var(--font-display);box-shadow:0 .3rem 1rem color-mix(in srgb,var(--vibe-quote-glow) 35%,transparent),inset 0 0 0 .3rem color-mix(in srgb,var(--vibe-surface-bg) 18%,transparent)}
.ca-name{font:400 1.35rem/1.15 var(--font-display);color:var(--vibe-chart-highlight)}
.ca-name small{display:block;margin-top:.4rem;font:300 .72rem var(--font-body);letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.ca-spine nav{display:flex;flex-direction:column;gap:.7rem;font:italic 400 1rem var(--font-display)}
.ca-spine nav a{color:var(--vibe-interval-fg);text-decoration:none}
.ca-spine nav a[aria-current]{color:var(--vibe-chart-highlight);padding-left:.8rem;border-left:2px solid var(--vibe-action-fg)}
.ca-lamp{margin-top:auto;font-size:.74rem;line-height:1.5;color:var(--vibe-muted-fg)}
.ca-page{padding:3rem clamp(1.4rem,5vw,4.5rem) 3rem}
.ca-folio{font:400 .78rem var(--font-body);letter-spacing:.28em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.ca-page h1{margin:.7rem 0 0;font:400 clamp(2.2rem,5vw,3.6rem)/1.05 var(--font-display);color:var(--vibe-chart-highlight);max-width:16ch}
.ca-sub{margin:.8rem 0 2rem;font:italic 400 1.1rem var(--font-display);color:var(--vibe-interval-fg)}
.ca-ms{display:grid;grid-template-columns:minmax(0,1fr) 13rem;gap:2rem;padding-top:1.6rem;border-top:1px solid var(--vibe-border)}
.ca-text{columns:2;column-gap:2.2rem;font-size:1.04rem;line-height:1.75;color:var(--vibe-quote-text);text-align:justify;hyphens:auto}
.ca-text p{margin:0 0 .9rem}
.ca-text p:first-child::first-letter{float:left;font:400 4rem/.85 var(--font-display);padding:.25rem .5rem 0 0;color:var(--vibe-action-fg)}
.ca-margin{font:italic 400 .88rem/1.55 var(--font-display);color:var(--vibe-weekday-header);border-left:1px solid var(--vibe-border);padding-left:1rem}
.ca-margin b{display:block;margin-bottom:.3rem;font:400 .68rem var(--font-body);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-quote-glow);font-style:normal}
.ca-margin p{margin:0 0 1.1rem}
.ca-shelf{margin-top:2.6rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--vibe-border);border:1px solid var(--vibe-border)}
.ca-vol{padding:1.1rem 1.2rem;background:var(--vibe-card-bg)}
.ca-vol em{font:400 .66rem var(--font-body);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-quote-glow);font-style:normal}
.ca-vol b{display:block;margin:.4rem 0;font:400 1.15rem/1.2 var(--font-display);color:var(--vibe-chart-highlight)}
.ca-vol span{font-size:.85rem;color:var(--vibe-muted-fg)}
.ca-foot{margin-top:2.4rem;font-size:.74rem;color:var(--vibe-muted-fg);font-style:italic}
@media(max-width:860px){.ca{grid-template-columns:1fr}.ca-spine{position:static;height:auto;flex-direction:row;flex-wrap:wrap;align-items:center}.ca-spine nav{flex-direction:row;flex-wrap:wrap}.ca-lamp{display:none}.ca-ms{grid-template-columns:1fr}.ca-text{columns:1}.ca-shelf{grid-template-columns:1fr}}
`,
  body: () => `
<div class="ca">
  <aside class="ca-spine">
    <div class="ca-seal">C</div>
    <div class="ca-name">The Candle Archive<small>diaries &amp; commonplace books</small></div>
    <nav aria-label="Primary"><a href="#reading" aria-current="page">Reading room</a><a href="#volumes">Volumes</a><a href="#hands">Hands &amp; inks</a><a href="#visit">Visit by lamplight</a></nav>
    <div class="ca-lamp">Open Thursday to Sunday, from dusk. Lamps provided; flames are not.</div>
  </aside>
  <main class="ca-page" id="reading">
    <div class="ca-folio">Folio 31 · recto · MS Hollis 1887</div>
    <h1>The honey-wax diary of Agnes Thorne</h1>
    <p class="ca-sub">transcribed by candle, with marginalia</p>
    <div class="ca-ms">
      <div class="ca-text">
        <p>Wednesday. The frost took the last of the sage and I let it go. Father is at his accounts; the house keeps the hush of a held breath. I have mended the grey gloves and told no one what is written in the lining.</p>
        <p>I find I write best when the lamp is low and the ink has begun to thicken, for the sentences come slower and more truly. Tonight I sealed a letter I shall not send, and kept the wax for the bottom of the drawer.</p>
        <p>Sunday: church, then a walk along the wall. A gold leaf stuck to my sleeve and I have pressed it here, between the lines, for luck.</p>
      </div>
      <aside class="ca-margin">
        <p><b>Marginal note</b>Seal: honey wax, impressed with a wren. Not the family arms.</p>
        <p><b>Ink</b>Iron-gall, rose-brown where it has aged. Sage-green underline in a later hand.</p>
      </aside>
    </div>
    <section class="ca-shelf" id="volumes">
      <article class="ca-vol"><em>Vol. II</em><b>Recipes against melancholy</b><span>Quince, rosewater, and one entry crossed out.</span></article>
      <article class="ca-vol"><em>Vol. VII</em><b>The garden book</b><span>Frost dates, grafts, and a pressed violet.</span></article>
      <article class="ca-vol"><em>Vol. IX</em><b>Letters unsent</b><span>Forty-one, tied with thread the color of old rose.</span></article>
    </section>
    <p class="ca-foot" id="visit">The Candle Archive holds 312 private diaries, 1790–1914. Reading by appointment; please do not breathe on the gilt.</p>
  </main>
</div>`,
  div: () => `
<div class="lf-ca" data-lookfeel-div="dark-maiden">
<style>
.lf-ca{display:grid;grid-template-columns:5.2rem 1fr;background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-weight:300}
.lf-ca-s{padding:1rem .8rem;background:var(--vibe-panel-bg);border-right:1px solid var(--vibe-border)}
.lf-ca-s i{display:grid;place-items:center;width:2.8rem;height:2.8rem;border-radius:50%;background:radial-gradient(circle at 35% 30%,var(--vibe-chart-highlight),var(--vibe-action-fg) 70%);color:var(--vibe-surface-bg);font:italic 400 1.3rem var(--font-display)}
.lf-ca-s span{display:block;margin-top:.6rem;font:400 .72rem/1.2 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-ca-m{padding:1rem 1.2rem}
.lf-ca-m small{font-size:.6rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.lf-ca-m h4{margin:.3rem 0 .5rem;font:400 1.4rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-ca-m p{margin:0;font-size:.82rem;line-height:1.6;color:var(--vibe-quote-text);border-left:1px solid var(--vibe-action-fg);padding-left:.7rem;font-style:italic}
</style>
  <div class="lf-ca-s"><i>C</i><span>The Candle Archive</span></div>
  <div class="lf-ca-m"><small>Folio 31 · MS Hollis 1887</small><h4>The honey-wax diary of Agnes Thorne</h4><p>I find I write best when the lamp is low and the ink has begun to thicken.</p></div>
</div>`,
};
