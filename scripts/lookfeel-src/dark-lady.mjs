/** Lady (Dark) — After Eight: a night-out concierge with a guest list, door times and a neon-through-glass hero. */
export default {
  fonts: "Cormorant:ital,wght@0,500;0,700;1,500&family=Manrope:wght@400;500;700",
  fontVars: `--font-display:"Cormorant",Georgia,serif;--font-body:"Manrope",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.ae{min-height:100vh;background:var(--vibe-window-bg)}
.ae-nav{display:flex;justify-content:space-between;align-items:center;padding:1.1rem clamp(1rem,4vw,3.5rem)}
.ae-nav b{font:italic 700 1.7rem var(--font-display);color:var(--vibe-chart-highlight)}
.ae-nav b span{color:var(--vibe-action-fg)}
.ae-nav nav{display:flex;gap:1.4rem;font-size:.8rem;font-weight:500;color:var(--vibe-weekday-header)}
.ae-nav nav a{color:inherit;text-decoration:none}
.ae-nav .ae-rsvp{padding:.5rem 1.1rem;border:1px solid var(--vibe-action-fg);border-radius:99px;color:var(--vibe-action-fg)}
.ae-hero{position:relative;margin:0 clamp(1rem,4vw,3.5rem);min-height:30rem;border-radius:1.2rem;overflow:hidden;background:var(--vibe-prompt-bg);border:1px solid var(--vibe-border)}
.ae-glow{position:absolute;inset:0;background:radial-gradient(ellipse at 78% 35%,color-mix(in srgb,var(--vibe-interval-fg) 55%,transparent),transparent 45%),radial-gradient(ellipse at 90% 80%,color-mix(in srgb,var(--vibe-action-fg) 55%,transparent),transparent 40%),radial-gradient(ellipse at 20% 110%,color-mix(in srgb,var(--vibe-quote-glow) 35%,transparent),transparent 45%);filter:blur(.6rem)}
.ae-pane{position:absolute;right:6%;top:12%;bottom:12%;width:34%;display:grid;grid-template-columns:1fr 1fr;gap:.5rem;opacity:.85}
.ae-pane i{border:2px solid color-mix(in srgb,var(--vibe-chart-highlight) 60%,transparent);border-radius:.3rem;background:color-mix(in srgb,var(--vibe-window-bg) 45%,transparent);backdrop-filter:blur(.5rem)}
.ae-text{position:relative;padding:clamp(2rem,5vw,4.5rem);max-width:34rem;display:flex;flex-direction:column;gap:1rem;height:100%;min-height:30rem;justify-content:flex-end}
.ae-text small{font-size:.72rem;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.ae-text h1{margin:0;font:italic 700 clamp(3rem,8vw,5.6rem)/.9 var(--font-display);color:var(--vibe-window-fg)}
.ae-text p{margin:0;line-height:1.6;color:var(--vibe-quote-text)}
.ae-grid{display:grid;grid-template-columns:1.2fr 1fr;gap:1.2rem;padding:1.6rem clamp(1rem,4vw,3.5rem) 3rem}
.ae-list{background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-radius:1rem;padding:1.4rem 1.6rem}
.ae-list h2{margin:0 0 .8rem;font:italic 700 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
.ae-guest{display:grid;grid-template-columns:2.2rem 1fr auto;align-items:center;gap:.9rem;padding:.7rem 0;border-bottom:1px solid var(--vibe-border);font-size:.92rem}
.ae-guest:last-child{border:0}
.ae-guest i{width:2.2rem;height:2.2rem;border-radius:50%;background:linear-gradient(135deg,var(--vibe-action-fg),var(--vibe-interval-fg))}
.ae-guest span{font-size:.74rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--vibe-quote-glow)}
.ae-door{background:var(--vibe-quote-bg);border:1px solid var(--vibe-border);border-radius:1rem;padding:1.4rem 1.6rem;display:flex;flex-direction:column;gap:.8rem}
.ae-door h2{margin:0;font:italic 700 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
.ae-door dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:.6rem 1.2rem;font-size:.9rem}
.ae-door dt{color:var(--vibe-weekday-header);font-weight:700;font-size:.74rem;letter-spacing:.12em;text-transform:uppercase;padding-top:.15rem}
.ae-door dd{margin:0;color:var(--vibe-quote-text)}
.ae-foot{padding:1.2rem clamp(1rem,4vw,3.5rem) 2rem;border-top:1px solid var(--vibe-border);font-size:.74rem;color:var(--vibe-muted-fg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem}
@media(max-width:800px){.ae-grid{grid-template-columns:1fr}.ae-nav nav a:not(.ae-rsvp){display:none}.ae-pane{width:44%}}
`,
  body: () => `
<div class="ae">
  <header class="ae-nav">
    <b>After <span>Eight</span></b>
    <nav aria-label="Primary"><a href="#tonight">Tonight</a><a href="#list">The list</a><a href="#door">Door</a><a class="ae-rsvp" href="#list">Add me</a></nav>
  </header>
  <section class="ae-hero" id="tonight">
    <div class="ae-glow"></div><div class="ae-pane" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="ae-text">
      <small>Saturday · cocktails &amp; a rooftop</small>
      <h1>Dim the room, light the person.</h1>
      <p>Our concierge for the one night a week you dress up on purpose. Three venues, one guest list, a car waiting at the corner.</p>
    </div>
  </section>
  <div class="ae-grid">
    <section class="ae-list" id="list">
      <h2>The list tonight</h2>
      <div class="ae-guest"><i></i><div>Valentina R. +1</div><span>Rooftop</span></div>
      <div class="ae-guest"><i></i><div>The Okafor sisters</div><span>Table 4</span></div>
      <div class="ae-guest"><i></i><div>Mei &amp; guests (6)</div><span>Back bar</span></div>
      <div class="ae-guest"><i></i><div>Noor, birthday</div><span>Champagne</span></div>
    </section>
    <aside class="ae-door" id="door">
      <h2>Door notes</h2>
      <dl><dt>Doors</dt><dd>8:15 pm — before nine is quiet, after eleven is loud.</dd><dt>Dress</dt><dd>Something you'd be photographed in.</dd><dt>Bring</dt><dd>One flat shoe in the bag. Trust us.</dd><dt>Home</dt><dd>Car back at 1:30, no questions.</dd></dl>
    </aside>
  </div>
  <footer class="ae-foot"><span>After Eight · members' night-out concierge</span><span>Venues · Terms · Safe rides</span></footer>
</div>`,
  div: () => `
<div class="lf-ae" data-lookfeel-div="dark-lady">
<style>
.lf-ae{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1rem}
.lf-ae-h{position:relative;overflow:hidden;border-radius:.9rem;border:1px solid var(--vibe-border);background:var(--vibe-prompt-bg);padding:1.6rem 1.2rem 1rem;min-height:8.5rem;display:flex;flex-direction:column;justify-content:flex-end}
.lf-ae-h::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 85% 30%,color-mix(in srgb,var(--vibe-interval-fg) 55%,transparent),transparent 50%),radial-gradient(ellipse at 95% 90%,color-mix(in srgb,var(--vibe-action-fg) 55%,transparent),transparent 45%)}
.lf-ae-h small,.lf-ae-h b{position:relative}
.lf-ae-h small{font-size:.6rem;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:var(--vibe-chart-highlight)}
.lf-ae-h b{font:italic 700 1.7rem/1 var(--font-display)}
.lf-ae-l{margin-top:.7rem;font-size:.8rem}
.lf-ae-l div{display:flex;justify-content:space-between;padding:.45rem 0;border-bottom:1px solid var(--vibe-border)}
.lf-ae-l span{font-size:.64rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--vibe-quote-glow)}
</style>
  <div class="lf-ae-h"><small>After Eight · Saturday</small><b>Dim the room, light the person.</b></div>
  <div class="lf-ae-l"><div>Valentina R. +1<span>Rooftop</span></div><div>The Okafor sisters<span>Table 4</span></div><div>Noor, birthday<span>Champagne</span></div></div>
</div>`,
};
