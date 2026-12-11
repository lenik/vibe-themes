/** Gal (Dark) — Golden Hour Club: a beach sunset party site with countdown, lineup bill and sun disc. */
export default {
  fonts: "Anton&family=DM+Sans:wght@400;500;700&family=Caveat:wght@600",
  fontVars: `--font-display:"Anton",Impact,sans-serif;--font-body:"DM Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.gh-top{position:absolute;z-index:3;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:1.2rem clamp(1rem,4vw,3rem)}
.gh-top b{font:400 1.5rem var(--font-display);letter-spacing:.06em;text-transform:uppercase}
.gh-top nav{display:flex;gap:1.3rem;font-size:.8rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.gh-top nav a{color:var(--vibe-quote-text);text-decoration:none}
.gh-hero{position:relative;min-height:36rem;overflow:hidden;display:flex;align-items:flex-end;padding:0 clamp(1rem,4vw,3rem) 3rem;background:linear-gradient(180deg,var(--vibe-window-bg) 0,var(--vibe-today-bg) 62%,var(--vibe-selected-bg) 100%)}
.gh-sun{position:absolute;left:50%;bottom:6rem;width:min(30rem,70vw);aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:linear-gradient(180deg,var(--vibe-quote-glow),var(--vibe-action-fg));box-shadow:0 0 6rem color-mix(in srgb,var(--vibe-action-fg) 55%,transparent);-webkit-mask:repeating-linear-gradient(180deg,#000 0 55%,transparent 55% 59%,#000 59% 70%,transparent 70% 75%,#000 75% 100%);mask:repeating-linear-gradient(180deg,#000 0 55%,transparent 55% 59%,#000 59% 70%,transparent 70% 75%,#000 75% 100%)}
.gh-sea{position:absolute;left:0;right:0;bottom:0;height:5rem;background:repeating-linear-gradient(90deg,var(--vibe-surface-bg) 0 2rem,var(--vibe-panel-bg) 2rem 3rem)}
.gh-copy{position:relative;z-index:2}
.gh-copy h1{margin:0;font:400 clamp(3.4rem,13vw,9rem)/.88 var(--font-display);text-transform:uppercase;letter-spacing:.01em;color:var(--vibe-window-fg);text-shadow:0 .08em 0 var(--vibe-action-fg)}
.gh-copy p{margin:.8rem 0 0;font:600 1.7rem "Caveat",cursive;color:var(--vibe-chart-highlight)}
.gh-count{display:flex;gap:.7rem;margin-top:1rem}
.gh-count div{min-width:4.6rem;padding:.6rem .7rem;text-align:center;border-radius:.8rem;background:color-mix(in srgb,var(--vibe-window-bg) 70%,transparent);border:1px solid var(--vibe-quote-glow)}
.gh-count b{display:block;font:400 1.9rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.gh-count small{font-size:.6rem;letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-interval-fg)}
.gh-bill{padding:3rem clamp(1rem,4vw,3rem);background:var(--vibe-panel-bg)}
.gh-bill h2{margin:0 0 1.2rem;font:400 1.1rem var(--font-display);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.gh-acts{display:flex;flex-wrap:wrap;gap:.4rem 1.4rem;align-items:baseline;font:400 clamp(1.8rem,5vw,3.4rem)/1.1 var(--font-display);text-transform:uppercase}
.gh-acts span:nth-child(3n+1){color:var(--vibe-chart-highlight)}
.gh-acts span:nth-child(3n+2){color:var(--vibe-action-fg)}
.gh-acts span:nth-child(3n){color:var(--vibe-interval-fg);font-size:.7em}
.gh-info{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--vibe-border);border-top:1px solid var(--vibe-border);border-bottom:1px solid var(--vibe-border)}
.gh-info div{padding:1.4rem clamp(1rem,3vw,2rem);background:var(--vibe-card-bg)}
.gh-info small{font-size:.68rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--vibe-quote-glow)}
.gh-info p{margin:.4rem 0 0;line-height:1.5;color:var(--vibe-quote-text);font-size:.92rem}
.gh-foot{padding:1.2rem clamp(1rem,4vw,3rem) 2rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem;font-size:.75rem;color:var(--vibe-muted-fg)}
@media(max-width:760px){.gh-info{grid-template-columns:1fr}.gh-top nav{display:none}}
`,
  body: () => `
<div class="gh">
  <section class="gh-hero">
    <header class="gh-top"><b>Golden Hour Club</b><nav aria-label="Primary"><a href="#bill">Lineup</a><a href="#info">Info</a><a href="#tickets">Tickets</a></nav></header>
    <div class="gh-sun" aria-hidden="true"></div><div class="gh-sea" aria-hidden="true"></div>
    <div class="gh-copy">
      <h1>Sunset<br>is the<br>dress code</h1>
      <p>Saturday on the sand · gates at 4:30</p>
      <div class="gh-count" id="tickets"><div><b>06</b><small>days</small></div><div><b>14</b><small>hours</small></div><div><b>22</b><small>mins</small></div></div>
    </div>
  </section>
  <section class="gh-bill" id="bill">
    <h2>On the bill</h2>
    <div class="gh-acts"><span>Cherry Cola</span><span>Mina Marée</span><span>+ DJ Salt</span><span>Honey Bunch</span><span>Los Corales</span><span>+ the sunset set</span></div>
  </section>
  <section class="gh-info" id="info">
    <div><small>Where</small><p>Pink Pier Beach, east shore. Shuttles from the station every 15 minutes.</p></div>
    <div><small>Wear</small><p>Hoops, gloss, sparkle. Flip-flops encouraged; bring a sweater for 9 pm.</p></div>
    <div><small>Eat</small><p>Mango ice, grilled corn, a lemonade tent that never closes.</p></div>
  </section>
  <footer class="gh-foot"><span>Golden Hour Club · see you where the sky turns coral</span><span>FAQ · Safety · Press</span></footer>
</div>`,
  div: () => `
<div class="lf-gh" data-lookfeel-div="dark-gal">
<style>
.lf-gh{position:relative;overflow:hidden;font-family:var(--font-body);color:var(--vibe-window-fg);background:linear-gradient(180deg,var(--vibe-window-bg),var(--vibe-today-bg) 70%,var(--vibe-selected-bg));padding:1.2rem 1rem 0}
.lf-gh-sun{position:absolute;left:68%;top:1.4rem;width:6.5rem;aspect-ratio:1;border-radius:50%;background:linear-gradient(180deg,var(--vibe-quote-glow),var(--vibe-action-fg));box-shadow:0 0 2.4rem color-mix(in srgb,var(--vibe-action-fg) 55%,transparent)}
.lf-gh h4{position:relative;margin:0;font:400 2.3rem/.9 var(--font-display);text-transform:uppercase;text-shadow:0 .06em 0 var(--vibe-action-fg)}
.lf-gh p{position:relative;margin:.5rem 0 0;font:700 .76rem var(--font-body);letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.lf-gh-b{position:relative;margin:1rem -1rem 0;padding:.8rem 1rem;background:var(--vibe-panel-bg);font:400 1.1rem/1.3 var(--font-display);text-transform:uppercase;color:var(--vibe-interval-fg)}
</style>
  <div class="lf-gh-sun"></div>
  <h4>Golden Hour<br>Club</h4>
  <p>Saturday on the sand · gates 4:30</p>
  <div class="lf-gh-b">Cherry Cola · Mina Marée · DJ Salt · Honey Bunch</div>
</div>`,
};
