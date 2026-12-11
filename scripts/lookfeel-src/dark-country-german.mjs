/** Germany (Dark) — Nachtbäckerei Brandt: night-bakery chalkboard from the Black Forest. */
export default {
  fonts: "Rubik+Mono+One&family=Karla:wght@400;600&family=Caveat:wght@500;700",
  fontVars: `--font-display:"Rubik Mono One","Arial Black",sans-serif;--font-body:"Karla",system-ui,sans-serif;--font-hand:"Caveat",cursive;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.nb{max-width:60rem;margin:0 auto;padding:2rem 1.2rem 3rem}
.nb-sign{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.9rem 1.2rem;border:2px solid var(--vibe-action-fg);border-radius:.4rem;box-shadow:0 0 30px color-mix(in srgb,var(--vibe-action-fg) 30%,transparent),inset 0 0 14px color-mix(in srgb,var(--vibe-action-fg) 25%,transparent)}
.nb-sign b{font:400 clamp(1.1rem,3vw,1.7rem) var(--font-display);color:var(--vibe-action-fg);letter-spacing:.06em}
.nb-sign span{font-size:.75rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.nb-board{margin-top:2rem;display:grid;grid-template-columns:1fr 1fr;gap:0;background:var(--vibe-panel-bg);border:10px solid var(--vibe-border);border-radius:.3rem;padding:2rem}
.nb-col h2{margin:0 0 1rem;font:700 2rem/1 var(--font-hand);color:var(--vibe-chart-highlight);border-bottom:2px dashed var(--vibe-border);padding-bottom:.4rem}
.nb-col ul{list-style:none;margin:0;padding:0}
.nb-col li{display:flex;align-items:baseline;gap:.5rem;padding:.4rem 0;font:500 1.45rem/1.2 var(--font-hand);color:var(--vibe-window-fg)}
.nb-col li::after{content:"";order:2;flex:1;border-bottom:2px dotted var(--vibe-border)}
.nb-col li s{order:3;text-decoration:none;color:var(--vibe-action-fg)}
.nb-col+.nb-col{padding-left:2rem;border-left:2px dashed var(--vibe-border)}
.nb-note{margin:2rem 0 0;display:grid;grid-template-columns:1fr 1fr;gap:1.2rem}
.nb-note p{margin:0;padding:1.2rem;background:var(--vibe-card-bg);line-height:1.65;color:var(--vibe-muted-fg);border-left:4px solid var(--vibe-action-fg)}
.nb-note p:last-child{background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border-color:var(--vibe-quote-glow);font:700 1.5rem/1.2 var(--font-hand)}
@media(max-width:700px){.nb-board,.nb-note{grid-template-columns:1fr}.nb-col+.nb-col{padding:1.5rem 0 0;border:0}}
`,
  body: () => `
<main class="nb">
  <header class="nb-sign"><b>NACHT-BÄCKEREI BRANDT</b><span>offen 22 – 05 Uhr · Triberg</span></header>
  <section class="nb-board">
    <div class="nb-col"><h2>Frisch aus dem Steinofen</h2><ul><li>Schwarzwälder Landbrot<s>4,20</s></li><li>Laugenbrezel, groß<s>1,60</s></li><li>Dinkel-Roggen, 1 kg<s>5,10</s></li><li>Mohnschnecke<s>2,40</s></li></ul></div>
    <div class="nb-col"><h2>Für die Frühschicht</h2><ul><li>Butterbrezel + Kaffee<s>3,50</s></li><li>Quarkbällchen, 3 Stk.<s>2,90</s></li><li>Kirschtaschen<s>2,80</s></li><li>Brötchentüte (6)<s>3,00</s></li></ul></div>
  </section>
  <div class="nb-note">
    <p>Der Teig ruht vierundzwanzig Stunden. Ab Mitternacht klopfen die ersten Busfahrer ans Fenster — wir reichen die Tüten durch die Luke.</p>
    <p>Wer um vier Uhr noch wach ist, bekommt die Brezel gratis.</p>
  </div>
</main>`,
  div: () => `
<div class="lf-nb" data-lookfeel-div="dark-country-german">
<style>
.lf-nb{padding:1rem;background:var(--vibe-surface-bg);font-family:var(--font-body);color:var(--vibe-window-fg)}
.lf-nb-s{padding:.6rem .9rem;border:2px solid var(--vibe-action-fg);border-radius:.3rem;font:400 1rem var(--font-display);color:var(--vibe-action-fg);box-shadow:0 0 18px color-mix(in srgb,var(--vibe-action-fg) 30%,transparent)}
.lf-nb-b{margin-top:.8rem;padding:1rem 1.2rem;background:var(--vibe-panel-bg);border:6px solid var(--vibe-border)}
.lf-nb-b div{display:flex;gap:.5rem;font:500 1.25rem/1.4 var(--font-hand)}
.lf-nb-b div::after{content:"";order:2;flex:1;border-bottom:2px dotted var(--vibe-border);align-self:center}
.lf-nb-b s{order:3;text-decoration:none;color:var(--vibe-action-fg)}
</style>
<div class="lf-nb-s">NACHT-BÄCKEREI BRANDT</div>
<div class="lf-nb-b"><div>Landbrot<s>4,20</s></div><div>Laugenbrezel<s>1,60</s></div><div>Mohnschnecke<s>2,40</s></div></div>
</div>`,
};
