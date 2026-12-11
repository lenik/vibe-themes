/** July (Dark) — Panigiri night: village-square festival, string lights, live dance setlist, chalkboard menu. */
export default {
  fonts: "Gloock&family=Manrope:wght@300;400;500;700",
  fontVars: `--font-display:"Gloock",Georgia,serif;--font-body:"Manrope",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.pg-lights{height:3.4rem;position:relative;background:linear-gradient(180deg,var(--vibe-prompt-bg),transparent)}
.pg-lights::before{content:"";position:absolute;left:-2%;right:-2%;top:.7rem;height:1.6rem;border-bottom:2px solid var(--vibe-border);border-radius:0 0 50% 50%/0 0 100% 100%}
.pg-lights i{position:absolute;top:1.8rem;width:.7rem;height:.9rem;border-radius:50%;background:var(--vibe-quote-glow);box-shadow:0 0 .9rem .25rem var(--vibe-quote-glow);animation:pgb 3s ease-in-out infinite}
.pg-lights i:nth-child(even){background:var(--vibe-action-fg);box-shadow:0 0 .9rem .25rem var(--vibe-action-fg);animation-delay:-1.4s;top:2.2rem}
@keyframes pgb{50%{opacity:.55}}
.pg-hero{text-align:center;padding:1.4rem 1rem 2.6rem;background:radial-gradient(ellipse at 50% 0,color-mix(in srgb,var(--vibe-quote-glow) 24%,transparent),transparent 62%)}
.pg-hero small{font-size:.72rem;letter-spacing:.34em;text-transform:uppercase;color:var(--vibe-action-fg);font-weight:700}
.pg-hero h1{margin:.6rem 0;font:400 clamp(2.6rem,9vw,6.4rem)/.95 var(--font-display);color:var(--vibe-chart-highlight)}
.pg-hero p{margin:0 auto;max-width:30rem;line-height:1.7;color:var(--vibe-muted-fg);font-size:.98rem}
.pg-hero .pg-when{display:inline-flex;gap:1.6rem;margin-top:1.4rem;padding:.7rem 1.4rem;border:1px solid var(--vibe-border);background:var(--vibe-card-bg);font-size:.82rem}
.pg-hero .pg-when b{color:var(--vibe-chart-highlight);font-weight:700}
.pg-split{display:grid;grid-template-columns:1.1fr 1fr;gap:2rem;padding:1rem clamp(1rem,4vw,3rem) 3rem}
.pg-split h2{margin:0 0 1rem;font:400 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
.pg-set{margin:0;padding:0;list-style:none;counter-reset:t}
.pg-set li{counter-increment:t;display:grid;grid-template-columns:2.4rem 1fr auto;gap:.8rem;align-items:center;padding:.8rem .2rem;border-bottom:1px solid var(--vibe-border)}
.pg-set li::before{content:counter(t,decimal-leading-zero);font:400 1.25rem var(--font-display);color:var(--vibe-action-fg)}
.pg-set b{display:block;font-weight:700;font-size:.98rem}.pg-set span{font-size:.78rem;color:var(--vibe-muted-fg)}
.pg-set em{font-style:normal;font-size:.7rem;letter-spacing:.14em;text-transform:uppercase;padding:.25rem .6rem;border:1px solid var(--vibe-border);color:var(--vibe-muted-fg)}
.pg-chalk{padding:1.6rem 1.8rem;background:var(--vibe-surface-bg);border:6px solid var(--vibe-border);box-shadow:inset 0 0 3rem color-mix(in srgb,var(--vibe-window-bg) 70%,transparent)}
.pg-chalk h2{text-align:center;border-bottom:1px dashed var(--vibe-muted-fg);padding-bottom:.7rem}
.pg-chalk div{display:flex;align-items:baseline;gap:.5rem;padding:.4rem 0;font-size:.92rem}
.pg-chalk div::after{content:"";order:2;flex:1;border-bottom:1px dotted var(--vibe-muted-fg)}
.pg-chalk div span{order:1}.pg-chalk div b{order:3;color:var(--vibe-chart-highlight);font-family:var(--font-display);font-weight:400}
.pg-chalk p{margin:.9rem 0 0;text-align:center;font-size:.76rem;color:var(--vibe-muted-fg);font-style:italic}
.pg-foot{padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.76rem;color:var(--vibe-muted-fg);text-align:center}
@media(max-width:800px){.pg-split{grid-template-columns:1fr}.pg-hero .pg-when{flex-direction:column;gap:.3rem}}
`,
  body: () => `
<main>
  <div class="pg-lights" aria-hidden="true">${[3, 11, 19, 27, 35, 43, 51, 59, 67, 75, 83, 91].map((l) => `<i style="left:${l}%"></i>`).join("")}</div>
  <section class="pg-hero">
    <small>Panigiri of Agios Ioannis · Folegandros</small>
    <h1>Πανηγύρι</h1>
    <p>The village hangs its bulbs between the plane tree and the chapel. Tables in the square, a clarinet that will not stop, grandmothers who dance longer than you.</p>
    <div class="pg-when"><span><b>Sat</b> 21:00 · gates open</span><span><b>23:00</b> first syrtos</span><span><b>03:00</b> last plate</span></div>
  </section>
  <section class="pg-split">
    <div>
      <h2>Live tonight · Kyklades band</h2>
      <ol class="pg-set">
        ${[["Syrtos Naxiotikos", "violin &amp; laouto · slow circle", "all"], ["Ballos", "two-step with a turn", "couples"], ["Kalamatianos", "the big line, hand on shoulder", "all"], ["Zeibekiko", "solo — no one cuts in", "one"], ["Tsifteteli", "after midnight, on the tables", "late"]].map(([n, d, t]) => `<li><div><b>${n}</b><span>${d}</span></div><em>${t}</em></li>`).join("")}
      </ol>
    </div>
    <div class="pg-chalk">
      <h2>Kitchen of the square</h2>
      <div><span>Goat with lemon potatoes</span><b>€14</b></div>
      <div><span>Gyros from the grill</span><b>€5</b></div>
      <div><span>Fava, capers, onion</span><b>€6</b></div>
      <div><span>Loukoumades with thyme honey</span><b>€5</b></div>
      <div><span>Carafe of local white</span><b>€8</b></div>
      <p>proceeds repair the chapel roof</p>
    </div>
  </section>
  <footer class="pg-foot">Last ferry back leaves at 09:10 · sleeping on the beach is tolerated · opa!</footer>
</main>`,
  div: () => `
<div class="lf-pg" data-lookfeel-div="dark-july">
<style>
.lf-pg{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-pg-l{position:relative;height:2.6rem;background:linear-gradient(180deg,var(--vibe-prompt-bg),transparent);border-bottom:2px solid var(--vibe-border);border-radius:0 0 50% 50%/0 0 .7rem .7rem}
.lf-pg-l i{position:absolute;top:1.4rem;width:.55rem;height:.7rem;border-radius:50%;background:var(--vibe-quote-glow);box-shadow:0 0 .7rem .2rem var(--vibe-quote-glow)}
.lf-pg-l i:nth-child(even){background:var(--vibe-action-fg);box-shadow:0 0 .7rem .2rem var(--vibe-action-fg)}
.lf-pg-m{text-align:center;padding:.8rem 1rem .6rem}
.lf-pg-m small{font-size:.6rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg);font-weight:700}
.lf-pg-m h4{margin:.3rem 0;font:400 2.3rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-pg-s{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--vibe-border)}
.lf-pg-s div{padding:.6rem .7rem;background:var(--vibe-card-bg);font-size:.7rem;color:var(--vibe-muted-fg)}
.lf-pg-s b{display:block;font:400 .98rem var(--font-display);color:var(--vibe-window-fg)}
@media(max-width:560px){.lf-pg-s{grid-template-columns:1fr}}
</style>
  <div class="lf-pg-l">${[6, 20, 34, 48, 62, 76, 90].map((l) => `<i style="left:${l}%"></i>`).join("")}</div>
  <div class="lf-pg-m"><small>Panigiri · Folegandros</small><h4>Πανηγύρι</h4></div>
  <div class="lf-pg-s"><div><b>23:00</b>Syrtos</div><div><b>00:30</b>Kalamatianos</div><div><b>01:30</b>Zeibekiko</div></div>
</div>`,
};
