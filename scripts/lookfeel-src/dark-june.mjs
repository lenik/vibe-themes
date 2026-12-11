/** June (Dark) — Juhannus lake midnight: sun on the horizon at 00:07, sauna slots, kokko, sun-path chart. */
export default {
  fonts: "Spectral:ital,wght@0,300;0,500;1,300&family=Inter:wght@300;400;500;600",
  fontVars: `--font-display:"Spectral",Georgia,serif;--font-body:"Inter",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.jh-top{position:absolute;z-index:3;left:0;right:0;top:0;display:flex;justify-content:space-between;padding:1.1rem clamp(1rem,4vw,3rem);font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-quote-text)}
.jh-top b{font:italic 300 1.25rem var(--font-display);text-transform:none;letter-spacing:.02em}
.jh-lake{position:relative;overflow:hidden;min-height:min(86vh,40rem);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:linear-gradient(180deg,var(--vibe-prompt-bg) 0,var(--vibe-interval-bg) 46%,var(--vibe-action-fg) 50%,var(--vibe-surface-bg) 50.2%,var(--vibe-window-bg))}
.jh-sun{position:absolute;left:50%;top:50%;width:min(24vw,9rem);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,var(--vibe-quote-glow) 0 50%,var(--vibe-action-fg));box-shadow:0 0 6rem 1rem var(--vibe-quote-glow);clip-path:inset(0 0 50% 0)}
.jh-ref{position:absolute;left:50%;top:50%;width:min(14vw,5rem);height:42%;transform:translateX(-50%);background:linear-gradient(180deg,var(--vibe-quote-glow),transparent);opacity:.4;filter:blur(2px);mask-image:repeating-linear-gradient(180deg,#000 0 .4rem,transparent .4rem .7rem)}
.jh-hero{position:relative;z-index:2;margin-bottom:34vh}
.jh-hero time{font:300 clamp(3rem,10vw,6.6rem)/1 var(--font-display);color:var(--vibe-quote-text);text-shadow:0 .2rem 1.6rem color-mix(in srgb,var(--vibe-window-bg) 55%,transparent)}
.jh-hero p{margin:.6rem 0 0;font-size:.84rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-quote-text)}
.jh-hero h1{margin:1rem 0 0;font:italic 300 clamp(1.3rem,3vw,1.9rem) var(--font-display);color:var(--vibe-quote-text)}
.jh-chart{padding:2.2rem clamp(1rem,4vw,3rem) 1rem}
.jh-chart h2,.jh-3 h2{margin:0 0 .8rem;font:italic 300 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
.jh-chart svg{display:block;width:100%;height:9rem}
.jh-chart .hz{stroke:var(--vibe-border);stroke-dasharray:2 5}
.jh-chart .path{fill:none;stroke:var(--vibe-action-fg);stroke-width:2.2}
.jh-chart .fill{fill:var(--vibe-action-fg);opacity:.14}
.jh-chart text{fill:var(--vibe-muted-fg);font:400 10px var(--font-body)}
.jh-3{padding:1rem clamp(1rem,4vw,3rem) 3rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--vibe-border);margin:1rem clamp(1rem,4vw,3rem) 3rem;padding:0;border:1px solid var(--vibe-border)}
.jh-3 article{padding:1.4rem 1.3rem;background:var(--vibe-card-bg)}
.jh-3 time{font:500 .72rem var(--font-body);letter-spacing:.14em;color:var(--vibe-action-fg)}
.jh-3 b{display:block;margin:.5rem 0;font:italic 300 1.35rem var(--font-display)}
.jh-3 span{font-size:.84rem;line-height:1.65;color:var(--vibe-muted-fg)}
.jh-foot{padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.74rem;color:var(--vibe-muted-fg)}
@media(max-width:760px){.jh-3{grid-template-columns:1fr}}
`,
  body: () => `
<main>
  <section class="jh-lake">
    <div class="jh-top"><b>Juhannus · Saimaa</b><span>solstice weekend</span></div>
    <div class="jh-sun"></div><div class="jh-ref"></div>
    <div class="jh-hero"><time>00:07</time><p>sun touches the water · rises again</p><h1>No night this week. We've stopped asking.</h1></div>
  </section>
  <section class="jh-chart">
    <h2>Sun path · 22 June</h2>
    <svg viewBox="0 0 600 120" preserveAspectRatio="none" role="img" aria-label="Sun never sets">
      <line class="hz" x1="0" y1="78" x2="600" y2="78"/>
      <path class="fill" d="M0 112 C100 40 200 18 300 24 S500 40 600 112 L600 120 L0 120Z"/>
      <path class="path" d="M0 112 C100 40 200 18 300 24 S500 40 600 112"/>
      <text x="6" y="72">00:00 · lowest</text><text x="260" y="14">13:00 · high</text><text x="520" y="72">23:50</text>
    </svg>
  </section>
  <section class="jh-3">
    <article><time>22:00</time><b>Sauna by the shore</b><span>Wood-fired, 80 °C. Slots of 45 minutes; the jetty is for after.</span></article>
    <article><time>23:30</time><b>Kokko on a raft</b><span>The bonfire floats offshore. Everyone watches the sparks double in the water.</span></article>
    <article><time>00:30</time><b>Seven flowers</b><span>A girl who picks seven flowers in silence and sleeps with them under her pillow… you know the rest.</span></article>
  </section>
  <footer class="jh-foot">Cottages open 14:00 Friday · the city is empty · mosquito oil at the kiosk · kiitos</footer>
</main>`,
  div: () => `
<div class="lf-jh" data-lookfeel-div="dark-june">
<style>
.lf-jh{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-jh-l{position:relative;overflow:hidden;height:10.4rem;text-align:center;display:flex;flex-direction:column;align-items:center;padding-top:1.2rem;background:linear-gradient(180deg,var(--vibe-prompt-bg) 0,var(--vibe-interval-bg) 62%,var(--vibe-action-fg) 66%,var(--vibe-surface-bg) 66.2%,var(--vibe-window-bg))}
.lf-jh-l::before{content:"";position:absolute;left:50%;top:66%;width:3.6rem;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,var(--vibe-quote-glow) 0 50%,var(--vibe-action-fg));box-shadow:0 0 2.4rem var(--vibe-quote-glow);clip-path:inset(0 0 50% 0)}
.lf-jh-l time{position:relative;font:300 2.6rem/1 var(--font-display);color:var(--vibe-quote-text)}
.lf-jh-l small{position:relative;margin-top:.3rem;font-size:.62rem;letter-spacing:.28em;text-transform:uppercase;color:var(--vibe-quote-text)}
.lf-jh-r{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--vibe-border)}
.lf-jh-r div{padding:.7rem .8rem;background:var(--vibe-card-bg);font-size:.7rem;color:var(--vibe-muted-fg)}
.lf-jh-r b{display:block;font:italic 300 1rem var(--font-display);color:var(--vibe-window-fg)}
@media(max-width:560px){.lf-jh-r{grid-template-columns:1fr}}
</style>
  <div class="lf-jh-l"><time>00:07</time><small>juhannus · sun on the water</small></div>
  <div class="lf-jh-r"><div><b>Sauna</b>22:00 shore</div><div><b>Kokko</b>23:30 raft</div><div><b>Seven flowers</b>00:30</div></div>
</div>`,
};
