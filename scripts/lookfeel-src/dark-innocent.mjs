/** Innocent (Dark) — Nightlight Library: bedtime story shelf under a periwinkle moon. */
export default {
  fonts: "Quicksand:wght@400;500;700&family=Lora:ital,wght@0,400;0,600;1,400",
  fontVars: `--font-display:"Lora",Georgia,serif;--font-body:"Quicksand",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);line-height:1.6}
.nl{min-height:100vh;background:radial-gradient(ellipse at 80% 0,color-mix(in srgb,var(--vibe-quote-glow) 28%,transparent),transparent 50%),var(--vibe-window-bg);position:relative;overflow:hidden}
.nl-stars{position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(circle,var(--vibe-chart-highlight) 0 1px,transparent 1.5px),radial-gradient(circle,var(--vibe-quote-glow) 0 1px,transparent 1.5px);background-size:140px 120px,210px 170px;background-position:20px 30px,90px 80px;opacity:.28}
.nl-bar{position:relative;display:flex;justify-content:space-between;align-items:center;padding:1.2rem clamp(1.2rem,5vw,4rem)}
.nl-logo{display:flex;align-items:center;gap:.6rem;font:600 1.15rem var(--font-display);color:var(--vibe-chart-highlight)}
.nl-moon{width:1.5rem;height:1.5rem;border-radius:50%;background:var(--vibe-quote-glow);box-shadow:inset -.45rem -.1rem 0 var(--vibe-window-bg),0 0 1.2rem color-mix(in srgb,var(--vibe-quote-glow) 60%,transparent)}
.nl-links{display:flex;gap:1.3rem;font-size:.82rem;font-weight:500;color:var(--vibe-weekday-header)}
.nl-links a{color:inherit;text-decoration:none}
.nl-hero{position:relative;padding:3.5rem clamp(1.2rem,5vw,4rem) 2.5rem;max-width:56rem}
.nl-hero small{display:inline-block;padding:.3rem .8rem;border-radius:99px;background:var(--vibe-selected-bg);color:var(--vibe-interval-fg);font-size:.72rem;font-weight:700;letter-spacing:.08em}
.nl-hero h1{margin:1.1rem 0 .8rem;font:italic 400 clamp(2.4rem,6vw,4rem)/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.nl-hero p{max-width:32rem;margin:0;color:var(--vibe-quote-text)}
.nl-play{margin-top:1.6rem;display:inline-flex;align-items:center;gap:.7rem;padding:.7rem 1.2rem;border-radius:99px;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font-weight:700;font-size:.85rem;text-decoration:none}
.nl-shelf{position:relative;padding:1rem clamp(1.2rem,5vw,4rem) 2.5rem}
.nl-shelf h2{margin:0 0 1rem;font:600 1.05rem var(--font-body);letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.nl-books{display:flex;gap:1rem;overflow-x:auto;padding-bottom:1.1rem;border-bottom:.6rem solid var(--vibe-panel-bg)}
.nl-book{flex:0 0 11.5rem;height:15rem;border-radius:.3rem 1rem 1rem .3rem;padding:1rem;display:flex;flex-direction:column;justify-content:space-between;border:1px solid var(--vibe-border);border-left:.7rem solid var(--vibe-action-fg);background:var(--vibe-card-bg)}
.nl-book:nth-child(2){background:var(--vibe-interval-bg);border-left-color:var(--vibe-interval-fg)}
.nl-book:nth-child(3){background:var(--vibe-selected-bg);border-left-color:var(--vibe-quote-glow)}
.nl-book:nth-child(4){background:var(--vibe-today-bg);border-left-color:var(--vibe-chart-highlight)}
.nl-book b{font:italic 600 1.15rem/1.2 var(--font-display);color:var(--vibe-chart-highlight)}
.nl-book span{font-size:.74rem;color:var(--vibe-muted-fg)}
.nl-lullaby{position:relative;margin:0 clamp(1.2rem,5vw,4rem) 2.5rem;padding:1.6rem;border-radius:1.2rem;background:var(--vibe-quote-bg);border:1px solid var(--vibe-border);display:grid;grid-template-columns:auto 1fr;gap:1.4rem;align-items:center}
.nl-lullaby q{font:italic 400 1.25rem/1.4 var(--font-display);color:var(--vibe-quote-text);quotes:none}
.nl-lullaby cite{display:block;margin-top:.5rem;font:500 .78rem var(--font-body);color:var(--vibe-muted-fg);font-style:normal}
.nl-dot{width:4rem;height:4rem;border-radius:50%;background:radial-gradient(circle at 35% 35%,var(--vibe-chart-highlight),var(--vibe-quote-glow) 70%)}
.nl-foot{position:relative;padding:1.4rem clamp(1.2rem,5vw,4rem) 2.4rem;font-size:.76rem;color:var(--vibe-muted-fg);border-top:1px solid var(--vibe-border)}
@media(max-width:600px){.nl-links{display:none}.nl-lullaby{grid-template-columns:1fr}}
`,
  body: () => `
<main class="nl">
  <div class="nl-stars"></div>
  <header class="nl-bar">
    <div class="nl-logo"><span class="nl-moon"></span>Nightlight Library</div>
    <nav class="nl-links"><a href="#tonight">Tonight</a><a href="#shelf">The shelf</a><a href="#grownups">For grown-ups</a></nav>
  </header>
  <section class="nl-hero" id="tonight">
    <small>BEDTIME · 7:30 PM · 12 MIN</small>
    <h1>The little fox who borrowed the moon</h1>
    <p>Read aloud by lamplight. Everything in this story is kind, and nothing in it is in a hurry. You may fall asleep in the middle.</p>
    <a class="nl-play" href="#tonight">▶ Begin the story</a>
  </section>
  <section class="nl-shelf" id="shelf">
    <h2>On the low shelf</h2>
    <div class="nl-books">
      <div class="nl-book"><b>Bear's Quiet Soup</b><span>8 min · slow</span></div>
      <div class="nl-book"><b>The Night Post Owl</b><span>11 min · soft</span></div>
      <div class="nl-book"><b>Pillow Island</b><span>14 min · sleepy</span></div>
      <div class="nl-book"><b>Counting Fireflies</b><span>6 min · hush</span></div>
      <div class="nl-book"><b>Rain on the Greenhouse</b><span>9 min · gentle</span></div>
    </div>
  </section>
  <aside class="nl-lullaby" id="grownups">
    <div class="nl-dot"></div>
    <div><q>If the story ends before the sleeping does, start it again more softly.</q><cite>— from the reading guide for grown-ups</cite></div>
  </aside>
  <footer class="nl-foot">Nightlight Library · read-aloud stories without screens in the room · lamp not included</footer>
</main>`,
  div: () => `
<div class="lf-nl" data-lookfeel-div="dark-innocent">
<style>
.lf-nl{font-family:var(--font-body);background:radial-gradient(ellipse at 85% 0,color-mix(in srgb,var(--vibe-quote-glow) 28%,transparent),transparent 55%),var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1rem}
.lf-nl-top{display:flex;align-items:center;gap:.5rem;font:600 1rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-nl-top i{width:1.1rem;height:1.1rem;border-radius:50%;background:var(--vibe-quote-glow);box-shadow:inset -.35rem -.05rem 0 var(--vibe-window-bg)}
.lf-nl h4{margin:.9rem 0 .3rem;font:italic 400 1.45rem/1.15 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-nl p{margin:0;font-size:.78rem;color:var(--vibe-quote-text);max-width:24rem}
.lf-nl-row{display:flex;gap:.6rem;margin-top:.9rem;padding-bottom:.6rem;border-bottom:.4rem solid var(--vibe-panel-bg)}
.lf-nl-row span{flex:1;min-height:5.2rem;padding:.6rem;border-radius:.2rem .7rem .7rem .2rem;border-left:.45rem solid var(--vibe-action-fg);background:var(--vibe-card-bg);border-top:1px solid var(--vibe-border);font:italic 600 .82rem/1.2 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-nl-row span:nth-child(2){border-left-color:var(--vibe-interval-fg);background:var(--vibe-interval-bg)}
.lf-nl-row span:nth-child(3){border-left-color:var(--vibe-quote-glow);background:var(--vibe-selected-bg)}
</style>
  <div class="lf-nl-top"><i></i>Nightlight Library</div>
  <h4>The little fox who borrowed the moon</h4>
  <p>Read aloud by lamplight. Nothing in this story is in a hurry.</p>
  <div class="lf-nl-row"><span>Bear's Quiet Soup</span><span>The Night Post Owl</span><span>Pillow Island</span></div>
</div>`,
};
