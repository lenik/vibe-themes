/** LGBTQ (Light) — Crossing Street Community Center: a civic centre site with a stripe-coded programme table. */
export default {
  fonts: "Space+Grotesk:wght@400;500;700&family=Work+Sans:wght@400;500;600",
  fontVars: `--font-display:"Space Grotesk",system-ui,sans-serif;--font-body:"Work Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.cs-flag{height:.6rem;background:linear-gradient(90deg,var(--vibe-chart-highlight) 0 16.66%,var(--vibe-today-bg) 0 33.33%,var(--vibe-weekday-header) 0 50%,var(--vibe-quote-glow) 0 66.66%,var(--vibe-interval-fg) 0 83.33%,var(--vibe-action-fg) 0)}
.cs-bar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;padding:1rem clamp(1rem,4vw,3rem);background:var(--vibe-prompt-bg);border-bottom:1px solid var(--vibe-border)}
.cs-logo{display:flex;align-items:center;gap:.7rem;font:700 1.2rem var(--font-display);letter-spacing:-.01em}
.cs-logo i{display:grid;grid-template-columns:repeat(3,.5rem);gap:2px}
.cs-logo i s{width:.5rem;height:.5rem;display:block}
.cs-bar nav{display:flex;flex-wrap:wrap;gap:1.2rem;font-size:.88rem;font-weight:500}
.cs-bar nav a{color:var(--vibe-interval-fg);text-decoration:none}
.cs-bar nav a.cs-join{padding:.45rem .9rem;border-radius:.3rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.cs-hero{display:grid;grid-template-columns:1.2fr .8fr;gap:2rem;padding:clamp(2rem,5vw,4rem) clamp(1rem,4vw,3rem)}
.cs-hero h1{margin:0;font:700 clamp(2.4rem,6vw,4.4rem)/.98 var(--font-display);letter-spacing:-.03em}
.cs-hero h1 mark{background:none;color:var(--vibe-action-fg)}
.cs-hero p{margin:1.1rem 0 0;max-width:34rem;font-size:1.05rem;line-height:1.6;color:var(--vibe-quote-text)}
.cs-btns{display:flex;gap:.7rem;margin-top:1.4rem;flex-wrap:wrap}
.cs-btns a{padding:.7rem 1.1rem;border-radius:.3rem;font-weight:600;font-size:.9rem;text-decoration:none;border:2px solid var(--vibe-chart-highlight);color:var(--vibe-chart-highlight)}
.cs-btns a:first-child{background:var(--vibe-chart-highlight);color:var(--vibe-prompt-bg)}
.cs-now{padding:1.3rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-top:.5rem solid var(--vibe-quote-glow);align-self:start}
.cs-now small{font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.cs-now b{display:block;margin:.4rem 0;font:700 1.5rem/1.15 var(--font-display)}
.cs-now span{font-size:.9rem;color:var(--vibe-muted-fg)}
.cs-prog{padding:0 clamp(1rem,4vw,3rem) 3rem}
.cs-prog h2{margin:0 0 1rem;font:700 1.5rem var(--font-display)}
.cs-table{border:1px solid var(--vibe-border);background:var(--vibe-card-bg)}
.cs-row{display:grid;grid-template-columns:.45rem 6.5rem 1fr 9rem;gap:1rem;align-items:center;padding:.9rem 1rem .9rem 0;border-bottom:1px solid var(--vibe-border)}
.cs-row:last-child{border-bottom:0}
.cs-row i{align-self:stretch}
.cs-row time{font:600 .85rem var(--font-display);color:var(--vibe-muted-fg)}
.cs-row b{display:block;font-weight:600}
.cs-row span{font-size:.85rem;color:var(--vibe-muted-fg)}
.cs-row em{font-style:normal;font-size:.76rem;font-weight:600;text-align:right;color:var(--vibe-interval-fg)}
.cs-foot{padding:1.4rem clamp(1rem,4vw,3rem) 2rem;background:var(--vibe-panel-bg);border-top:1px solid var(--vibe-border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.8rem;font-size:.8rem;color:var(--vibe-muted-fg)}
@media(max-width:760px){.cs-hero{grid-template-columns:1fr}.cs-row{grid-template-columns:.45rem 1fr}.cs-row time,.cs-row em{grid-column:2;text-align:left}}
`,
  body: () => `
<div class="cs-site">
  <div class="cs-flag"></div>
  <header class="cs-bar">
    <div class="cs-logo"><i><s style="background:var(--vibe-chart-highlight)"></s><s style="background:var(--vibe-today-bg)"></s><s style="background:var(--vibe-weekday-header)"></s><s style="background:var(--vibe-quote-glow)"></s><s style="background:var(--vibe-interval-fg)"></s><s style="background:var(--vibe-action-fg)"></s></i>Crossing Street Center</div>
    <nav aria-label="Primary"><a href="#programme">Programme</a><a href="#services">Services</a><a href="#rooms">Rooms</a><a href="#volunteer">Volunteer</a><a class="cs-join" href="#join">Get involved</a></nav>
  </header>
  <section class="cs-hero">
    <div>
      <h1>Come as you are. <mark>Stay as you grow.</mark></h1>
      <p>A free community center on the corner of Crossing and 4th — legal clinic on Mondays, choir on Thursdays, and a kitchen table that is never reserved.</p>
      <div class="cs-btns" id="join"><a href="#programme">See this week</a><a href="#volunteer">Give an hour</a></div>
    </div>
    <aside class="cs-now"><small>Tonight · Room 2</small><b>Trans &amp; non-binary writers' circle</b><span>7:00 pm · tea, pens and step-free entry. No sign-up needed.</span></aside>
  </section>
  <section class="cs-prog" id="programme">
    <h2>This week at Crossing Street</h2>
    <div class="cs-table">
      <div class="cs-row"><i style="background:var(--vibe-chart-highlight)"></i><time>Mon 6:00</time><div><b>Free legal clinic</b><span>Name changes, housing, immigration paperwork</span></div><em>Room 1 · drop-in</em></div>
      <div class="cs-row"><i style="background:var(--vibe-today-bg)"></i><time>Tue 12:30</time><div><b>Elder lunch club</b><span>Hot meal and cards; rides arranged on request</span></div><em>Kitchen · weekly</em></div>
      <div class="cs-row"><i style="background:var(--vibe-weekday-header)"></i><time>Wed 5:30</time><div><b>Youth drop-in &amp; homework hour</b><span>Ages 14–24, snacks, quiet corner</span></div><em>Room 3 · weekly</em></div>
      <div class="cs-row"><i style="background:var(--vibe-quote-glow)"></i><time>Thu 7:00</time><div><b>Community choir</b><span>No audition. Bring a voice, any voice</span></div><em>Hall · weekly</em></div>
      <div class="cs-row"><i style="background:var(--vibe-interval-fg)"></i><time>Fri 8:00</time><div><b>Open mic &amp; dessert night</b><span>Poems, stand-up, a very long cake table</span></div><em>Hall · monthly</em></div>
      <div class="cs-row"><i style="background:var(--vibe-action-fg)"></i><time>Sat 10:00</time><div><b>Couples &amp; chosen-family counselling</b><span>Sliding scale, interpreters available</span></div><em>By booking</em></div>
    </div>
  </section>
  <footer class="cs-foot"><span>Crossing Street Center · registered charity · wheelchair accessible · all-gender restrooms</span><span>Newsletter · Accessibility · Donate</span></footer>
</div>`,
  div: () => `
<div class="lf-cs" data-lookfeel-div="light-lgbtq">
<style>
.lf-cs{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-cs-flag{height:.45rem;background:linear-gradient(90deg,var(--vibe-chart-highlight) 0 16.66%,var(--vibe-today-bg) 0 33.33%,var(--vibe-weekday-header) 0 50%,var(--vibe-quote-glow) 0 66.66%,var(--vibe-interval-fg) 0 83.33%,var(--vibe-action-fg) 0)}
.lf-cs-top{display:flex;justify-content:space-between;align-items:center;padding:.7rem 1rem;background:var(--vibe-prompt-bg);border-bottom:1px solid var(--vibe-border)}
.lf-cs-top b{font:700 1rem var(--font-display)}.lf-cs-top span{font-size:.72rem;color:var(--vibe-interval-fg);font-weight:600}
.lf-cs-b{padding:.4rem 1rem .8rem;background:var(--vibe-card-bg)}
.lf-cs-r{display:grid;grid-template-columns:.35rem 4.4rem 1fr;gap:.7rem;padding:.55rem 0;border-bottom:1px solid var(--vibe-border);font-size:.8rem;align-items:center}
.lf-cs-r:last-child{border:0}.lf-cs-r time{color:var(--vibe-muted-fg);font:600 .72rem var(--font-display)}.lf-cs-r i{align-self:stretch}
</style>
  <div class="lf-cs-flag"></div>
  <div class="lf-cs-top"><b>Crossing Street Center</b><span>This week →</span></div>
  <div class="lf-cs-b">
    <div class="lf-cs-r"><i style="background:var(--vibe-chart-highlight)"></i><time>Mon 6:00</time><span>Free legal clinic</span></div>
    <div class="lf-cs-r"><i style="background:var(--vibe-weekday-header)"></i><time>Wed 5:30</time><span>Youth drop-in &amp; homework hour</span></div>
    <div class="lf-cs-r"><i style="background:var(--vibe-quote-glow)"></i><time>Thu 7:00</time><span>Community choir — no audition</span></div>
    <div class="lf-cs-r"><i style="background:var(--vibe-action-fg)"></i><time>Fri 8:00</time><span>Open mic &amp; dessert night</span></div>
  </div>
</div>`,
};
