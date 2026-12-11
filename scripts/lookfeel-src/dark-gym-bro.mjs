/** Gym Bro (Dark) — 0504 Club: a pre-sunrise lifting collective site with a giant clock, PR board and horizon bar. */
export default {
  fonts: "Big+Shoulders+Display:wght@500;700;900&family=Barlow:wght@400;500;600&family=Roboto+Mono:wght@400;500",
  fontVars: `--font-display:"Big Shoulders Display",Impact,sans-serif;--font-body:"Barlow",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.zc-wrap{min-height:100vh;position:relative;overflow:hidden}
.zc-top{position:relative;z-index:2;display:flex;justify-content:space-between;align-items:center;padding:1.1rem clamp(1rem,4vw,3rem);font:500 .78rem "Roboto Mono",monospace;letter-spacing:.14em;text-transform:uppercase}
.zc-top b{font:900 1.5rem var(--font-display);letter-spacing:.08em}
.zc-top nav{display:flex;gap:1.4rem;color:var(--vibe-weekday-header)}.zc-top nav a{color:inherit;text-decoration:none}
.zc-hero{position:relative;padding:3rem clamp(1rem,4vw,3rem) 0;min-height:30rem}
.zc-time{font:900 clamp(7rem,28vw,19rem)/.8 var(--font-display);letter-spacing:-.03em;color:transparent;-webkit-text-stroke:2px var(--vibe-chart-highlight)}
.zc-time span{color:var(--vibe-action-fg);-webkit-text-stroke:0;animation:zc-b 1.4s steps(2) infinite}
@keyframes zc-b{50%{opacity:.15}}
.zc-tag{position:relative;z-index:2;max-width:32rem;margin-top:1.4rem}
.zc-tag h1{margin:0;font:900 clamp(1.8rem,4vw,3rem)/1 var(--font-display);text-transform:uppercase;letter-spacing:.02em}
.zc-tag p{margin:.7rem 0 0;line-height:1.6;color:var(--vibe-quote-text)}
.zc-horizon{position:absolute;left:0;right:0;bottom:0;height:9rem;background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--vibe-action-fg) 55%,transparent) 85%,var(--vibe-quote-glow));opacity:.8}
.zc-horizon::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--vibe-chart-highlight);box-shadow:0 0 1.4rem var(--vibe-action-fg)}
.zc-board{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--vibe-border);border-top:1px solid var(--vibe-border);border-bottom:1px solid var(--vibe-border)}
.zc-pr{padding:1.4rem 1.2rem;background:var(--vibe-card-bg)}
.zc-pr small{font:500 .7rem "Roboto Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.zc-pr b{display:block;margin:.3rem 0;font:900 3rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.zc-pr b i{font:700 1rem var(--font-body);color:var(--vibe-muted-fg);font-style:normal;margin-left:.2rem}
.zc-pr span{font-size:.84rem;color:var(--vibe-interval-fg)}
.zc-crew{display:grid;grid-template-columns:1fr 1.2fr;gap:2rem;padding:2.6rem clamp(1rem,4vw,3rem)}
.zc-crew h2{margin:0 0 .8rem;font:800 1.6rem var(--font-display);text-transform:uppercase;letter-spacing:.04em;color:var(--vibe-action-fg)}
.zc-crew p{margin:0;line-height:1.65;color:var(--vibe-quote-text)}
.zc-rules{margin:0;padding:0;list-style:none;counter-reset:r}
.zc-rules li{counter-increment:r;display:grid;grid-template-columns:2.6rem 1fr;align-items:baseline;padding:.7rem 0;border-bottom:1px solid var(--vibe-border);font-weight:500}
.zc-rules li::before{content:counter(r,decimal-leading-zero);font:700 1.3rem var(--font-display);color:var(--vibe-action-fg)}
.zc-foot{padding:1.2rem clamp(1rem,4vw,3rem) 2rem;border-top:1px solid var(--vibe-border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;font:400 .72rem "Roboto Mono",monospace;color:var(--vibe-muted-fg)}
@media(max-width:780px){.zc-board{grid-template-columns:1fr 1fr}.zc-crew{grid-template-columns:1fr}.zc-top nav{display:none}}
`,
  body: () => `
<div class="zc-wrap">
  <header class="zc-top"><b>0504 CLUB</b><nav aria-label="Primary"><a href="#crew">The crew</a><a href="#prs">PR board</a><a href="#rules">Rules</a><a href="#join">Join</a></nav></header>
  <section class="zc-hero">
    <div class="zc-time" aria-label="5:04">05<span>:</span>04</div>
    <div class="zc-tag"><h1>Lift before the sky decides</h1><p>Doors open while the street is still blue. Chalk, iron, one kettle, nobody talking until the second set. By seven you've already won the day.</p></div>
    <div class="zc-horizon"></div>
  </section>
  <section class="zc-board" id="prs">
    <div class="zc-pr"><small>Deadlift</small><b>245<i>kg</i></b><span>Imani O. · Tue</span></div>
    <div class="zc-pr"><small>Back squat</small><b>190<i>kg</i></b><span>Tomás V. · Wed</span></div>
    <div class="zc-pr"><small>Bench</small><b>140<i>kg</i></b><span>Dae-ho K. · Thu</span></div>
    <div class="zc-pr"><small>Strict press</small><b>85<i>kg</i></b><span>Ana L. · Today</span></div>
  </section>
  <section class="zc-crew" id="crew">
    <div><h2>Who shows up</h2><p>Nurses off night shift, bakers on their way in, students who hate mornings and come anyway. The only thing we ask is a spotter's attention and a rack put back clean.</p></div>
    <ol class="zc-rules" id="rules"><li>Re-rack. Always.</li><li>Phones in the bucket by the door.</li><li>Call the set, not the weight.</li><li>Coffee is on us after the last lift.</li></ol>
  </section>
  <footer class="zc-foot" id="join"><span>0504 Club · basement gym · members only · first session free</span><span>Hours · Waiver · Coaches</span></footer>
</div>`,
  div: () => `
<div class="lf-zc" data-lookfeel-div="dark-gym-bro">
<style>
.lf-zc{position:relative;overflow:hidden;font-family:var(--font-body);background:var(--vibe-surface-bg);color:var(--vibe-window-fg);padding:1rem 1rem 0}
.lf-zc-t{font:900 3.6rem/.85 var(--font-display);color:transparent;-webkit-text-stroke:1.5px var(--vibe-chart-highlight)}
.lf-zc-t span{color:var(--vibe-action-fg);-webkit-text-stroke:0}
.lf-zc p{margin:.4rem 0 .9rem;font:900 1.1rem/1 var(--font-display);text-transform:uppercase;letter-spacing:.03em}
.lf-zc-g{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--vibe-border);margin:0 -1rem}
.lf-zc-g div{padding:.7rem;background:var(--vibe-card-bg);font:500 .6rem "Roboto Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.lf-zc-g b{display:block;font:900 1.6rem var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:0}
.lf-zc-h{height:3px;margin:0 -1rem;background:var(--vibe-chart-highlight);box-shadow:0 0 1rem var(--vibe-action-fg)}
</style>
  <div class="lf-zc-t">05<span>:</span>04</div>
  <p>Lift before the sky decides</p>
  <div class="lf-zc-g"><div>Deadlift<b>245kg</b></div><div>Squat<b>190kg</b></div><div>Bench<b>140kg</b></div></div>
  <div class="lf-zc-h"></div>
</div>`,
};
