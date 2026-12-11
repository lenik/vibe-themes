/** Moe Girl (Light) — Kirakira Parfait Café: a round-sticker café menu with mascot, order slip and stamp card. */
export default {
  fonts: "Fredoka:wght@400;500;600;700&family=Zen+Maru+Gothic:wght@400;500;700",
  fontVars: `--font-display:"Fredoka",system-ui,sans-serif;--font-body:"Zen Maru Gothic",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:radial-gradient(circle,var(--vibe-quote-bg) 0 .18rem,transparent .2rem) 0 0/1.6rem 1.6rem,var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.kp{max-width:66rem;margin:0 auto;padding:1rem clamp(.8rem,3vw,2rem) 2.4rem}
.kp-bar{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;padding:.7rem 1.2rem;border-radius:99px;background:var(--vibe-prompt-bg);border:3px solid var(--vibe-action-fg)}
.kp-bar b{font:700 1.4rem var(--font-display);color:var(--vibe-action-fg)}
.kp-bar b span{color:var(--vibe-interval-fg)}
.kp-bar nav{display:flex;gap:.5rem;flex-wrap:wrap}
.kp-bar nav a{padding:.35rem .9rem;border-radius:99px;font:600 .86rem var(--font-display);text-decoration:none;color:var(--vibe-chart-highlight);background:var(--vibe-quote-bg)}
.kp-bar nav a:nth-child(2n){background:var(--vibe-interval-bg);color:var(--vibe-interval-fg)}
.kp-hero{display:grid;grid-template-columns:1.1fr .9fr;gap:1.4rem;margin-top:1.4rem;align-items:center}
.kp-sign{padding:2rem;border-radius:2rem;background:var(--vibe-quote-bg);border:3px solid var(--vibe-chart-highlight);box-shadow:.5rem .5rem 0 var(--vibe-action-fg);position:relative}
.kp-sign small{display:inline-block;padding:.2rem .8rem;border-radius:99px;background:var(--vibe-today-bg);font:600 .78rem var(--font-display);color:var(--vibe-quote-text)}
.kp-sign h1{margin:.7rem 0 .5rem;font:700 clamp(2rem,5vw,3.4rem)/1.05 var(--font-display);color:var(--vibe-chart-highlight)}
.kp-sign p{margin:0;font-size:1rem;line-height:1.7;color:var(--vibe-quote-text)}
.kp-mascot{position:relative;aspect-ratio:1;max-width:19rem;margin:0 auto;width:100%}
.kp-face{position:absolute;inset:8%;border-radius:50%;background:var(--vibe-prompt-bg);border:4px solid var(--vibe-chart-highlight)}
.kp-face::before,.kp-face::after{content:"";position:absolute;top:42%;width:12%;height:16%;border-radius:50%;background:var(--vibe-chart-highlight)}
.kp-face::before{left:26%}.kp-face::after{right:26%}
.kp-face i{position:absolute;left:50%;top:62%;width:14%;height:8%;transform:translateX(-50%);border-bottom:3px solid var(--vibe-action-fg);border-radius:0 0 99px 99px}
.kp-face s{position:absolute;top:56%;width:14%;height:10%;border-radius:50%;background:var(--vibe-action-fg);opacity:.35;text-decoration:none}
.kp-face s:first-of-type{left:10%}.kp-face s:last-of-type{right:10%}
.kp-ear{position:absolute;top:0;width:28%;height:28%;border-radius:50%;background:var(--vibe-interval-bg);border:4px solid var(--vibe-chart-highlight)}
.kp-ear:nth-child(1){left:10%}.kp-ear:nth-child(2){right:10%}
.kp-menu{margin-top:1.8rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}
.kp-dish{padding:1.1rem;border-radius:1.6rem;background:var(--vibe-card-bg);border:3px solid var(--c);text-align:center}
.kp-dish i{display:block;width:4.2rem;height:4.2rem;margin:0 auto .6rem;border-radius:50%;background:var(--c);box-shadow:inset -.5rem -.5rem 0 color-mix(in srgb,var(--vibe-prompt-bg) 40%,transparent)}
.kp-dish b{display:block;font:600 1.15rem var(--font-display);color:var(--vibe-chart-highlight)}
.kp-dish span{font-size:.84rem;color:var(--vibe-muted-fg)}
.kp-dish em{display:inline-block;margin-top:.5rem;padding:.1rem .7rem;border-radius:99px;background:var(--c);color:var(--vibe-prompt-bg);font:600 .9rem var(--font-display);font-style:normal}
.kp-stamp{margin-top:1.4rem;padding:1.2rem 1.6rem;border-radius:1.6rem;background:var(--vibe-interval-bg);border:3px dashed var(--vibe-interval-fg);display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}
.kp-stamp div{display:flex;gap:.5rem}
.kp-stamp div span{width:2.2rem;height:2.2rem;border-radius:50%;border:3px solid var(--vibe-interval-fg);display:grid;place-items:center;font-size:.9rem;color:var(--vibe-interval-fg)}
.kp-stamp div span.on{background:var(--vibe-action-fg);border-color:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.kp-stamp p{margin:0;font:600 1rem var(--font-display);color:var(--vibe-interval-fg)}
.kp-foot{margin-top:1.4rem;text-align:center;font-size:.8rem;color:var(--vibe-muted-fg)}
@media(max-width:760px){.kp-hero{grid-template-columns:1fr}.kp-menu{grid-template-columns:1fr}}
`,
  body: () => `
<main class="kp">
  <header class="kp-bar"><b>Kirakira <span>Parfait</span> Café</b><nav aria-label="Primary"><a href="#menu">Menu</a><a href="#stamp">Stamp card</a><a href="#shifts">Shifts</a><a href="#visit">Visit</a></nav></header>
  <section class="kp-hero">
    <div class="kp-sign"><small>★ Today's special ★</small><h1>Welcome home, tiny dreamer!</h1><p>Sit anywhere you like. Our strawberry-cloud parfait comes with a heart on top, a wish on the side, and a very small spoon.</p></div>
    <div class="kp-mascot" aria-hidden="true"><span class="kp-ear"></span><span class="kp-ear"></span><div class="kp-face"><s></s><s></s><i></i></div></div>
  </section>
  <section class="kp-menu" id="menu">
    <article class="kp-dish" style="--c:var(--vibe-action-fg)"><i></i><b>Strawberry Cloud Parfait</b><span>cotton-candy swirl, berry jam, heart wafer</span><br><em>¥880</em></article>
    <article class="kp-dish" style="--c:var(--vibe-interval-fg)"><i></i><b>Mint Soda Float</b><span>sky-blue fizz, vanilla scoop, star sprinkles</span><br><em>¥690</em></article>
    <article class="kp-dish" style="--c:var(--vibe-quote-glow)"><i></i><b>Lemon Bun Pillow</b><span>fluffy milk bread, lemon custard, little face</span><br><em>¥540</em></article>
  </section>
  <section class="kp-stamp" id="stamp"><p>Stamp card — 3 more cheers for a free wish-ribbon!</p><div><span class="on">♡</span><span class="on">♡</span><span class="on">♡</span><span>♡</span><span>♡</span><span>♡</span></div></section>
  <footer class="kp-foot" id="visit">Kirakira Parfait Café · 2F Heart Building, Candy Street · open 11–19 · bring a friend, or make one</footer>
</main>`,
  div: () => `
<div class="lf-kp" data-lookfeel-div="light-moe-girl">
<style>
.lf-kp{font-family:var(--font-body);padding:1rem;background:radial-gradient(circle,var(--vibe-quote-bg) 0 .15rem,transparent .17rem) 0 0/1.4rem 1.4rem,var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-kp-b{display:flex;justify-content:space-between;align-items:center;padding:.5rem 1rem;border-radius:99px;background:var(--vibe-prompt-bg);border:2px solid var(--vibe-action-fg);font:700 1.05rem var(--font-display);color:var(--vibe-action-fg)}
.lf-kp-b span{font:600 .72rem var(--font-display);padding:.2rem .7rem;border-radius:99px;background:var(--vibe-quote-bg);color:var(--vibe-chart-highlight)}
.lf-kp-s{margin-top:.8rem;padding:1rem 1.1rem;border-radius:1.3rem;background:var(--vibe-quote-bg);border:2px solid var(--vibe-chart-highlight);box-shadow:.3rem .3rem 0 var(--vibe-action-fg)}
.lf-kp-s b{display:block;font:700 1.35rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-kp-s p{margin:.3rem 0 0;font-size:.8rem;color:var(--vibe-quote-text)}
.lf-kp-r{display:flex;gap:.5rem;margin-top:.8rem}
.lf-kp-r span{flex:1;text-align:center;padding:.5rem .3rem;border-radius:1rem;border:2px solid var(--vibe-interval-fg);background:var(--vibe-interval-bg);font:600 .74rem var(--font-display);color:var(--vibe-interval-fg)}
</style>
  <div class="lf-kp-b">Kirakira Parfait Café<span>Menu</span></div>
  <div class="lf-kp-s"><b>Welcome home, tiny dreamer!</b><p>Strawberry-cloud parfait · a heart on top, a wish on the side.</p></div>
  <div class="lf-kp-r"><span>Mint Soda Float</span><span>Lemon Bun Pillow</span><span>Stamp card ♡♡♡</span></div>
</div>`,
};
