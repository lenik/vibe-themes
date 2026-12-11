/** Turkey (Light) — Çay Bahçesi Üsküdar: Bosphorus tea garden with Iznik tile bands and tulip glasses. */
export default {
  fonts: "Fraunces:ital,wght@0,400;0,700;1,400&family=Hanken+Grotesk:wght@300;400;500;700",
  fontVars: `--font-display:"Fraunces",Georgia,serif;--font-body:"Hanken Grotesk",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.cb-tile{height:3rem;background:
  radial-gradient(circle at 50% 0,var(--vibe-window-bg) 0 .5rem,transparent .55rem) 0 100%/2rem 1.5rem repeat-x,
  radial-gradient(circle at 50% 100%,var(--vibe-interval-fg) 0 .4rem,transparent .45rem) 0 0/2rem 1.5rem repeat-x,
  var(--vibe-action-fg);border-bottom:4px solid var(--vibe-chart-highlight)}
.cb-hero{display:grid;grid-template-columns:1.3fr 1fr;max-width:66rem;margin:0 auto;padding:3rem 1.2rem 2rem;gap:2.5rem;align-items:center}
.cb-hero h1{margin:0;font:700 clamp(2.5rem,6.5vw,4.6rem)/1.02 var(--font-display);color:var(--vibe-chart-highlight)}
.cb-hero h1 em{color:var(--vibe-action-fg)}
.cb-hero p{margin:1.2rem 0 0;max-width:30rem;line-height:1.8;color:var(--vibe-muted-fg)}
.cb-loc{display:inline-block;margin-top:1.4rem;padding:.5rem 1rem;border:1px solid var(--vibe-border);font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.cb-glass{justify-self:center;position:relative;width:8rem}
.cb-cup{height:11rem;margin:0 1.4rem;border-radius:.4rem .4rem 3rem 3rem/.4rem .4rem 4rem 4rem;background:linear-gradient(180deg,transparent 12%,var(--vibe-action-fg) 12%);border:2px solid var(--vibe-chart-highlight);position:relative}
.cb-cup::after{content:"";position:absolute;left:10%;right:10%;top:40%;height:.35rem;background:var(--vibe-window-bg);opacity:.5;border-radius:1rem}
.cb-saucer{height:.9rem;margin-top:-.2rem;border-radius:50%;background:var(--vibe-interval-fg);border:2px solid var(--vibe-chart-highlight)}
.cb-sugar{position:absolute;right:-.6rem;top:-.8rem;width:1.3rem;height:1.3rem;background:var(--vibe-surface-bg);border:1px solid var(--vibe-border);transform:rotate(18deg)}
.cb-grid{max-width:66rem;margin:1rem auto 3rem;padding:0 1.2rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem}
.cb-grid article{padding:1.4rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-bottom:5px solid var(--vibe-action-fg)}
.cb-grid article:nth-child(2){border-bottom-color:var(--vibe-interval-fg)}.cb-grid article:nth-child(3){border-bottom-color:var(--vibe-weekday-header)}
.cb-grid b{display:block;font:700 1.3rem var(--font-display);margin-bottom:.4rem;color:var(--vibe-window-fg)}
.cb-grid p{margin:0;font-size:.9rem;line-height:1.75;color:var(--vibe-muted-fg)}
.cb-grid small{display:block;margin-top:.8rem;font-size:.7rem;letter-spacing:.16em;text-transform:uppercase;color:var(--vibe-action-fg)}
.cb-ferry{padding:1.4rem 1.6rem;text-align:center;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:italic 400 1.3rem/1.6 var(--font-display)}
@media(max-width:760px){.cb-hero,.cb-grid{grid-template-columns:1fr}}
`,
  body: () => `
<div class="cb-tile"></div>
<section class="cb-hero">
  <div><h1>Boğaz'a karşı, <em>ince belli</em> bir bardak.</h1><p>Plane trees, green iron chairs, and a tea waiter who brings your glass without being asked. Ferries cross every fifteen minutes; the conversation takes longer.</p><span class="cb-loc">Üsküdar · İstanbul · 08:00 – 01:00</span></div>
  <div class="cb-glass" aria-hidden="true"><i class="cb-sugar"></i><div class="cb-cup"></div><div class="cb-saucer"></div></div>
</section>
<section class="cb-grid">
  <article><b>Demli çay</b><p>Brewed double-pot: the strong below, hot water above. Say “açık” for light, “koyu” for dark.</p><small>10 ₺</small></article>
  <article><b>Simit &amp; peynir</b><p>Sesame ring still warm from the baker across the street, white cheese, tomato and fresh dill.</p><small>35 ₺</small></article>
  <article><b>Tavla tablosu</b><p>Backgammon boards hang by the door. Sit, roll, and accept being beaten by someone's grandfather.</p><small>ücretsiz</small></article>
</section>
<div class="cb-ferry">“Bir çay, bir vapur, bir sohbet — acele eden kaybeder.”</div>`,
  div: () => `
<div class="lf-cb" data-lookfeel-div="country-turkey">
<style>
.lf-cb{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-cb-t{height:1.6rem;background:radial-gradient(circle at 50% 100%,var(--vibe-interval-fg) 0 .3rem,transparent .35rem) 0 0/1.4rem 1rem repeat-x,var(--vibe-action-fg);border-bottom:3px solid var(--vibe-chart-highlight)}
.lf-cb-c{display:grid;grid-template-columns:1fr auto;gap:1rem;align-items:center;padding:1.1rem 1.3rem}
.lf-cb-c b{font:700 1.5rem/1.05 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-cb-c p{margin:.4rem 0 0;font-size:.78rem;line-height:1.6;color:var(--vibe-muted-fg)}
.lf-cb-g{width:3.2rem;height:4.4rem;border-radius:.2rem .2rem 1.4rem 1.4rem/.2rem .2rem 1.8rem 1.8rem;background:linear-gradient(180deg,transparent 12%,var(--vibe-action-fg) 12%);border:2px solid var(--vibe-chart-highlight)}
</style>
<div class="lf-cb-t"></div>
<div class="lf-cb-c"><div><b>Çay Bahçesi Üsküdar</b><p>Plane trees, green chairs, a ferry every fifteen minutes.</p></div><div class="lf-cb-g"></div></div>
</div>`,
};
