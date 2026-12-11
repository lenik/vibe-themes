/** Lesbian (Dark) — Afterheat: a slow-supper listening bar's tasting menu with dotted leaders. */
export default {
  fonts: "Playfair+Display:ital,wght@0,500;0,700;1,500&family=Karla:wght@400;500",
  fontVars: `--font-display:"Playfair Display",Georgia,serif;--font-body:"Karla",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.ah{max-width:60rem;margin:0 auto;min-height:100vh;background:var(--vibe-window-bg);border-left:1px solid var(--vibe-border);border-right:1px solid var(--vibe-border)}
.ah-top{display:flex;justify-content:space-between;align-items:baseline;padding:1.2rem 2rem;border-bottom:1px solid var(--vibe-border);font-size:.74rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.ah-top b{font:italic 700 1.6rem var(--font-display);letter-spacing:0;text-transform:none;color:var(--vibe-chart-highlight)}
.ah-top nav{display:flex;gap:1.4rem}.ah-top nav a{color:inherit;text-decoration:none}
.ah-hero{position:relative;padding:4rem 2rem 3.4rem;text-align:center;background:radial-gradient(ellipse at 50% 100%,var(--vibe-today-bg),transparent 65%)}
.ah-hero::after{content:"";position:absolute;left:50%;bottom:0;width:7rem;height:1px;background:var(--vibe-action-fg);transform:translateX(-50%)}
.ah-hero small{font-size:.72rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-interval-fg)}
.ah-hero h1{margin:1rem auto .8rem;max-width:14ch;font:italic 500 clamp(2.6rem,7vw,4.6rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.ah-hero p{margin:0 auto;max-width:30rem;line-height:1.65;color:var(--vibe-quote-text)}
.ah-menu{display:grid;grid-template-columns:1fr 1fr;gap:3rem;padding:3rem 2rem}
.ah-menu h2{margin:0 0 1.4rem;padding-bottom:.6rem;border-bottom:1px solid var(--vibe-action-fg);font:italic 500 1.5rem var(--font-display);color:var(--vibe-action-fg)}
.ah-dish{display:flex;align-items:baseline;gap:.5rem;margin-bottom:.2rem}
.ah-dish b{font:700 1.02rem var(--font-display)}
.ah-dish s{flex:1;border-bottom:1px dotted var(--vibe-border);text-decoration:none;transform:translateY(-.25rem)}
.ah-dish span{font-size:.9rem;color:var(--vibe-interval-fg);font-weight:500}
.ah-note{margin:0 0 1.4rem;font-size:.86rem;line-height:1.5;color:var(--vibe-muted-fg)}
.ah-card{margin:0 2rem 2.4rem;padding:1.6rem 2rem;display:grid;grid-template-columns:auto 1fr;gap:1.6rem;align-items:center;background:var(--vibe-quote-bg);border:1px solid var(--vibe-border);border-left:4px solid var(--vibe-quote-glow)}
.ah-card time{font:italic 700 2.8rem/1 var(--font-display);color:var(--vibe-chart-highlight);text-align:center}
.ah-card time small{display:block;font:500 .66rem var(--font-body);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.ah-card p{margin:0;line-height:1.6;color:var(--vibe-quote-text)}
.ah-card p strong{display:block;margin-bottom:.3rem;font:700 1.2rem var(--font-display);color:var(--vibe-window-fg)}
.ah-foot{padding:1.4rem 2rem 2rem;border-top:1px solid var(--vibe-border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem;font-size:.76rem;color:var(--vibe-muted-fg)}
@media(max-width:700px){.ah-menu{grid-template-columns:1fr;gap:2rem}.ah-top nav{display:none}.ah-card{grid-template-columns:1fr}}
`,
  body: () => `
<div class="ah">
  <header class="ah-top"><b>Afterheat</b><nav aria-label="Primary"><a href="#menu">Menu</a><a href="#table">The table</a><a href="#sundays">Sundays</a><a href="#book">Reserve</a></nav></header>
  <section class="ah-hero">
    <small>supper club · open after nine</small>
    <h1>Come in from the heat of the day</h1>
    <p>Twelve seats, one long table, low light the color of terracotta. We cook slowly for people who stay slowly.</p>
  </section>
  <div class="ah-menu" id="menu">
    <section>
      <h2>To begin</h2>
      <div class="ah-dish"><b>Charred blood orange</b><s></s><span>9</span></div><p class="ah-note">burrata, smoked honey, chili ember</p>
      <div class="ah-dish"><b>Rose-pepper beetroot</b><s></s><span>11</span></div><p class="ah-note">whipped feta, toasted pistachio</p>
      <div class="ah-dish"><b>Warm figs, late harvest</b><s></s><span>10</span></div><p class="ah-note">cocoa nib, cured yolk, brown butter</p>
    </section>
    <section>
      <h2>To stay</h2>
      <div class="ah-dish"><b>Clay-pot lamb shoulder</b><s></s><span>29</span></div><p class="ah-note">apricot, saffron rice, burnt-orange salsa</p>
      <div class="ah-dish"><b>Smoked aubergine, whole</b><s></s><span>22</span></div><p class="ah-note">tahini ember, pomegranate, flatbread</p>
      <div class="ah-dish"><b>Dark chocolate, olive oil</b><s></s><span>9</span></div><p class="ah-note">sea salt, blush-pink peppercorn</p>
    </section>
  </div>
  <aside class="ah-card" id="sundays">
    <time>SUN<small>every week</small></time>
    <p><strong>The long table, family style</strong>Seven courses, one bill split by everyone, no phones face-up. Bring someone you want to be quiet with.</p>
  </aside>
  <footer class="ah-foot" id="book"><span>Afterheat · 12 Ember Lane · reservations by message only</span><span>Gift cards · Press · Hours</span></footer>
</div>`,
  div: () => `
<div class="lf-ah" data-lookfeel-div="dark-lesbian">
<style>
.lf-ah{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1.2rem}
.lf-ah-t{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:.6rem;border-bottom:1px solid var(--vibe-border)}
.lf-ah-t b{font:italic 700 1.3rem var(--font-display);color:var(--vibe-chart-highlight)}.lf-ah-t span{font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.lf-ah h4{margin:.9rem 0 .7rem;font:italic 500 1.2rem var(--font-display);color:var(--vibe-action-fg)}
.lf-ah-d{display:flex;gap:.4rem;align-items:baseline;font-size:.84rem;margin-bottom:.35rem}
.lf-ah-d b{font:700 .9rem var(--font-display)}.lf-ah-d s{flex:1;border-bottom:1px dotted var(--vibe-border);text-decoration:none}.lf-ah-d span{color:var(--vibe-interval-fg)}
</style>
  <div class="lf-ah-t"><b>Afterheat</b><span>supper club · after nine</span></div>
  <h4>To stay</h4>
  <div class="lf-ah-d"><b>Clay-pot lamb shoulder</b><s></s><span>29</span></div>
  <div class="lf-ah-d"><b>Smoked aubergine, whole</b><s></s><span>22</span></div>
  <div class="lf-ah-d"><b>Dark chocolate, olive oil</b><s></s><span>9</span></div>
</div>`,
};
