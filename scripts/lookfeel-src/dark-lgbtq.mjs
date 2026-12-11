/** LGBTQ (Dark) — Wet Neon FM: a late-night parade radio station with an on-air deck and rainbow EQ. */
export default {
  fonts: "Bungee&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500",
  fontVars: `--font-display:"Bungee",Impact,sans-serif;--font-body:"IBM Plex Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.wn{min-height:100vh;background:linear-gradient(180deg,var(--vibe-window-bg),var(--vibe-surface-bg) 70%)}
.wn-top{display:grid;grid-template-columns:auto 1fr auto;gap:1.5rem;align-items:center;padding:1rem clamp(1rem,4vw,3rem);border-bottom:1px solid var(--vibe-border)}
.wn-logo{font:400 1.5rem/1 var(--font-display);color:var(--vibe-window-fg);text-shadow:0 0 .6rem var(--vibe-action-fg),0 0 1.6rem var(--vibe-quote-glow)}
.wn-logo small{display:block;margin-top:.3rem;font:500 .62rem "IBM Plex Mono",monospace;letter-spacing:.2em;color:var(--vibe-quote-glow);text-shadow:none}
.wn-freq{font:500 .78rem "IBM Plex Mono",monospace;color:var(--vibe-weekday-header);letter-spacing:.1em}
.wn-top nav{display:flex;gap:1.1rem;font-size:.84rem;font-weight:500}
.wn-top nav a{color:var(--vibe-interval-fg);text-decoration:none}
.wn-deck{display:grid;grid-template-columns:1.3fr 1fr;gap:1px;background:var(--vibe-border);margin:2rem clamp(1rem,4vw,3rem) 0;border:1px solid var(--vibe-border)}
.wn-air{padding:1.8rem;background:var(--vibe-prompt-bg)}
.wn-live{display:inline-flex;align-items:center;gap:.5rem;font:500 .72rem "IBM Plex Mono",monospace;letter-spacing:.2em;color:var(--vibe-chart-highlight)}
.wn-live::before{content:"";width:.6rem;height:.6rem;border-radius:50%;background:var(--vibe-chart-highlight);box-shadow:0 0 .8rem var(--vibe-chart-highlight)}
.wn-air h1{margin:1rem 0 .5rem;font:400 clamp(2rem,5vw,3.4rem)/1 var(--font-display)}
.wn-air h1 span{background:linear-gradient(90deg,var(--vibe-chart-highlight),var(--vibe-today-bg),var(--vibe-weekday-header),var(--vibe-quote-glow),var(--vibe-interval-fg),var(--vibe-action-fg));-webkit-background-clip:text;background-clip:text;color:transparent}
.wn-air p{margin:0;max-width:30rem;color:var(--vibe-quote-text);line-height:1.55}
.wn-eq{display:flex;align-items:flex-end;gap:.35rem;height:4.4rem;margin-top:1.5rem}
.wn-eq i{flex:1;max-width:1.6rem;border-radius:2px 2px 0 0;box-shadow:0 0 .8rem currentColor}
.wn-q{padding:1.8rem;background:var(--vibe-card-bg)}
.wn-q h2{margin:0 0 1rem;font:500 .74rem "IBM Plex Mono",monospace;letter-spacing:.2em;color:var(--vibe-weekday-header)}
.wn-q li{list-style:none;display:flex;justify-content:space-between;gap:1rem;padding:.65rem 0;border-bottom:1px solid var(--vibe-border);font-size:.9rem}
.wn-q ul{margin:0;padding:0}
.wn-q li span{font:400 .76rem "IBM Plex Mono",monospace;color:var(--vibe-muted-fg)}
.wn-sched{padding:2.4rem clamp(1rem,4vw,3rem) 3rem}
.wn-sched h2{margin:0 0 1.2rem;font:400 1.2rem var(--font-display)}
.wn-slots{display:grid;grid-template-columns:repeat(4,1fr);gap:.9rem}
.wn-slot{padding:1rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-top:3px solid var(--c)}
.wn-slot time{font:500 .74rem "IBM Plex Mono",monospace;color:var(--c)}
.wn-slot b{display:block;margin:.4rem 0 .3rem;font:600 1rem var(--font-body)}
.wn-slot span{font-size:.82rem;color:var(--vibe-muted-fg)}
.wn-foot{padding:1.2rem clamp(1rem,4vw,3rem) 2rem;border-top:1px solid var(--vibe-border);font:400 .72rem "IBM Plex Mono",monospace;color:var(--vibe-muted-fg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem}
@media(max-width:820px){.wn-top{grid-template-columns:1fr}.wn-deck{grid-template-columns:1fr}.wn-slots{grid-template-columns:1fr 1fr}}
`,
  body: () => `
<div class="wn">
  <header class="wn-top">
    <div class="wn-logo">WET NEON FM<small>pride never signs off</small></div>
    <div class="wn-freq">98.7 · ONLINE · 24/7</div>
    <nav aria-label="Primary"><a href="#air">On air</a><a href="#sched">Schedule</a><a href="#requests">Requests</a><a href="#crew">The crew</a></nav>
  </header>
  <section class="wn-deck" id="air">
    <div class="wn-air">
      <div class="wn-live">ON AIR · 23:40</div>
      <h1>The parade <span>after the parade</span></h1>
      <p>Rain on the asphalt, glitter in the gutters, and three hours of house, ballads and callers who just need to say it out loud. Pick up the phone — we're awake.</p>
      <div class="wn-eq" aria-hidden="true">
        <i style="height:45%;background:var(--vibe-chart-highlight);color:var(--vibe-chart-highlight)"></i><i style="height:80%;background:var(--vibe-today-bg);color:var(--vibe-today-bg)"></i><i style="height:60%;background:var(--vibe-weekday-header);color:var(--vibe-weekday-header)"></i><i style="height:95%;background:var(--vibe-quote-glow);color:var(--vibe-quote-glow)"></i><i style="height:55%;background:var(--vibe-interval-fg);color:var(--vibe-interval-fg)"></i><i style="height:75%;background:var(--vibe-action-fg);color:var(--vibe-action-fg)"></i><i style="height:35%;background:var(--vibe-chart-highlight);color:var(--vibe-chart-highlight)"></i><i style="height:65%;background:var(--vibe-today-bg);color:var(--vibe-today-bg)"></i>
      </div>
    </div>
    <div class="wn-q" id="requests">
      <h2>UP NEXT · REQUESTS</h2>
      <ul>
        <li>Dancing on the ceiling, again <span>for Rue</span></li>
        <li>Anything by the Mirror Sisters <span>for Dani</span></li>
        <li>That slow one from the 2009 march <span>for "everyone at table 6"</span></li>
        <li>A lullaby for the night-shift nurses <span>for Mo</span></li>
      </ul>
    </div>
  </section>
  <section class="wn-sched" id="sched">
    <h2>Tonight's lineup</h2>
    <div class="wn-slots">
      <div class="wn-slot" style="--c:var(--vibe-chart-highlight)"><time>20:00</time><b>Rush Hour Realness</b><span>Commute-proof club edits</span></div>
      <div class="wn-slot" style="--c:var(--vibe-weekday-header)"><time>22:00</time><b>Coming Out Stories</b><span>Listener-told, never scripted</span></div>
      <div class="wn-slot" style="--c:var(--vibe-quote-glow)"><time>23:30</time><b>Wet Neon Sessions</b><span>Live from the back room</span></div>
      <div class="wn-slot" style="--c:var(--vibe-action-fg)"><time>02:00</time><b>The Hush Hour</b><span>Slow songs for the long walk home</span></div>
    </div>
  </section>
  <footer class="wn-foot"><span>WET NEON FM · community-run, listener-funded</span><span id="crew">help line list · accessibility · support the station</span></footer>
</div>`,
  div: () => `
<div class="lf-wn" data-lookfeel-div="dark-lgbtq">
<style>
.lf-wn{font-family:var(--font-body);background:var(--vibe-surface-bg);color:var(--vibe-window-fg);padding:1rem}
.lf-wn-h{display:flex;justify-content:space-between;align-items:baseline}
.lf-wn-h b{font:400 1.2rem var(--font-display);text-shadow:0 0 .5rem var(--vibe-action-fg)}
.lf-wn-h span{font:500 .66rem "IBM Plex Mono",monospace;color:var(--vibe-chart-highlight);letter-spacing:.16em}
.lf-wn-c{margin-top:.8rem;padding:1rem;background:var(--vibe-prompt-bg);border:1px solid var(--vibe-border)}
.lf-wn-c strong{display:block;font:400 1.4rem/1 var(--font-display)}
.lf-wn-c p{margin:.4rem 0 .8rem;font-size:.78rem;color:var(--vibe-quote-text)}
.lf-wn-e{display:flex;align-items:flex-end;gap:.25rem;height:2.4rem}
.lf-wn-e i{flex:1;box-shadow:0 0 .5rem currentColor}
</style>
  <div class="lf-wn-h"><b>WET NEON FM</b><span>● ON AIR 23:40</span></div>
  <div class="lf-wn-c"><strong>The parade after the parade</strong><p>Rain on the asphalt, glitter in the gutters, three hours of callers and house.</p>
    <div class="lf-wn-e"><i style="height:50%;background:var(--vibe-chart-highlight);color:var(--vibe-chart-highlight)"></i><i style="height:90%;background:var(--vibe-today-bg);color:var(--vibe-today-bg)"></i><i style="height:60%;background:var(--vibe-weekday-header);color:var(--vibe-weekday-header)"></i><i style="height:100%;background:var(--vibe-quote-glow);color:var(--vibe-quote-glow)"></i><i style="height:55%;background:var(--vibe-interval-fg);color:var(--vibe-interval-fg)"></i><i style="height:80%;background:var(--vibe-action-fg);color:var(--vibe-action-fg)"></i></div></div>
</div>`,
};
