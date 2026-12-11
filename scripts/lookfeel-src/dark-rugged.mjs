/** Rugged (Dark) — Embers Trail Log: a campfire-side trip journal with ember hero, dated entries and elevation strip. */
export default {
  fonts: "Zilla+Slab:ital,wght@0,400;0,600;0,700;1,400&family=Work+Sans:wght@400;500&family=Fira+Code:wght@400",
  fontVars: `--font-display:"Zilla Slab",Georgia,serif;--font-body:"Work Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.et{max-width:56rem;margin:0 auto;background:var(--vibe-window-bg);min-height:100vh}
.et-fire{position:relative;overflow:hidden;padding:2.4rem clamp(1.2rem,5vw,3rem) 3.4rem;background:radial-gradient(ellipse at 50% 110%,var(--vibe-quote-glow),transparent 55%),radial-gradient(ellipse at 50% 120%,var(--vibe-action-fg),transparent 70%),var(--vibe-window-bg)}
.et-fire::after{content:"";position:absolute;left:50%;bottom:-1rem;width:11rem;height:3.4rem;transform:translateX(-50%);background:linear-gradient(90deg,transparent,var(--vibe-surface-bg) 15% 85%,transparent);border-radius:50%;filter:blur(2px)}
.et-nav{display:flex;justify-content:space-between;align-items:center;margin-bottom:3rem;font:400 .78rem "Fira Code",monospace;color:var(--vibe-weekday-header)}
.et-nav b{font:700 1.4rem var(--font-display);letter-spacing:.04em;color:var(--vibe-chart-highlight)}
.et-nav nav{display:flex;gap:1.2rem}.et-nav nav a{color:inherit;text-decoration:none}
.et-fire small{font:400 .76rem "Fira Code",monospace;letter-spacing:.14em;color:var(--vibe-action-fg)}
.et-fire h1{margin:.5rem 0 .6rem;max-width:15ch;font:700 clamp(2.4rem,6vw,4rem)/1.04 var(--font-display);color:var(--vibe-window-fg)}
.et-fire p{margin:0;max-width:30rem;line-height:1.7;color:var(--vibe-quote-text)}
.et-elev{padding:1.4rem clamp(1.2rem,5vw,3rem);background:var(--vibe-panel-bg);border-top:1px solid var(--vibe-border);border-bottom:1px solid var(--vibe-border)}
.et-elev h2{margin:0 0 .8rem;font:400 .74rem "Fira Code",monospace;letter-spacing:.14em;color:var(--vibe-weekday-header)}
.et-elev svg{display:block;width:100%;height:5rem}
.et-elev .ln{fill:none;stroke:var(--vibe-action-fg);stroke-width:2}
.et-elev .fl{fill:color-mix(in srgb,var(--vibe-action-fg) 22%,transparent);stroke:none}
.et-stats{display:flex;gap:2rem;margin-top:.7rem;font:400 .8rem "Fira Code",monospace;color:var(--vibe-muted-fg)}
.et-stats b{color:var(--vibe-chart-highlight);font-weight:400}
.et-log{padding:2rem clamp(1.2rem,5vw,3rem)}
.et-ent{display:grid;grid-template-columns:7rem 1fr;gap:1.6rem;padding:1.4rem 0;border-bottom:1px solid var(--vibe-border)}
.et-ent time{font:400 .8rem/1.5 "Fira Code",monospace;color:var(--vibe-action-fg)}
.et-ent time b{display:block;font:700 2.4rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.et-ent h3{margin:0 0 .4rem;font:700 1.3rem var(--font-display)}
.et-ent p{margin:0;line-height:1.7;color:var(--vibe-quote-text)}
.et-ent span{display:inline-block;margin:.6rem .4rem 0 0;padding:.1rem .6rem;border:1px solid var(--vibe-border);font:400 .72rem "Fira Code",monospace;color:var(--vibe-interval-fg);background:var(--vibe-interval-bg)}
.et-kit{margin:0 clamp(1.2rem,5vw,3rem) 2rem;padding:1.2rem 1.4rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-left:4px solid var(--vibe-quote-glow);font:italic 400 1.1rem/1.6 var(--font-display);color:var(--vibe-quote-text)}
.et-foot{padding:1.2rem clamp(1.2rem,5vw,3rem) 2rem;border-top:1px solid var(--vibe-border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;font:400 .72rem "Fira Code",monospace;color:var(--vibe-muted-fg)}
@media(max-width:620px){.et-ent{grid-template-columns:1fr;gap:.4rem}.et-nav nav{display:none}.et-stats{flex-wrap:wrap;gap:.6rem 1.4rem}}
`,
  body: () => `
<main class="et">
  <header class="et-fire">
    <div class="et-nav"><b>Embers Trail Log</b><nav aria-label="Primary"><a href="#log">Entries</a><a href="#route">Route</a><a href="#kit">Kit</a></nav></div>
    <small>DAY 4 · CAMP 3 · 2,140 M · CLEAR, 2°C</small>
    <h1>Still warm after the sun is gone</h1>
    <p>Notes from a nine-day walk through the red canyons. Written by the fire, usually with cold hands and the last of the coffee.</p>
  </header>
  <section class="et-elev" id="route">
    <h2>ELEVATION · CANYON LOOP · 9 DAYS</h2>
    <svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path class="fl" d="M0 60 L0 42 L40 36 L80 44 L120 22 L160 30 L200 10 L240 24 L280 16 L320 34 L360 26 L400 38 L400 60Z"/><path class="ln" d="M0 42 L40 36 L80 44 L120 22 L160 30 L200 10 L240 24 L280 16 L320 34 L360 26 L400 38"/></svg>
    <div class="et-stats"><span>dist <b>94 km</b></span><span>gain <b>3,410 m</b></span><span>water <b>3 L</b></span><span>miles to coffee <b>∞</b></span></div>
  </section>
  <section class="et-log" id="log">
    <article class="et-ent"><time><b>04</b>OCT · 21:10</time><div><h3>Switchbacks at Hollow Rock</h3><p>Boots wet to the ankle after the third crossing. We dried them on a flat stone while the canyon wall turned from rust to copper to nothing. Dinner was rice and the good kind of silence.</p><span>#camp3</span><span>#creek</span></div></article>
    <article class="et-ent"><time><b>03</b>OCT · 20:40</time><div><h3>The long dry stretch</h3><p>Eleven hours between springs. Carried more water than pride. The ember bed at night held its heat better than the sleeping bags did.</p><span>#dry</span><span>#embers</span></div></article>
  </section>
  <blockquote class="et-kit" id="kit">"Pack the kit for the worst hour, not the best one."</blockquote>
  <footer class="et-foot"><span>Embers Trail Log · written offline, posted from the next town</span><span>Gear list · Maps · Leave no trace</span></footer>
</main>`,
  div: () => `
<div class="lf-et" data-lookfeel-div="dark-rugged">
<style>
.lf-et{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-et-f{position:relative;padding:1.2rem 1.2rem 1.6rem;background:radial-gradient(ellipse at 50% 120%,var(--vibe-quote-glow),transparent 60%),var(--vibe-window-bg)}
.lf-et-f small{font:400 .62rem "Fira Code",monospace;letter-spacing:.14em;color:var(--vibe-action-fg)}
.lf-et-f b{display:block;margin-top:.3rem;font:700 1.45rem/1.05 var(--font-display)}
.lf-et-e{display:grid;grid-template-columns:3.6rem 1fr;gap:1rem;padding:.8rem 1.2rem;background:var(--vibe-panel-bg);border-top:1px solid var(--vibe-border)}
.lf-et-e time{font:700 1.8rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-et-e time i{display:block;font:400 .58rem "Fira Code",monospace;font-style:normal;color:var(--vibe-action-fg)}
.lf-et-e p{margin:0;font-size:.8rem;line-height:1.5;color:var(--vibe-quote-text)}
</style>
  <div class="lf-et-f"><small>EMBERS TRAIL LOG · DAY 4 · 2,140 M</small><b>Still warm after the sun is gone</b></div>
  <div class="lf-et-e"><time>04<i>OCT 21:10</i></time><p>Switchbacks at Hollow Rock. Boots wet to the ankle; dried them on a flat stone while the wall went from rust to copper.</p></div>
</div>`,
};
