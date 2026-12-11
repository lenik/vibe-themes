/** Moe Girl (Dark) — Hoshimi's Sleepover Stream: a cozy streamer schedule page with chat panel and plushie shelf. */
export default {
  fonts: "M+PLUS+Rounded+1c:wght@400;500;700;800&family=Baloo+2:wght@500;700&family=Roboto+Mono:wght@400",
  fontVars: `--font-display:"Baloo 2","M PLUS Rounded 1c",system-ui,sans-serif;--font-body:"M PLUS Rounded 1c",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.hs{min-height:100vh;display:grid;grid-template-columns:minmax(0,1fr) 19rem;grid-template-rows:auto 1fr auto}
.hs-top{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.9rem clamp(1rem,3vw,2rem);background:var(--vibe-panel-bg);border-bottom:2px solid var(--vibe-border)}
.hs-top b{font:700 1.4rem var(--font-display);color:var(--vibe-chart-highlight)}
.hs-top b span{color:var(--vibe-interval-fg)}
.hs-top nav{display:flex;gap:.5rem}
.hs-top nav a{padding:.3rem .9rem;border-radius:99px;font:700 .82rem var(--font-display);text-decoration:none;color:var(--vibe-interval-fg);background:var(--vibe-interval-bg)}
.hs-top nav a:first-child{background:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.hs-stage{padding:clamp(1rem,3vw,2rem)}
.hs-screen{position:relative;aspect-ratio:16/8;border-radius:1.4rem;overflow:hidden;background:radial-gradient(circle at 75% 30%,color-mix(in srgb,var(--vibe-quote-glow) 55%,transparent) 0 2.6rem,transparent 2.7rem),linear-gradient(160deg,var(--vibe-prompt-bg),var(--vibe-interval-bg));border:3px solid var(--vibe-border)}
.hs-live{position:absolute;top:1rem;left:1rem;padding:.2rem .8rem;border-radius:99px;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font:700 .76rem var(--font-display);letter-spacing:.08em}
.hs-title{position:absolute;left:1.4rem;bottom:1.2rem;right:1.4rem}
.hs-title h1{margin:0;font:800 clamp(1.5rem,4vw,2.6rem)/1.1 var(--font-display);color:var(--vibe-chart-highlight);text-shadow:0 .06em 0 var(--vibe-surface-bg)}
.hs-title p{margin:.3rem 0 0;font-size:.9rem;color:var(--vibe-quote-text)}
.hs-star{position:absolute;color:var(--vibe-quote-glow);font-size:1.2rem;opacity:.9}
.hs-sched{display:grid;grid-template-columns:repeat(3,1fr);gap:.9rem;margin-top:1.4rem}
.hs-day{padding:1rem;border-radius:1.2rem;background:var(--vibe-card-bg);border:2px solid var(--vibe-border)}
.hs-day small{font:700 .74rem var(--font-display);letter-spacing:.14em;color:var(--vibe-weekday-header)}
.hs-day b{display:block;margin:.3rem 0;font:700 1.1rem/1.2 var(--font-display);color:var(--vibe-chart-highlight)}
.hs-day span{font-size:.8rem;color:var(--vibe-muted-fg)}
.hs-day:nth-child(2){background:var(--vibe-selected-bg);border-color:var(--vibe-interval-fg)}
.hs-shelf{display:flex;gap:.7rem;margin-top:1.4rem;padding:.9rem 1rem;border-radius:1.2rem;background:var(--vibe-quote-bg);border:2px dashed var(--vibe-border);align-items:center}
.hs-shelf p{margin:0 1rem 0 0;font:700 .9rem var(--font-display);color:var(--vibe-quote-text)}
.hs-plush{width:2.8rem;height:2.4rem;border-radius:50% 50% 45% 45%;background:var(--c);position:relative}
.hs-plush::before,.hs-plush::after{content:"";position:absolute;top:35%;width:.3rem;height:.3rem;border-radius:50%;background:var(--vibe-surface-bg)}
.hs-plush::before{left:30%}.hs-plush::after{right:30%}
.hs-chat{background:var(--vibe-prompt-bg);border-left:2px solid var(--vibe-border);padding:1rem;display:flex;flex-direction:column;gap:.55rem;font-size:.82rem}
.hs-chat h2{margin:0 0 .3rem;font:700 .8rem var(--font-display);letter-spacing:.14em;color:var(--vibe-weekday-header)}
.hs-msg b{font:500 .74rem "Roboto Mono",monospace;color:var(--c,var(--vibe-action-fg));margin-right:.4rem}
.hs-msg{color:var(--vibe-quote-text);line-height:1.4}
.hs-foot{grid-column:1/-1;padding:.9rem clamp(1rem,3vw,2rem) 1.4rem;border-top:2px solid var(--vibe-border);font-size:.76rem;color:var(--vibe-muted-fg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem}
@media(max-width:860px){.hs{grid-template-columns:1fr}.hs-sched{grid-template-columns:1fr}.hs-chat{border-left:0;border-top:2px solid var(--vibe-border)}}
`,
  body: () => `
<div class="hs">
  <header class="hs-top"><b>Hoshimi's <span>Sleepover</span></b><nav aria-label="Primary"><a href="#live">Live</a><a href="#sched">Schedule</a><a href="#plush">Plush</a></nav></header>
  <main class="hs-stage">
    <section class="hs-screen" id="live">
      <div class="hs-live">● LIVE · 23:15</div>
      <span class="hs-star" style="top:2.4rem;left:22%">✦</span><span class="hs-star" style="top:5rem;left:64%">✧</span><span class="hs-star" style="top:3rem;right:8%">✦</span>
      <div class="hs-title"><h1>Pajama puzzle night with the whole fort</h1><p>Hoshimi is building a 500-piece cloud jigsaw. Chat picks the next piece.</p></div>
    </section>
    <section class="hs-sched" id="sched">
      <div class="hs-day"><small>TUE · 21:00</small><b>Cocoa &amp; cozy games</b><span>pillow fort chat, gentle farming sim</span></div>
      <div class="hs-day"><small>TONIGHT · 23:15</small><b>Pajama puzzle night</b><span>soft lo-fi, nightlight on, 2 hours</span></div>
      <div class="hs-day"><small>SAT · 20:00</small><b>Lullaby karaoke</b><span>request any song under 3 minutes</span></div>
    </section>
    <section class="hs-shelf" id="plush"><p>Plush shelf (members)</p><span class="hs-plush" style="--c:var(--vibe-action-fg)"></span><span class="hs-plush" style="--c:var(--vibe-interval-fg)"></span><span class="hs-plush" style="--c:var(--vibe-quote-glow)"></span><span class="hs-plush" style="--c:var(--vibe-chart-highlight)"></span></section>
  </main>
  <aside class="hs-chat"><h2>CHAT</h2>
    <div class="hs-msg" style="--c:var(--vibe-interval-fg)"><b>mochi_bun</b>the cloud piece fits!!</div>
    <div class="hs-msg" style="--c:var(--vibe-action-fg)"><b>nyan_nyan</b>hoshimi-chan hydrate pls ♡</div>
    <div class="hs-msg" style="--c:var(--vibe-quote-glow)"><b>lemonpie</b>night mode is so cozy</div>
    <div class="hs-msg" style="--c:var(--vibe-chart-highlight)"><b>sora</b>5 more pieces then sleep…</div>
  </aside>
  <footer class="hs-foot"><span>Hoshimi's Sleepover · cozy streams, no jump scares</span><span>Rules · Merch · Support</span></footer>
</div>`,
  div: () => `
<div class="lf-hs" data-lookfeel-div="dark-moe-girl">
<style>
.lf-hs{font-family:var(--font-body);background:var(--vibe-surface-bg);color:var(--vibe-window-fg);padding:1rem;display:grid;grid-template-columns:1fr 6.5rem;gap:.7rem}
.lf-hs-s{position:relative;min-height:7.4rem;border-radius:1rem;border:2px solid var(--vibe-border);background:radial-gradient(circle at 75% 30%,color-mix(in srgb,var(--vibe-quote-glow) 55%,transparent) 0 1.4rem,transparent 1.5rem),linear-gradient(160deg,var(--vibe-prompt-bg),var(--vibe-interval-bg));padding:.7rem}
.lf-hs-s i{font:700 .62rem var(--font-display);font-style:normal;padding:.1rem .6rem;border-radius:99px;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.lf-hs-s b{position:absolute;left:.9rem;bottom:.7rem;right:.9rem;font:800 1.05rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-hs-c{padding:.6rem;border-radius:1rem;background:var(--vibe-prompt-bg);font-size:.66rem;line-height:1.4;color:var(--vibe-quote-text);border:2px solid var(--vibe-border)}
.lf-hs-c b{color:var(--vibe-action-fg)}
</style>
  <div class="lf-hs-s"><i>● LIVE</i><b>Pajama puzzle night with the whole fort</b></div>
  <div class="lf-hs-c"><b>mochi</b> the cloud piece fits!!<br><b>nyan</b> hydrate pls ♡<br><b>sora</b> 5 more pieces…</div>
</div>`,
};
