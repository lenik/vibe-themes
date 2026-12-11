/** Italy (Light) — Bottega Cantagalli: Tuscan ceramics & olive-oil workshop under arches. */
export default {
  fonts: "Cormorant:ital,wght@0,500;0,700;1,500&family=Jost:wght@400;500",
  fontVars: `--font-display:"Cormorant",Georgia,serif;--font-body:"Jost",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.bc-head{text-align:center;padding:2.4rem 1rem 1.4rem}
.bc-head small{font-size:.68rem;letter-spacing:.4em;text-transform:uppercase;color:var(--vibe-action-fg)}
.bc-head h1{margin:.4rem 0 0;font:700 clamp(2.6rem,8vw,5.4rem)/1 var(--font-display);font-style:italic;color:var(--vibe-chart-highlight)}
.bc-arches{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(.8rem,3vw,2rem);max-width:62rem;margin:1rem auto 0;padding:0 1.2rem}
.bc-arch{background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-radius:50% 50% 0 0/30% 30% 0 0;padding:4.5rem 1.4rem 2rem;text-align:center;position:relative}
.bc-arch::before{content:"";position:absolute;left:50%;top:1.6rem;width:3.2rem;height:3.2rem;margin-left:-1.6rem;border-radius:50%;background:var(--vibe-action-fg);opacity:.85}
.bc-arch:nth-child(2)::before{background:var(--vibe-interval-fg)}.bc-arch:nth-child(3)::before{background:var(--vibe-weekday-header)}
.bc-arch:nth-child(2){margin-top:-1.6rem}
.bc-arch h2{margin:0 0 .5rem;font:700 1.7rem/1.1 var(--font-display);color:var(--vibe-window-fg)}
.bc-arch p{margin:0;font-size:.88rem;line-height:1.7;color:var(--vibe-muted-fg)}
.bc-arch b{display:block;margin-top:1rem;font:italic 500 1.1rem var(--font-display);color:var(--vibe-action-fg)}
.bc-floor{margin-top:0;padding:2.4rem 1.2rem;background:repeating-conic-gradient(var(--vibe-panel-bg) 0 25%,var(--vibe-surface-bg) 0 50%) 0 0/3rem 3rem;border-top:6px solid var(--vibe-border)}
.bc-floor div{max-width:40rem;margin:0 auto;padding:1.6rem 2rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);text-align:center;font:italic 500 1.5rem/1.5 var(--font-display)}
.bc-floor small{display:block;margin-top:.8rem;font:500 .7rem var(--font-body);letter-spacing:.2em;text-transform:uppercase}
@media(max-width:720px){.bc-arches{grid-template-columns:1fr}.bc-arch:nth-child(2){margin-top:0}}
`,
  body: () => `
<header class="bc-head"><small>Impruneta · Toscana · dal 1881</small><h1>Bottega Cantagalli</h1></header>
<section class="bc-arches">
  <article class="bc-arch"><h2>Terracotta</h2><p>Argilla di Impruneta, cotta a legna per quarantotto ore. Vasi che sopportano il gelo e le generazioni.</p><b>Tornio · martedì</b></article>
  <article class="bc-arch"><h2>Maiolica</h2><p>Smalto bianco di stagno, poi il pennello: limoni, pavoni, e un cobalto che cambia nel forno.</p><b>Pittura · giovedì</b></article>
  <article class="bc-arch"><h2>Olio nuovo</h2><p>Frantoio di famiglia: olive raccolte a mano a novembre, pressate a freddo prima di sera.</p><b>Assaggio · sabato</b></article>
</section>
<section class="bc-floor"><div>“Il vaso migliore è quello che tua nonna userebbe ancora.”<small>— Maestro Giulio, ceramista</small></div></section>`,
  div: () => `
<div class="lf-bc" data-lookfeel-div="country-italy">
<style>
.lf-bc{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);padding:1.2rem 1rem 0}
.lf-bc h4{margin:0 0 .8rem;text-align:center;font:italic 700 2rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-bc-a{display:grid;grid-template-columns:repeat(3,1fr);gap:.6rem}
.lf-bc-a div{padding:1.6rem .6rem .9rem;text-align:center;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-radius:50% 50% 0 0/28% 28% 0 0}
.lf-bc-a b{display:block;font:700 1.05rem var(--font-display)}
.lf-bc-a span{font-size:.68rem;color:var(--vibe-muted-fg)}
.lf-bc-f{height:1.4rem;margin-top:.9rem;background:repeating-conic-gradient(var(--vibe-panel-bg) 0 25%,var(--vibe-surface-bg) 0 50%) 0 0/1.4rem 1.4rem;border-top:3px solid var(--vibe-border)}
</style>
<h4>Bottega Cantagalli</h4>
<div class="lf-bc-a"><div><b>Terracotta</b><span>martedì</span></div><div><b>Maiolica</b><span>giovedì</span></div><div><b>Olio nuovo</b><span>sabato</span></div></div>
<div class="lf-bc-f"></div>
</div>`,
};
