/** Makeup (Dark) — theatre dressing-room vanity with a bulb mirror and booking sheet. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Yeseva+One&family=Mulish:wght@300;400;600;700",
  fontVars: `--font-display:"Yeseva One",Georgia,serif;--font-body:"Mulish",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:400 15px/1.65 var(--font-body)}
.dr{max-width:68rem;margin:0 auto;padding:0 clamp(1.2rem,4vw,2.5rem) 3rem}
.dr-top{display:flex;justify-content:space-between;align-items:center;padding:1.4rem 0;flex-wrap:wrap;gap:1rem}
.dr-top b{font:400 1.7rem var(--font-display);color:var(--vibe-chart-highlight)}
.dr-top b i{font-style:normal;color:var(--vibe-quote-glow)}
.dr-top nav{display:flex;gap:1.5rem;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;font-weight:600}
.dr-top a{color:var(--vibe-muted-fg);text-decoration:none}
.dr-mirror{margin:1rem auto 0;padding:1.2rem;border:2px solid var(--vibe-action-fg);border-radius:1.2rem;background:var(--vibe-card-bg);position:relative;box-shadow:0 0 2.6rem -.6rem var(--vibe-quote-glow)}
.dr-bulbs{display:flex;justify-content:space-between;padding:0 .4rem .9rem}
.dr-bulbs i{width:.9rem;height:.9rem;border-radius:50%;background:var(--vibe-quote-glow);box-shadow:0 0 .9rem var(--vibe-quote-glow);animation:dr-g 3s ease-in-out infinite}
.dr-bulbs i:nth-child(2n){animation-delay:.4s}
.dr-bulbs i:nth-child(3n){animation-delay:1s}
@keyframes dr-g{50%{opacity:.55}}
.dr-glass{padding:clamp(1.6rem,5vw,3.4rem);background:radial-gradient(circle at 50% 30%,var(--vibe-quote-bg),var(--vibe-surface-bg));border-radius:.6rem;text-align:center}
.dr-glass small{font-size:.7rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-quote-glow)}
.dr-glass h1{margin:.6rem 0 .8rem;font:400 clamp(2.4rem,6vw,4.4rem)/1 var(--font-display);color:var(--vibe-quote-text)}
.dr-glass p{max-width:32rem;margin:0 auto 1.4rem;color:var(--vibe-muted-fg)}
.dr-glass a{display:inline-block;padding:.75rem 1.8rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font-weight:700;text-decoration:none;border-radius:2rem;font-size:.82rem;letter-spacing:.08em;text-transform:uppercase}
.dr-kit{display:grid;grid-template-columns:repeat(4,1fr);gap:.9rem;margin-top:1.4rem}
.dr-tray{padding:1rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-radius:.6rem}
.dr-pans{display:grid;grid-template-columns:repeat(3,1fr);gap:.3rem;margin-bottom:.8rem}
.dr-pans i{aspect-ratio:1;border-radius:50%;background:var(--vibe-action-fg)}
.dr-pans i:nth-child(2){background:var(--vibe-chart-highlight)}.dr-pans i:nth-child(3){background:var(--vibe-interval-fg)}.dr-pans i:nth-child(4){background:var(--vibe-quote-glow)}.dr-pans i:nth-child(5){background:var(--vibe-interval-bg)}.dr-pans i:nth-child(6){background:var(--vibe-quote-bg)}
.dr-tray b{display:block;font:400 1.05rem var(--font-display)}
.dr-tray span{font-size:.8rem;color:var(--vibe-muted-fg)}
.dr-book{margin-top:1.4rem;display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.dr-slot{padding:1.2rem 1.4rem;border:1px dashed var(--vibe-border);border-radius:.6rem;display:flex;justify-content:space-between;align-items:center;gap:1rem}
.dr-slot b{font:400 1.1rem var(--font-display);display:block}
.dr-slot span{font-size:.8rem;color:var(--vibe-muted-fg)}
.dr-slot em{font-style:normal;color:var(--vibe-action-fg);font-weight:700;font-size:.84rem}
@media(max-width:820px){.dr-kit{grid-template-columns:1fr 1fr}.dr-book{grid-template-columns:1fr}}
`,
  body: () => `
<main class="dr">
  <header class="dr-top"><b>Dressing <i>Room</i> 4</b><nav aria-label="Primary"><a href="#">Kits</a><a href="#book">Book an artist</a><a href="#">Stage</a><a href="#">Bridal</a></nav></header>
  <section class="dr-mirror">
    <div class="dr-bulbs" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="dr-glass">
      <small>Make-up artists for stage &amp; screen</small>
      <h1>Five minutes to curtain.</h1>
      <p>Theatre-trained artists who come to your dressing room, your trailer or your wedding morning — kit, lights and steady hands included.</p>
      <a href="#book">Reserve the chair</a>
    </div>
  </section>
  <section class="dr-kit">
    <div class="dr-tray"><div class="dr-pans"><i></i><i></i><i></i><i></i><i></i><i></i></div><b>Stage kit</b><span>Sweat-proof, 6-hour wear</span></div>
    <div class="dr-tray"><div class="dr-pans"><i></i><i></i><i></i><i></i><i></i><i></i></div><b>Screen kit</b><span>HD-safe, no flashback</span></div>
    <div class="dr-tray"><div class="dr-pans"><i></i><i></i><i></i><i></i><i></i><i></i></div><b>Bridal kit</b><span>Waterproof, tear-ready</span></div>
    <div class="dr-tray"><div class="dr-pans"><i></i><i></i><i></i><i></i><i></i><i></i></div><b>Fantasy kit</b><span>Glitter, glue, greasepaint</span></div>
  </section>
  <section class="dr-book" id="book">
    <div class="dr-slot"><div><b>Opening night</b><span>Full cast of eight, 14:00 call</span></div><em>from $480</em></div>
    <div class="dr-slot"><div><b>Wedding morning</b><span>Bride + two, trial included</span></div><em>from $320</em></div>
  </section>
</main>`,
  div: () => `
<div class="lf-dr" data-lookfeel-div="dark-makeup">
<style>
.lf-dr{font:13.5px/1.55 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.9rem 1rem}
.lf-dr-m{padding:.7rem;border:2px solid var(--vibe-action-fg);border-radius:.9rem;background:var(--vibe-card-bg);box-shadow:0 0 1.6rem -.5rem var(--vibe-quote-glow)}
.lf-dr-b{display:flex;justify-content:space-between;padding:0 .2rem .6rem}
.lf-dr-b i{width:.6rem;height:.6rem;border-radius:50%;background:var(--vibe-quote-glow);box-shadow:0 0 .6rem var(--vibe-quote-glow)}
.lf-dr-g{text-align:center;padding:1.1rem .8rem;border-radius:.4rem;background:radial-gradient(circle at 50% 30%,var(--vibe-quote-bg),var(--vibe-surface-bg))}
.lf-dr-g h3{margin:0;font:400 1.7rem/1 var(--font-display);color:var(--vibe-quote-text)}
.lf-dr-g span{display:block;margin:.4rem 0 .6rem;font-size:.76rem;color:var(--vibe-muted-fg)}
.lf-dr-g a{display:inline-block;padding:.35rem 1.1rem;border-radius:2rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font-weight:700;font-size:.68rem;text-transform:uppercase;letter-spacing:.08em;text-decoration:none}
</style>
  <div class="lf-dr-m"><div class="lf-dr-b"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <div class="lf-dr-g"><h3>Five minutes to curtain.</h3><span>Dressing Room 4 · artists for stage &amp; screen</span><a href="#">Reserve the chair</a></div></div>
</div>`,
};
