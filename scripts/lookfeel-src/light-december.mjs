/** December (Light) — Julmarknad in the old town: striped-awning stalls, advent calendar, glögg & julbord board. */
export default {
  fonts: "Rufina:wght@400;700&family=Mulish:wght@400;600;700",
  fontVars: `--font-display:"Rufina",Georgia,serif;--font-body:"Mulish",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.jm-top{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.9rem clamp(1rem,4vw,3rem);background:var(--vibe-card-bg);border-bottom:1px solid var(--vibe-border)}
.jm-top b{font:700 1.4rem var(--font-display);color:var(--vibe-chart-highlight)}
.jm-top nav{display:flex;gap:1.2rem;font-size:.8rem;font-weight:700;letter-spacing:.06em}.jm-top a{color:var(--vibe-muted-fg);text-decoration:none}
.jm-intro{padding:clamp(1.6rem,5vw,3.4rem) clamp(1rem,5vw,4rem) 1.6rem;text-align:center;background:linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-window-bg))}
.jm-intro small{font-size:.72rem;letter-spacing:.3em;text-transform:uppercase;font-weight:700;color:var(--vibe-action-fg)}
.jm-intro h1{margin:.4rem 0;font:700 clamp(2.4rem,7vw,5rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.jm-intro p{margin:0 auto;max-width:34rem;line-height:1.7;color:var(--vibe-muted-fg)}
.jm-street{display:grid;grid-template-columns:repeat(4,1fr);gap:.6rem;padding:0 clamp(.6rem,3vw,2.4rem)}
.jm-stall{background:var(--vibe-surface-bg);border:1px solid var(--vibe-border);border-top:0}
.jm-awn{height:3rem;background:repeating-linear-gradient(90deg,var(--vibe-action-fg) 0 1.2rem,var(--vibe-card-bg) 1.2rem 2.4rem);border-radius:0 0 1.6rem 1.6rem/0 0 1rem 1rem;box-shadow:0 .4rem 0 color-mix(in srgb,var(--vibe-border) 70%,transparent)}
.jm-stall:nth-child(even) .jm-awn{background:repeating-linear-gradient(90deg,var(--vibe-chart-highlight) 0 1.2rem,var(--vibe-card-bg) 1.2rem 2.4rem)}
.jm-stall div{padding:1.1rem 1rem 1.2rem}
.jm-stall em{font-style:normal;font-size:.64rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg);font-weight:700}
.jm-stall b{display:block;margin:.3rem 0;font:700 1.15rem var(--font-display)}
.jm-stall span{font-size:.82rem;line-height:1.55;color:var(--vibe-muted-fg)}
.jm-adv{padding:2.4rem clamp(1rem,4vw,3rem)}
.jm-adv h2,.jm-menu h2{margin:0 0 1rem;font:700 1.55rem var(--font-display);color:var(--vibe-chart-highlight)}
.jm-doors{display:grid;grid-template-columns:repeat(8,1fr);gap:.5rem}
.jm-doors i{aspect-ratio:3/4;display:flex;align-items:flex-end;justify-content:flex-start;padding:.4rem .5rem;border:2px solid var(--vibe-border);border-radius:.25rem .25rem 0 0;background:var(--vibe-card-bg);font:700 1.1rem var(--font-display);font-style:normal;color:var(--vibe-muted-fg)}
.jm-doors i.open{background:radial-gradient(circle at 50% 70%,var(--vibe-quote-glow),var(--vibe-action-fg));border-color:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.jm-doors i.now{background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);border-color:var(--vibe-chart-highlight);box-shadow:0 0 0 .2rem var(--vibe-surface-bg),0 0 0 .35rem var(--vibe-action-fg)}
.jm-menu{padding:0 clamp(1rem,4vw,3rem) 3rem;display:grid;grid-template-columns:1fr 1fr;gap:2rem}
.jm-list{margin:0;padding:0;list-style:none}
.jm-list li{display:flex;justify-content:space-between;gap:1rem;padding:.65rem 0;border-bottom:1px dashed var(--vibe-border)}
.jm-list b{font-weight:700}.jm-list span{color:var(--vibe-muted-fg);font-size:.84rem;display:block}
.jm-list em{font:700 1rem var(--font-display);font-style:normal;color:var(--vibe-action-fg);white-space:nowrap}
.jm-foot{padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.76rem;color:var(--vibe-muted-fg)}
@media(max-width:860px){.jm-street{grid-template-columns:1fr 1fr}.jm-doors{grid-template-columns:repeat(6,1fr)}.jm-menu{grid-template-columns:1fr}}
`,
  body: () => `
<main>
  <header class="jm-top"><b>Stortorgets Julmarknad</b><nav aria-label="Primary"><a href="#stalls">Stånd</a><a href="#advent">Advent</a><a href="#meny">Glögg &amp; julbord</a></nav></header>
  <section class="jm-intro"><small>Gamla stan · Stockholm</small><h1>God Jul på torget</h1><p>Röda stugor, doften av kanel och brända mandlar. Kl. 11 öppnar marknaden; kl. 15 är det redan blå timme och alla lyktor tänds.</p></section>
  <section class="jm-street" id="stalls">
    <div class="jm-stall"><div class="jm-awn"></div><div><em>Stånd 4</em><b>Julgransprydnader</b><span>Halmbockar, glaskulor, röda trähjärtan från Dalarna.</span></div></div>
    <div class="jm-stall"><div class="jm-awn"></div><div><em>Stånd 9</em><b>Lussekatter</b><span>Saffransbullar med russin, varma från ugnen varje timme.</span></div></div>
    <div class="jm-stall"><div class="jm-awn"></div><div><em>Stånd 12</em><b>Ull &amp; vantar</b><span>Handstickade vantar med nordiska mönster. Ett par per barn.</span></div></div>
    <div class="jm-stall"><div class="jm-awn"></div><div><em>Stånd 17</em><b>Kringlor &amp; honung</b><span>Julhonung och ljus av bivax — välj doft själv.</span></div></div>
  </section>
  <section class="jm-adv" id="advent">
    <h2>Adventskalendern · 11 december</h2>
    <div class="jm-doors">
      ${Array.from({ length: 24 }, (_, i) => `<i class="${i + 1 < 11 ? "open" : i + 1 === 11 ? "now" : ""}">${i + 1}</i>`).join("")}
    </div>
  </section>
  <section class="jm-menu" id="meny">
    <div><h2>Glögg-baren</h2>
      <ul class="jm-list"><li><div><b>Klassisk glögg</b><span>Rött vin, kardemumma, mandel &amp; russin</span></div><em>45 kr</em></li><li><div><b>Vit glögg</b><span>Äpple, ingefära, pomerans</span></div><em>45 kr</em></li><li><div><b>Alkoholfri</b><span>Blåbär &amp; svartvinbär</span></div><em>35 kr</em></li></ul></div>
    <div><h2>Julbord idag</h2>
      <ul class="jm-list"><li><div><b>Sill i tre sorter</b><span>Senap, dill, inlagd</span></div><em>jul</em></li><li><div><b>Köttbullar &amp; prinskorv</b><span>Med lingon</span></div><em>jul</em></li><li><div><b>Risgrynsgröt</b><span>En mandel gömd i skålen</span></div><em>jul</em></li></ul></div>
  </section>
  <footer class="jm-foot">Öppet 11–19 · Lucia 13 dec kl. 17 · Husdjur välkomna i koppel</footer>
</main>`,
  div: () => `
<div class="lf-jm" data-lookfeel-div="light-december">
<style>
.lf-jm{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-jm-h{padding:.9rem 1rem .5rem;text-align:center;background:linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-window-bg))}
.lf-jm-h small{font-size:.6rem;letter-spacing:.28em;text-transform:uppercase;font-weight:700;color:var(--vibe-action-fg)}
.lf-jm-h b{display:block;font:700 1.7rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-jm-s{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;padding:0 1rem}
.lf-jm-s div{background:var(--vibe-surface-bg);border:1px solid var(--vibe-border);border-top:0;font-size:.72rem;color:var(--vibe-muted-fg)}
.lf-jm-s i{display:block;height:1.8rem;background:repeating-linear-gradient(90deg,var(--vibe-action-fg) 0 .8rem,var(--vibe-card-bg) .8rem 1.6rem);border-radius:0 0 1rem 1rem/0 0 .6rem .6rem}
.lf-jm-s div:nth-child(2) i{background:repeating-linear-gradient(90deg,var(--vibe-chart-highlight) 0 .8rem,var(--vibe-card-bg) .8rem 1.6rem)}
.lf-jm-s span{display:block;padding:.6rem .7rem}.lf-jm-s b{display:block;font:700 .9rem var(--font-display);color:var(--vibe-window-fg)}
.lf-jm-d{display:grid;grid-template-columns:repeat(12,1fr);gap:.3rem;padding:.8rem 1rem 1rem}
.lf-jm-d i{aspect-ratio:3/4;border:2px solid var(--vibe-border);border-radius:.2rem .2rem 0 0;background:var(--vibe-card-bg);font:700 .66rem var(--font-display);font-style:normal;padding:.15rem .25rem;display:flex;align-items:flex-end;color:var(--vibe-muted-fg)}
.lf-jm-d i.o{background:radial-gradient(circle at 50% 70%,var(--vibe-quote-glow),var(--vibe-action-fg));border-color:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
@media(max-width:560px){.lf-jm-s{grid-template-columns:1fr}.lf-jm-d{grid-template-columns:repeat(8,1fr)}}
</style>
  <div class="lf-jm-h"><small>Gamla stan</small><b>God Jul på torget</b></div>
  <div class="lf-jm-s"><div><i></i><span><b>Lussekatter</b>Stånd 9</span></div><div><i></i><span><b>Ull &amp; vantar</b>Stånd 12</span></div><div><i></i><span><b>Glögg-baren</b>45 kr</span></div></div>
  <div class="lf-jm-d">${Array.from({ length: 24 }, (_, i) => `<i${i < 11 ? ' class="o"' : ""}>${i + 1}</i>`).join("")}</div>
</div>`,
};
