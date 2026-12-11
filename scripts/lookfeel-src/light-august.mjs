/** August (Light) — Ferragosto at the lido: umbrella booking map, Pranzo menu, "chiuso per ferie" city shutters. */
export default {
  fonts: "Abril+Fatface&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400",
  fontVars: `--font-display:"Abril Fatface",Georgia,serif;--font-body:"DM Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.fg-head{display:grid;grid-template-columns:auto 1fr auto;gap:1.2rem;align-items:center;padding:.8rem clamp(1rem,4vw,3rem);background:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.fg-head b{font:400 1.5rem var(--font-display)}
.fg-head div{overflow:hidden;white-space:nowrap;font-size:.76rem;letter-spacing:.18em;text-transform:uppercase;font-weight:700;opacity:.92}
.fg-head span{padding:.3rem .8rem;border:2px solid currentColor;border-radius:2rem;font-size:.72rem;font-weight:700}
.fg-sign{display:flex;flex-wrap:wrap;gap:0;background:repeating-linear-gradient(90deg,var(--vibe-surface-bg) 0 2.2rem,var(--vibe-card-bg) 2.2rem 4.4rem);border-bottom:6px solid var(--vibe-chart-highlight)}
.fg-sign div{flex:1 1 14rem;padding:1.6rem 1.2rem;text-align:center;border-right:2px solid var(--vibe-border);font:400 1.2rem var(--font-display);color:var(--vibe-chart-highlight)}
.fg-sign small{display:block;margin-top:.4rem;font:500 .72rem var(--font-body);letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.fg-lido{padding:2.4rem clamp(1rem,4vw,3rem);display:grid;grid-template-columns:1.25fr 1fr;gap:2.4rem}
.fg-lido h1{margin:0 0 .5rem;font:400 clamp(2.4rem,6vw,4.4rem)/.96 var(--font-display);color:var(--vibe-chart-highlight)}
.fg-lido p{margin:0 0 1.2rem;line-height:1.65;color:var(--vibe-muted-fg);max-width:34rem}
.fg-map{display:grid;grid-template-columns:2rem repeat(8,1fr);gap:.4rem;padding:1rem;background:linear-gradient(180deg,var(--vibe-prompt-bg),var(--vibe-surface-bg) 80%);border:2px solid var(--vibe-window-fg)}
.fg-map .r{font:700 .78rem var(--font-body);display:flex;align-items:center;color:var(--vibe-muted-fg)}
.fg-map i{aspect-ratio:1;border-radius:50% 50% 0 0;background:conic-gradient(from 270deg at 50% 100%,var(--vibe-action-fg) 0 36deg,var(--vibe-card-bg) 36deg 72deg,var(--vibe-action-fg) 72deg 108deg,var(--vibe-card-bg) 108deg 144deg,var(--vibe-action-fg) 144deg 180deg);position:relative}
.fg-map i.t{background:conic-gradient(from 270deg at 50% 100%,var(--vibe-muted-fg) 0 36deg,var(--vibe-surface-bg) 36deg 72deg,var(--vibe-muted-fg) 72deg 108deg,var(--vibe-surface-bg) 108deg 144deg,var(--vibe-muted-fg) 144deg 180deg);opacity:.55}
.fg-map i::after{content:"";position:absolute;left:50%;bottom:-.3rem;width:2px;height:.6rem;background:var(--vibe-window-fg)}
.fg-legend{display:flex;gap:1.2rem;margin-top:.7rem;font-size:.74rem;color:var(--vibe-muted-fg)}
.fg-legend b{display:inline-block;width:.8rem;height:.8rem;border-radius:50% 50% 0 0;background:var(--vibe-action-fg);vertical-align:-.1rem;margin-right:.3rem}
.fg-legend b.t{background:var(--vibe-muted-fg);opacity:.55}
.fg-menu{align-self:start;padding:1.6rem 1.6rem 1.2rem;background:var(--vibe-card-bg);border:2px solid var(--vibe-window-fg);box-shadow:.5rem .5rem 0 var(--vibe-chart-highlight);transform:rotate(.8deg)}
.fg-menu h2{margin:0 0 .2rem;text-align:center;font:400 1.6rem var(--font-display);color:var(--vibe-chart-highlight)}
.fg-menu small{display:block;text-align:center;margin-bottom:1rem;font-size:.66rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.fg-menu dl{margin:0}.fg-menu dt{font-size:.66rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg);font-weight:700;margin-top:.8rem}
.fg-menu dd{margin:.15rem 0 0;font:italic 400 1rem var(--font-body)}
.fg-foot{padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.76rem;color:var(--vibe-muted-fg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem}
@media(max-width:860px){.fg-lido{grid-template-columns:1fr}.fg-head{grid-template-columns:auto 1fr}.fg-head span{display:none}}
`,
  body: () => `
<main>
  <header class="fg-head"><b>Lido Aurora</b><div>15 agosto · ferragosto · ombrelloni · cocomero · mare tutto il giorno ·</div><span>Prenota</span></header>
  <section class="fg-sign" aria-label="City shutters">
    <div>Chiuso per ferie<small>Panificio Rossi · fino al 28/08</small></div>
    <div>Torniamo a settembre<small>Farmacia · turno a Via Roma</small></div>
    <div>Arrivederci!<small>Ristorante Da Gino · riapre il 2/9</small></div>
  </section>
  <section class="fg-lido">
    <div>
      <h1>Tutti al mare.</h1>
      <p>Il quindici agosto la città si svuota e la costa si riempie. Scegli la tua fila prima di mezzogiorno — dalla prima, quella con i piedi in acqua, fino alla quarta, quella dell'ombra e della partita a carte.</p>
      <div class="fg-map" aria-label="Umbrella map">
        ${["A", "B", "C", "D"].map((r, ri) => `<span class="r">${r}</span>${Array.from({ length: 8 }, (_, c) => `<i${(ri * 3 + c * 5) % 7 < 3 ? ' class="t"' : ""}></i>`).join("")}`).join("")}
      </div>
      <div class="fg-legend"><span><b></b>libero</span><span><b class="t"></b>occupato</span><span>Fila A · prima linea</span></div>
    </div>
    <aside class="fg-menu">
      <h2>Pranzo di Ferragosto</h2><small>menù fisso · € 38</small>
      <dl>
        <dt>Antipasto</dt><dd>Insalata di mare, alici marinate</dd>
        <dt>Primo</dt><dd>Spaghetti alle vongole veraci</dd>
        <dt>Secondo</dt><dd>Fritto misto con limone</dd>
        <dt>Contorno</dt><dd>Pomodori di Pachino, basilico</dd>
        <dt>Dolce</dt><dd>Cocomero ghiacciato, granita al limone</dd>
      </dl>
    </aside>
  </section>
  <footer class="fg-foot"><span>Lido Aurora · Via del Mare 15 · cabine, doccia, bar</span><span>Aperto 8:00 – 20:00 · fuochi sul molo alle 22:30</span></footer>
</main>`,
  div: () => `
<div class="lf-fg" data-lookfeel-div="light-august">
<style>
.lf-fg{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-fg-h{display:flex;justify-content:space-between;align-items:center;padding:.6rem 1rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.lf-fg-h b{font:400 1.2rem var(--font-display)}.lf-fg-h span{font-size:.64rem;letter-spacing:.16em;text-transform:uppercase;font-weight:700}
.lf-fg-s{padding:.55rem 1rem;text-align:center;background:repeating-linear-gradient(90deg,var(--vibe-surface-bg) 0 1.6rem,var(--vibe-card-bg) 1.6rem 3.2rem);border-bottom:4px solid var(--vibe-chart-highlight);font:400 .95rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-fg-b{display:grid;grid-template-columns:1.2fr 1fr;gap:1rem;padding:1rem}
.lf-fg-b h4{margin:0 0 .5rem;font:400 1.7rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-fg-m{display:grid;grid-template-columns:repeat(8,1fr);gap:.25rem}
.lf-fg-m i{aspect-ratio:1;border-radius:50% 50% 0 0;background:var(--vibe-action-fg)}.lf-fg-m i.t{background:var(--vibe-muted-fg);opacity:.5}
.lf-fg-c{padding:.8rem 1rem;background:var(--vibe-card-bg);border:2px solid var(--vibe-window-fg);box-shadow:.3rem .3rem 0 var(--vibe-chart-highlight);font:italic 400 .8rem/1.6 var(--font-body)}
.lf-fg-c b{display:block;font:400 1rem var(--font-display);color:var(--vibe-chart-highlight);font-style:normal}
@media(max-width:560px){.lf-fg-b{grid-template-columns:1fr}}
</style>
  <div class="lf-fg-h"><b>Lido Aurora</b><span>15 agosto</span></div>
  <div class="lf-fg-s">Chiuso per ferie — tutti al mare</div>
  <div class="lf-fg-b"><div><h4>Tutti al mare.</h4><div class="lf-fg-m">${Array.from({ length: 24 }, (_, i) => `<i${i % 5 < 2 ? ' class="t"' : ""}></i>`).join("")}</div></div><div class="lf-fg-c"><b>Pranzo di Ferragosto</b>Spaghetti alle vongole<br>Fritto misto · cocomero</div></div>
</div>`,
};
