/** August (Dark) — Notte di San Lorenzo: shooting-star watch, hourly meteor chart, wish wall, sagra at the piazza. */
export default {
  fonts: "Cormorant+Infant:ital,wght@0,400;0,600;1,400&family=Josefin+Sans:wght@300;400;600",
  fontVars: `--font-display:"Cormorant Infant",Georgia,serif;--font-body:"Josefin Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.sl-sky{position:relative;overflow:hidden;min-height:min(80vh,36rem);display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(180deg,var(--vibe-window-bg),var(--vibe-prompt-bg) 120%)}
.sl-sky::before{content:"";position:absolute;inset:0;background-image:radial-gradient(1px 1px at 8% 14%,var(--vibe-window-fg),transparent),radial-gradient(1.5px 1.5px at 22% 40%,var(--vibe-window-fg),transparent),radial-gradient(1px 1px at 35% 8%,var(--vibe-window-fg),transparent),radial-gradient(2px 2px at 48% 26%,var(--vibe-quote-glow),transparent),radial-gradient(1px 1px at 62% 52%,var(--vibe-window-fg),transparent),radial-gradient(1.5px 1.5px at 74% 18%,var(--vibe-window-fg),transparent),radial-gradient(1px 1px at 88% 36%,var(--vibe-window-fg),transparent),radial-gradient(1.5px 1.5px at 93% 8%,var(--vibe-quote-glow),transparent),radial-gradient(1px 1px at 14% 70%,var(--vibe-window-fg),transparent),radial-gradient(1px 1px at 55% 78%,var(--vibe-window-fg),transparent);opacity:.8}
.sl-meteor{position:absolute;width:9rem;height:2px;background:linear-gradient(90deg,transparent,var(--vibe-quote-glow));transform:rotate(28deg);filter:drop-shadow(0 0 .4rem var(--vibe-quote-glow));animation:slm 7s linear infinite;opacity:0}
.sl-meteor.m1{top:14%;left:58%}.sl-meteor.m2{top:30%;left:20%;animation-delay:-3.5s;width:6rem}
@keyframes slm{0%{opacity:0;translate:0 0}6%{opacity:1}22%{opacity:0;translate:-8rem 4.4rem}100%{opacity:0}}
.sl-nav{position:relative;display:flex;justify-content:space-between;padding:1.1rem clamp(1rem,4vw,3rem);font-size:.72rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.sl-nav b{font:italic 600 1.3rem var(--font-display);letter-spacing:.02em;text-transform:none;color:var(--vibe-chart-highlight)}
.sl-copy{position:relative;padding:0 clamp(1rem,6vw,5rem) clamp(2rem,6vw,4rem)}
.sl-copy small{font-size:.74rem;letter-spacing:.34em;text-transform:uppercase;color:var(--vibe-action-fg)}
.sl-copy h1{margin:.5rem 0;font:italic 400 clamp(2.8rem,8vw,6rem)/.95 var(--font-display);max-width:12ch}
.sl-copy p{margin:0;max-width:30rem;line-height:1.8;font-size:1rem;font-weight:300;color:var(--vibe-muted-fg)}
.sl-chart{padding:2.2rem clamp(1rem,4vw,3rem) 1rem;display:grid;grid-template-columns:14rem 1fr;gap:2rem;align-items:end}
.sl-chart h2,.sl-wish h2{margin:0 0 .5rem;font:italic 400 1.6rem var(--font-display);color:var(--vibe-chart-highlight)}
.sl-chart p{margin:0;font-size:.82rem;line-height:1.7;color:var(--vibe-muted-fg)}
.sl-bars{display:flex;align-items:flex-end;gap:.5rem;height:9rem;padding:0 .5rem;border-bottom:1px solid var(--vibe-border)}
.sl-bars div{flex:1;position:relative;background:linear-gradient(180deg,var(--vibe-quote-glow),var(--vibe-action-fg));border-radius:2px 2px 0 0;min-height:.4rem}
.sl-bars span{position:absolute;bottom:-1.5rem;left:0;right:0;text-align:center;font-size:.66rem;color:var(--vibe-muted-fg)}
.sl-bars div.pk{box-shadow:0 0 1.2rem var(--vibe-quote-glow)}
.sl-wish{padding:2.8rem clamp(1rem,4vw,3rem) 3rem}
.sl-notes{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}
.sl-notes article{padding:1rem 1rem 1.2rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);position:relative}
.sl-notes article:nth-child(odd){transform:rotate(-1.2deg)}.sl-notes article:nth-child(even){transform:rotate(1.2deg) translateY(.5rem)}
.sl-notes article::before{content:"✦";position:absolute;top:.6rem;right:.8rem;color:var(--vibe-quote-glow)}
.sl-notes p{margin:0 0 .6rem;font:italic 400 1.08rem/1.45 var(--font-display)}
.sl-notes span{font-size:.68rem;letter-spacing:.16em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.sl-foot{padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.74rem;letter-spacing:.1em;color:var(--vibe-muted-fg)}
@media(max-width:800px){.sl-chart{grid-template-columns:1fr}.sl-notes{grid-template-columns:1fr 1fr}}@media(max-width:480px){.sl-notes{grid-template-columns:1fr}}
`,
  body: () => `
<main>
  <section class="sl-sky">
    <span class="sl-meteor m1"></span><span class="sl-meteor m2"></span>
    <div class="sl-nav"><b>Notte di San Lorenzo</b><span>10 agosto · piazza del borgo</span></div>
    <div class="sl-copy"><small>Perseidi · lacrime di San Lorenzo</small><h1>Esprimi un desiderio.</h1><p>Spegniamo i lampioni alle ventidue. Stese sui prati dietro la chiesa, con una coperta e la nonna che sa i nomi di tutte le stelle.</p></div>
  </section>
  <section class="sl-chart">
    <div><h2>Quante ne vedrai</h2><p>Meteore per ora, secondo l'osservatorio di Arcetri. Il picco arriva dopo mezzanotte, con la luna già tramontata.</p></div>
    <div class="sl-bars">
      ${[["22", 10], ["23", 22], ["00", 46], ["01", 70], ["02", 96, 1], ["03", 82], ["04", 40]].map(([h, v, pk]) => `<div class="${pk ? "pk" : ""}" style="height:${v}%"><span>${h}h</span></div>`).join("")}
    </div>
  </section>
  <section class="sl-wish">
    <h2>Il muro dei desideri</h2>
    <div class="sl-notes">
      <article><p>Che la casa al mare resti in famiglia.</p><span>Giulia · 8 anni</span></article>
      <article><p>Una sola lunga estate, senza fine.</p><span>Marco · barista</span></article>
      <article><p>Che i miei nipoti tornino per Natale.</p><span>Nonna Ada</span></article>
      <article><p>Il coraggio di dire sì.</p><span>anonimo</span></article>
    </div>
  </section>
  <footer class="sl-foot">Sagra del cocomero in piazza fino alle 23:00 · portare plaid e torcia rossa · si ritorna a casa a piedi</footer>
</main>`,
  div: () => `
<div class="lf-sl" data-lookfeel-div="dark-august">
<style>
.lf-sl{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-sl-s{position:relative;overflow:hidden;padding:1.6rem 1.2rem 1.2rem;background:linear-gradient(180deg,var(--vibe-window-bg),var(--vibe-prompt-bg) 130%)}
.lf-sl-s::before{content:"";position:absolute;inset:0;background-image:radial-gradient(1px 1px at 12% 20%,var(--vibe-window-fg),transparent),radial-gradient(1.5px 1.5px at 40% 60%,var(--vibe-quote-glow),transparent),radial-gradient(1px 1px at 70% 25%,var(--vibe-window-fg),transparent),radial-gradient(1px 1px at 90% 70%,var(--vibe-window-fg),transparent);opacity:.8}
.lf-sl-s::after{content:"";position:absolute;top:22%;left:60%;width:5rem;height:2px;transform:rotate(28deg);background:linear-gradient(90deg,transparent,var(--vibe-quote-glow))}
.lf-sl-s small{position:relative;font-size:.6rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-sl-s b{position:relative;display:block;margin-top:.3rem;font:italic 400 2rem/1 var(--font-display)}
.lf-sl-b{display:flex;align-items:flex-end;gap:.35rem;height:4.6rem;padding:.6rem 1.2rem .2rem}
.lf-sl-b i{flex:1;background:linear-gradient(180deg,var(--vibe-quote-glow),var(--vibe-action-fg));border-radius:2px 2px 0 0}
.lf-sl-f{padding:.2rem 1.2rem .9rem;font-size:.66rem;letter-spacing:.12em;color:var(--vibe-muted-fg)}
</style>
  <div class="lf-sl-s"><small>San Lorenzo · 10 agosto</small><b>Esprimi un desiderio.</b></div>
  <div class="lf-sl-b">${[10, 22, 46, 70, 96, 82, 40].map((v) => `<i style="height:${v}%"></i>`).join("")}</div>
  <div class="lf-sl-f">meteore per ora · picco alle 02:00</div>
</div>`,
};
