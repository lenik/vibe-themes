/** Aroma (Dark) — candlelit incense-and-tea house with a tasting menu. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Cormorant:ital,wght@0,400;0,500;0,600;1,400&family=Manrope:wght@300;400;500",
  fontVars: `--font-display:"Cormorant","Cormorant Garamond",Georgia,serif;--font-body:"Manrope",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:300 15px/1.75 var(--font-body)}
.th{max-width:64rem;margin:0 auto;padding:0 clamp(1.2rem,4vw,3rem)}
.th-top{display:flex;justify-content:space-between;align-items:center;padding:2rem 0;gap:1rem;flex-wrap:wrap}
.th-top b{font:italic 500 2rem var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:.02em}
.th-top nav{display:flex;gap:1.8rem;font-size:.76rem;letter-spacing:.22em;text-transform:uppercase;font-weight:400}
.th-top a{color:var(--vibe-muted-fg);text-decoration:none}
.th-top a:first-child{color:var(--vibe-action-fg)}
.th-hero{position:relative;text-align:center;padding:3.5rem 0 4rem}
.th-smoke{position:absolute;left:50%;top:0;width:1px;height:6rem;background:linear-gradient(var(--vibe-action-fg),transparent);transform:translateX(-50%);opacity:.7}
.th-smoke::before,.th-smoke::after{content:"";position:absolute;left:-.4rem;top:1rem;width:.9rem;height:4rem;border-radius:50%;border-right:1px solid var(--vibe-action-fg);opacity:.5}
.th-smoke::after{left:-.1rem;top:2.2rem;height:3rem}
.th-hero h1{margin:5rem 0 1rem;font:italic 500 clamp(2.6rem,7vw,5rem)/1 var(--font-display)}
.th-hero p{max-width:30rem;margin:0 auto;color:var(--vibe-muted-fg)}
.th-hero a{display:inline-block;margin-top:2rem;padding:.7rem 1.8rem;border:1px solid var(--vibe-action-fg);color:var(--vibe-action-fg);text-decoration:none;font-size:.74rem;letter-spacing:.24em;text-transform:uppercase}
.th-menu{background:var(--vibe-card-bg);border:1px solid var(--vibe-border);padding:clamp(1.6rem,4vw,3rem)}
.th-menu h2{margin:0 0 .4rem;text-align:center;font:italic 500 2rem var(--font-display);color:var(--vibe-chart-highlight)}
.th-menu>p{text-align:center;margin:0 0 2rem;font-size:.78rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.th-item{display:grid;grid-template-columns:auto 1fr auto;gap:.8rem;align-items:baseline;padding:.9rem 0;border-bottom:1px solid var(--vibe-border)}
.th-item b{font:500 1.3rem var(--font-display)}
.th-item i{border-bottom:1px dotted var(--vibe-muted-fg);height:1px}
.th-item em{font-style:normal;color:var(--vibe-action-fg);font-weight:500}
.th-item span{grid-column:1/-1;font-size:.84rem;color:var(--vibe-muted-fg);margin-top:-.4rem}
.th-notes{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;margin:2.5rem 0}
.th-note{padding:1.2rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border-top:2px solid var(--vibe-quote-glow)}
.th-note b{display:block;font:italic 500 1.2rem var(--font-display);margin-bottom:.3rem}
.th-note span{font-size:.84rem;opacity:.9}
.th-foot{text-align:center;padding:1rem 0 2.5rem;font-size:.74rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
@media(max-width:720px){.th-notes{grid-template-columns:1fr}}
`,
  body: () => `
<main class="th">
  <header class="th-top"><b>Smoulder</b><nav aria-label="Primary"><a href="#">Evening</a><a href="#menu">Menu</a><a href="#">Reserve</a><a href="#">Cushion map</a></nav></header>
  <section class="th-hero">
    <div class="th-smoke" aria-hidden="true"></div>
    <h1>Sit low. Breathe slowly.</h1>
    <p>A candlelit house for incense and tea, open after dark. Sandalwood on the coals, oolong in the pot, and no one in a hurry.</p>
    <a href="#menu">Reserve a cushion</a>
  </section>
  <section class="th-menu" id="menu">
    <h2>Tonight's flight</h2><p>three pours · one stick · 90 minutes</p>
    <div class="th-item"><b>Aged oolong, 2009</b><i></i><em>$14</em><span>Roasted plum, warm wood, a long sweet tail. Poured in small cups.</span></div>
    <div class="th-item"><b>Mysore sandalwood</b><i></i><em>$9</em><span>Creamy and dry. Burned slowly on a bed of ash, never on a flame.</span></div>
    <div class="th-item"><b>Shou pu-erh, brick</b><i></i><em>$12</em><span>Forest floor after rain; the room feels warmer for it.</span></div>
    <div class="th-item"><b>Sweet-roasted chestnuts</b><i></i><em>$6</em><span>With a pinch of salt. For the interval.</span></div>
  </section>
  <section class="th-notes">
    <div class="th-note"><b>Silence hour</b><span>From nine, only the kettle speaks.</span></div>
    <div class="th-note"><b>Ash &amp; ember</b><span>Learn kōdō with our host, Thursdays.</span></div>
    <div class="th-note"><b>Take-home</b><span>Tins, sticks, and a small ceramic burner.</span></div>
  </section>
  <footer class="th-foot">Smoulder · open 19:00 – 01:00 · closed Mondays</footer>
</main>`,
  div: () => `
<div class="lf-th" data-lookfeel-div="dark-aroma">
<style>
.lf-th{font:300 13.5px/1.65 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1rem 1.2rem}
.lf-th-t{display:flex;justify-content:space-between;align-items:baseline}
.lf-th-t b{font:italic 500 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-th-t span{font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lf-th-m{margin-top:.8rem;padding:.9rem 1rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.lf-th-m h4{margin:0 0 .4rem;text-align:center;font:italic 500 1.2rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-th-m div{display:flex;justify-content:space-between;padding:.3rem 0;border-bottom:1px solid var(--vibe-border);font-size:.78rem}
.lf-th-m b{font:500 1rem var(--font-display)}.lf-th-m em{font-style:normal;color:var(--vibe-action-fg)}
</style>
  <div class="lf-th-t"><b>Smoulder</b><span>open 19:00 – 01:00</span></div>
  <div class="lf-th-m"><h4>Tonight's flight</h4><div><b>Aged oolong, 2009</b><em>$14</em></div><div><b>Mysore sandalwood</b><em>$9</em></div><div><b>Shou pu-erh, brick</b><em>$12</em></div></div>
</div>`,
};
