/** March (Dark) — Holika Dahan: bonfire eve, muhurat clock, Prahlad story timeline, parikrama checklist. */
export default {
  fonts: "Rozha+One&family=Mukta:wght@300;400;600",
  fontVars: `--font-display:"Rozha One","Noto Serif Devanagari",serif;--font-body:"Mukta",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.hd{min-height:100vh}
.hd-bar{padding:.9rem clamp(1rem,4vw,3rem);display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid var(--vibe-border)}
.hd-bar b{font:400 1.25rem var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:.06em}
.hd-bar span{font-size:.78rem;color:var(--vibe-muted-fg);letter-spacing:.14em;text-transform:uppercase}
.hd-fire{position:relative;display:grid;grid-template-columns:1fr 1fr;align-items:end;min-height:26rem;background:linear-gradient(180deg,var(--vibe-window-bg),var(--vibe-prompt-bg) 90%)}
.hd-copy{padding:clamp(2rem,6vw,4rem);align-self:center}
.hd-copy small{font-size:.74rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg)}
.hd-copy h1{margin:.6rem 0;font:400 clamp(2.4rem,6vw,4.2rem)/1.02 var(--font-display)}
.hd-copy p{margin:0;max-width:26rem;font-size:1.04rem;line-height:1.65;color:var(--vibe-muted-fg)}
.hd-pyre{position:relative;height:100%;min-height:22rem;display:flex;align-items:flex-end;justify-content:center}
.hd-pyre::before{content:"";position:absolute;bottom:2rem;width:min(70%,18rem);height:min(80%,18rem);background:radial-gradient(ellipse at 50% 90%,var(--vibe-quote-glow),transparent 62%);filter:blur(10px)}
.hd-flame{position:absolute;bottom:3rem;width:6rem;height:11rem;background:radial-gradient(ellipse at 50% 90%,var(--vibe-quote-glow) 0 24%,var(--vibe-action-fg) 52%,transparent 72%);border-radius:50% 50% 50% 50%/70% 70% 30% 30%;animation:hdf 1.6s ease-in-out infinite alternate}
.hd-flame:nth-child(2){left:calc(50% - 5.5rem);width:4rem;height:7rem;animation-delay:-.6s}
.hd-flame:nth-child(3){left:calc(50% + 1.6rem);width:4rem;height:8rem;animation-delay:-1s}
@keyframes hdf{from{transform:scaleY(.9) skewX(-4deg)}to{transform:scaleY(1.08) skewX(5deg)}}
.hd-logs{position:relative;width:11rem;height:2.2rem;margin-bottom:2rem;background:repeating-linear-gradient(90deg,var(--vibe-border) 0 1.3rem,var(--vibe-surface-bg) 1.3rem 1.6rem);border-radius:.4rem;transform:skewX(-6deg)}
.hd-muhurat{display:flex;flex-wrap:wrap;gap:1px;background:var(--vibe-border);border-block:1px solid var(--vibe-border)}
.hd-muhurat div{flex:1 1 10rem;padding:1rem clamp(1rem,3vw,2rem);background:var(--vibe-card-bg)}
.hd-muhurat em{display:block;font-style:normal;font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.hd-muhurat b{font:400 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
.hd-story{max-width:46rem;margin:0 auto;padding:2.8rem 1.4rem;position:relative}
.hd-story h2{margin:0 0 1.6rem;text-align:center;font:400 1.7rem var(--font-display)}
.hd-story::before{content:"";position:absolute;left:50%;top:5.2rem;bottom:2.4rem;width:2px;background:linear-gradient(var(--vibe-action-fg),var(--vibe-border))}
.hd-step{position:relative;width:calc(50% - 1.6rem);padding:.9rem 1.1rem;margin-bottom:1.2rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.hd-step:nth-of-type(even){margin-left:auto}
.hd-step::after{content:"";position:absolute;top:1.1rem;right:-2.1rem;width:.9rem;height:.9rem;border-radius:50%;background:var(--vibe-action-fg);box-shadow:0 0 .9rem var(--vibe-quote-glow)}
.hd-step:nth-of-type(even)::after{right:auto;left:-2.1rem}
.hd-step b{display:block;font:400 1.05rem var(--font-display);color:var(--vibe-chart-highlight)}
.hd-step span{font-size:.88rem;line-height:1.55;color:var(--vibe-muted-fg)}
.hd-foot{text-align:center;padding:1.2rem;border-top:1px solid var(--vibe-border);font-size:.78rem;color:var(--vibe-muted-fg)}
@media(max-width:760px){.hd-fire{grid-template-columns:1fr}.hd-story::before{left:1.1rem}.hd-step,.hd-step:nth-of-type(even){width:calc(100% - 2.4rem);margin-left:2.4rem}.hd-step::after,.hd-step:nth-of-type(even)::after{left:-1.9rem;right:auto}}
`,
  body: () => `
<main class="hd">
  <header class="hd-bar"><b>होलिका दहन</b><span>chhoti holi · tonight</span></header>
  <section class="hd-fire">
    <div class="hd-copy"><small>Eve of Holi · Purnima night</small><h1>Burn the old<br>before the colour</h1><p>Neighbourhoods stack dung-cakes and dry wood in the square. After dusk the whole lane walks around the fire — and tomorrow, everyone is a child again.</p></div>
    <div class="hd-pyre"><span class="hd-flame"></span><span class="hd-flame"></span><span class="hd-flame"></span><div class="hd-logs"></div></div>
  </section>
  <section class="hd-muhurat" aria-label="Muhurat">
    <div><em>Pooja</em><b>18:42</b></div><div><em>Dahan muhurat</em><b>20:15 – 22:30</b></div><div><em>Bhadra ends</em><b>20:07</b></div><div><em>Square</em><b>Gali no. 4 chowk</b></div>
  </section>
  <section class="hd-story">
    <h2>Prahlad and the fire that failed</h2>
    ${[
      ["Hiranyakashipu's order", "The king forbids the name of Vishnu — his own son Prahlad keeps whispering it anyway."],
      ["Holika's shawl", "Holika, immune to flame, carries the boy into the pyre wrapped in her protective cloth."],
      ["The wind turns", "A gust lifts the shawl to Prahlad. Holika burns; the child walks out unharmed."],
      ["Parikrama", "Seven rounds, roasted wheat and green chickpeas offered to the flames, then ash on the forehead."],
    ].map(([t, d]) => `<div class="hd-step"><b>${t}</b><span>${d}</span></div>`).join("")}
  </section>
  <footer class="hd-foot">Bring a coconut, raw wheat ears and a little water · morning: gulaal at the same chowk</footer>
</main>`,
  div: () => `
<div class="lf-hd" data-lookfeel-div="dark-march">
<style>
.lf-hd{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-hd-h{display:grid;grid-template-columns:1.3fr 1fr;min-height:11rem;background:linear-gradient(180deg,var(--vibe-window-bg),var(--vibe-prompt-bg))}
.lf-hd-h div{padding:1.1rem 1.2rem;align-self:center}
.lf-hd-h small{font-size:.62rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-hd-h b{display:block;margin-top:.3rem;font:400 1.5rem/1.1 var(--font-display)}
.lf-hd-f{position:relative}
.lf-hd-f::before{content:"";position:absolute;left:50%;bottom:1rem;width:3.2rem;height:6rem;margin-left:-1.6rem;background:radial-gradient(ellipse at 50% 90%,var(--vibe-quote-glow) 0 26%,var(--vibe-action-fg) 55%,transparent 72%);border-radius:50% 50% 50% 50%/70% 70% 30% 30%;filter:drop-shadow(0 0 .8rem var(--vibe-quote-glow))}
.lf-hd-m{display:flex;gap:1px;background:var(--vibe-border)}
.lf-hd-m span{flex:1;padding:.6rem .8rem;background:var(--vibe-card-bg);font-size:.68rem;color:var(--vibe-muted-fg)}
.lf-hd-m b{display:block;font:400 1.05rem var(--font-display);color:var(--vibe-chart-highlight)}
</style>
  <div class="lf-hd-h"><div><small>Holika Dahan · tonight</small><b>Burn the old before the colour</b></div><div class="lf-hd-f"></div></div>
  <div class="lf-hd-m"><span>Pooja<b>18:42</b></span><span>Dahan<b>20:15</b></span><span>Square<b>Gali 4</b></span></div>
</div>`,
};
