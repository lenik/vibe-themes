/** Only Yesterday (Light) — safflower farm-stay inn in the Yamagata hills. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Zen+Old+Mincho:wght@400;600;700&family=Zen+Kaku+Gothic+New:wght@400;500",
  fontVars: `--font-display:"Zen Old Mincho","Noto Serif JP",serif;--font-body:"Zen Kaku Gothic New","Noto Sans JP",sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:15px/1.85 var(--font-body)}
a{color:var(--vibe-action-fg)}
.oy-head{display:flex;justify-content:space-between;align-items:center;padding:1.2rem clamp(1.2rem,5vw,4rem)}
.oy-brand{font:700 1.5rem/1.1 var(--font-display);letter-spacing:.2em;color:var(--vibe-chart-highlight)}
.oy-brand small{display:block;font:400 .7rem var(--font-body);letter-spacing:.3em;color:var(--vibe-muted-fg);margin-top:.3rem}
.oy-head nav{display:flex;gap:1.4rem;font-size:.82rem;letter-spacing:.12em;flex-wrap:wrap}
.oy-head nav a{text-decoration:none;color:var(--vibe-window-fg)}
.oy-scene{display:grid;grid-template-columns:1fr 3.4rem;min-height:30rem;margin:0 clamp(1.2rem,5vw,4rem);border-top:1px solid var(--vibe-border);border-bottom:1px solid var(--vibe-border)}
.oy-field{position:relative;overflow:hidden;background:linear-gradient(180deg,var(--vibe-quote-bg) 0,var(--vibe-quote-bg) 42%,var(--vibe-interval-bg) 42%,var(--vibe-interval-bg) 100%)}
.oy-sun{position:absolute;top:12%;left:64%;width:5.5rem;height:5.5rem;border-radius:50%;background:var(--vibe-quote-glow);opacity:.8}
.oy-rows{position:absolute;inset:42% 0 0 0;background:repeating-linear-gradient(172deg,transparent 0 28px,var(--vibe-interval-fg) 28px 30px);opacity:.4}
.oy-hill{position:absolute;left:-10%;right:-10%;top:30%;height:30%;border-radius:50% 50% 0 0;background:var(--vibe-interval-bg);border-top:2px solid var(--vibe-interval-fg);opacity:.9}
.oy-flower{position:absolute;bottom:14%;width:.9rem;height:.9rem;border-radius:50% 50% 50% 0;background:var(--vibe-action-fg);transform:rotate(-30deg)}
.oy-copy{position:relative;padding:clamp(1.6rem,5vw,3.5rem);max-width:28rem}
.oy-copy h1{margin:0;font:700 clamp(2rem,5vw,3.4rem)/1.2 var(--font-display);color:var(--vibe-quote-text);letter-spacing:.06em}
.oy-copy p{margin:1rem 0 0;color:var(--vibe-quote-text)}
.oy-copy a.go{display:inline-block;margin-top:1.3rem;padding:.55rem 1.4rem;border:1px solid var(--vibe-action-fg);background:var(--vibe-surface-bg);text-decoration:none;font-weight:500;letter-spacing:.14em;font-size:.84rem}
.oy-tate{writing-mode:vertical-rl;padding:1.4rem .6rem;font:600 1.4rem var(--font-display);letter-spacing:.5em;background:var(--vibe-surface-bg);border-left:1px solid var(--vibe-border);color:var(--vibe-action-fg)}
.oy-days{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem;padding:2.5rem clamp(1.2rem,5vw,4rem)}
.oy-day{padding:1.2rem 0;border-top:3px solid var(--vibe-action-fg)}
.oy-day time{font-size:.72rem;letter-spacing:.22em;color:var(--vibe-muted-fg)}
.oy-day h3{margin:.4rem 0;font:700 1.35rem/1.3 var(--font-display)}
.oy-day p{margin:0;font-size:.9rem;color:var(--vibe-muted-fg)}
.oy-note{margin:0 clamp(1.2rem,5vw,4rem) 2rem;padding:1.2rem 1.5rem;background:var(--vibe-card-bg);border-left:4px solid var(--vibe-interval-fg);font-family:var(--font-display);font-size:1.05rem}
.oy-foot{padding:1.4rem clamp(1.2rem,5vw,4rem) 2rem;font-size:.78rem;color:var(--vibe-muted-fg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem}
@media(max-width:760px){.oy-days{grid-template-columns:1fr}.oy-scene{grid-template-columns:1fr}.oy-tate{writing-mode:horizontal-tb;letter-spacing:.2em;border-left:0;border-top:1px solid var(--vibe-border)}}
`,
  body: () => `
<main>
  <header class="oy-head">
    <div class="oy-brand">紅花の宿<small>BENIBANA FARM INN · YAMAGATA</small></div>
    <nav aria-label="Primary"><a href="#">Stay</a><a href="#harvest">Harvest</a><a href="#days">Days</a><a href="#access">Access</a></nav>
  </header>
  <section class="oy-scene">
    <div class="oy-field">
      <div class="oy-sun"></div><div class="oy-hill"></div><div class="oy-rows"></div>
      <span class="oy-flower" style="left:22%"></span><span class="oy-flower" style="left:38%;bottom:20%"></span><span class="oy-flower" style="left:54%"></span><span class="oy-flower" style="left:72%;bottom:10%"></span>
      <div class="oy-copy">
        <h1>夏の朝、<br>紅花の畑で</h1>
        <p>City guests are welcome to spend a week with the safflower harvest. Wake before the dew lifts, pick the petals by hand, and have breakfast with the family who have farmed this slope for five generations.</p>
        <a class="go" href="#days">Plan a stay</a>
      </div>
    </div>
    <div class="oy-tate">摘む・干す・染める</div>
  </section>
  <section class="oy-days" id="days">
    <article class="oy-day"><time>MORNING · 05:30</time><h3>Petals at first light</h3><p>Thorns are softest while it's cool. Gloves lent, hats too. A pot of barley tea waits at the end of the row.</p></article>
    <article class="oy-day"><time>NOON · 12:00</time><h3>Rice from the pot</h3><p>Pickled plums, grilled river fish, and a grandmother's rule: no phones at the table, only stories.</p></article>
    <article class="oy-day"><time>EVENING · 18:30</time><h3>Dye by the stream</h3><p>Dip a cotton cloth, wring, and hang it to dry. The red is paler than you remember, and lasts longer.</p></article>
  </section>
  <p class="oy-note" id="harvest">"Some summers stay with you. You go back to them without leaving the room."</p>
  <footer class="oy-foot" id="access"><span>Benibana Farm Inn · 3 min on foot from Kitayanagawa stop</span><span>Rooms: 4 · Open June to August</span></footer>
</main>`,
  div: () => `
<div class="lf-oy" data-lookfeel-div="light-only-yesterday">
<style>
.lf-oy{font:13.5px/1.75 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-oy-h{display:flex;justify-content:space-between;align-items:baseline;padding:.8rem 1rem}
.lf-oy-h b{font:700 1.15rem var(--font-display);letter-spacing:.18em;color:var(--vibe-chart-highlight)}
.lf-oy-h span{font-size:.65rem;letter-spacing:.25em;color:var(--vibe-muted-fg)}
.lf-oy-s{position:relative;min-height:9.5rem;margin:0 1rem;overflow:hidden;background:linear-gradient(180deg,var(--vibe-quote-bg) 45%,var(--vibe-interval-bg) 45%);display:flex;align-items:center;justify-content:space-between;padding:1rem 1.2rem}
.lf-oy-s::before{content:"";position:absolute;right:20%;top:12%;width:3rem;height:3rem;border-radius:50%;background:var(--vibe-quote-glow);opacity:.8}
.lf-oy-s h3{position:relative;margin:0;font:700 1.5rem/1.25 var(--font-display);color:var(--vibe-quote-text);letter-spacing:.06em}
.lf-oy-s i{position:relative;writing-mode:vertical-rl;font:600 .95rem var(--font-display);letter-spacing:.4em;color:var(--vibe-action-fg);font-style:normal}
.lf-oy-d{display:grid;grid-template-columns:repeat(3,1fr);gap:.8rem;padding:.9rem 1rem}
.lf-oy-d div{border-top:2px solid var(--vibe-action-fg);padding-top:.4rem;font-size:.76rem;color:var(--vibe-muted-fg)}
.lf-oy-d b{display:block;font:700 .95rem var(--font-display);color:var(--vibe-window-fg)}
@media(max-width:560px){.lf-oy-d{grid-template-columns:1fr}}
</style>
  <div class="lf-oy-h"><b>紅花の宿</b><span>BENIBANA FARM INN</span></div>
  <div class="lf-oy-s"><h3>夏の朝、<br>紅花の畑で</h3><i>摘む・干す・染める</i></div>
  <div class="lf-oy-d"><div><b>Petals at first light</b>05:30</div><div><b>Rice from the pot</b>12:00</div><div><b>Dye by the stream</b>18:30</div></div>
</div>`,
};
