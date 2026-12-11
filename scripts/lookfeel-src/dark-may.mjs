/** May (Dark) — Valborg eve: spring-greeting choir on the river bridge, printed songbook, bonfire hill. */
export default {
  fonts: "Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Work+Sans:wght@300;400;500",
  fontVars: `--font-display:"Libre Baskerville",Georgia,serif;--font-body:"Work Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.vb-nav{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.9rem clamp(1rem,4vw,3rem);border-bottom:1px solid var(--vibe-border);font-size:.74rem;letter-spacing:.2em;text-transform:uppercase}
.vb-nav b{font:italic 400 1.15rem var(--font-display);letter-spacing:.02em;text-transform:none;color:var(--vibe-chart-highlight)}
.vb-nav span{color:var(--vibe-muted-fg)}
.vb-hero{display:grid;grid-template-columns:1fr 1fr;min-height:min(68vh,32rem)}
.vb-bridge{position:relative;overflow:hidden;background:linear-gradient(180deg,var(--vibe-prompt-bg) 0,var(--vibe-interval-bg) 42%,var(--vibe-surface-bg) 43%,var(--vibe-window-bg))}
.vb-bridge::before{content:"";position:absolute;left:-5%;right:-5%;top:42%;height:1.1rem;background:var(--vibe-border);border-radius:1rem}
.vb-bridge::after{content:"";position:absolute;left:0;right:0;top:calc(42% + 1.1rem);height:3.6rem;background:repeating-radial-gradient(circle at 50% -60%,transparent 0 3.4rem,var(--vibe-border) 3.45rem 3.7rem)}
.vb-choir{position:absolute;left:0;right:0;top:calc(42% - 2.6rem);display:flex;justify-content:center;gap:.5rem}
.vb-choir i{width:1.35rem;height:1.35rem;border-radius:50%;background:var(--vibe-chart-highlight);position:relative;box-shadow:0 1.4rem 0 -.1rem var(--vibe-muted-fg)}
.vb-choir i::before{content:"";position:absolute;left:-.1rem;right:-.1rem;top:-.35rem;height:.5rem;border-radius:50% 50% 0 0;background:var(--vibe-window-fg)}
.vb-fire{position:absolute;right:12%;bottom:8%;width:3.4rem;height:5.6rem;background:radial-gradient(ellipse at 50% 90%,var(--vibe-quote-glow) 0 22%,var(--vibe-action-fg) 52%,transparent 74%);border-radius:50% 50% 50% 50%/70% 70% 30% 30%;filter:drop-shadow(0 0 1.4rem var(--vibe-quote-glow))}
.vb-title{position:absolute;left:0;bottom:0;padding:clamp(1.2rem,4vw,2.6rem)}
.vb-title small{font-size:.7rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg)}
.vb-title h1{margin:.4rem 0 0;font:italic 400 clamp(2.2rem,5vw,3.8rem)/1 var(--font-display)}
.vb-book{padding:clamp(1.6rem,4vw,3rem);display:flex;align-items:center;background:var(--vibe-surface-bg)}
.vb-page{width:100%;padding:1.6rem 1.8rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);box-shadow:.5rem .5rem 0 var(--vibe-prompt-bg);columns:2;column-gap:1.8rem}
.vb-page h2{column-span:all;margin:0 0 .8rem;padding-bottom:.6rem;border-bottom:1px solid var(--vibe-border);font:italic 400 1.2rem var(--font-display);color:var(--vibe-chart-highlight)}
.vb-page h2 small{display:block;margin-top:.2rem;font:500 .62rem var(--font-body);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg);font-style:normal}
.vb-page p{margin:0 0 .8rem;font:400 .84rem/1.7 var(--font-display);break-inside:avoid}
.vb-page p b{display:block;font:500 .6rem var(--font-body);letter-spacing:.2em;color:var(--vibe-action-fg)}
.vb-run{padding:2rem clamp(1rem,4vw,3rem) 3rem}
.vb-run h2{margin:0 0 1.2rem;font:italic 400 1.4rem var(--font-display);color:var(--vibe-chart-highlight)}
.vb-line{display:grid;grid-template-columns:repeat(5,1fr);border-top:2px solid var(--vibe-action-fg)}
.vb-line div{position:relative;padding:1.1rem .8rem 0 0}
.vb-line div::before{content:"";position:absolute;top:-.55rem;left:0;width:.9rem;height:.9rem;border-radius:50%;background:var(--vibe-window-bg);border:2px solid var(--vibe-action-fg)}
.vb-line time{font:500 .78rem var(--font-body);color:var(--vibe-action-fg)}
.vb-line b{display:block;margin:.2rem 0;font:italic 400 1rem var(--font-display)}
.vb-line span{font-size:.78rem;line-height:1.55;color:var(--vibe-muted-fg)}
.vb-foot{padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.74rem;color:var(--vibe-muted-fg)}
@media(max-width:820px){.vb-hero{grid-template-columns:1fr}.vb-bridge{min-height:18rem}.vb-page{columns:1}.vb-line{grid-template-columns:1fr;border-top:0;border-left:2px solid var(--vibe-action-fg)}.vb-line div{padding:0 0 1rem 1.2rem}.vb-line div::before{top:0;left:-.55rem}}
`,
  body: () => `
<main>
  <header class="vb-nav"><b>Valborg vid ån</b><span>30 april · Uppsala</span></header>
  <section class="vb-hero">
    <div class="vb-bridge">
      <div class="vb-choir">${"<i></i>".repeat(7)}</div>
      <div class="vb-fire"></div>
      <div class="vb-title"><small>Valborgsmässoafton</small><h1>Welcome,<br>light half of the year</h1></div>
    </div>
    <div class="vb-book">
      <div class="vb-page">
        <h2>Vårsång <small>sångbok · sida 14</small></h2>
        <p><b>1</b>Vintern rasat ut bland våra fjällar,<br>snön har tinat från varje ås.<br>Hör hur älven sjunger vår.</p>
        <p><b>2</b>Tänd en eld på kullens topp,<br>låt oss sjunga rakt ut i natt<br>att ljuset snart får stanna kvar.</p>
        <p><b>3</b>Studentmössan vit mot himlen,<br>kören står på bron i rad.<br>Vårens första kväll är vår.</p>
      </div>
    </div>
  </section>
  <section class="vb-run">
    <h2>Evening run-sheet</h2>
    <div class="vb-line">
      <div><time>15:00</time><b>Champagne-galoppen</b><span>Students rush the botanical garden lawn.</span></div>
      <div><time>18:30</time><b>Vårtal</b><span>Rector's spring speech from the castle steps.</span></div>
      <div><time>20:00</time><b>Kören på bron</b><span>Seven songs, one chilly river, 3,000 voices.</span></div>
      <div><time>21:30</time><b>Brasan</b><span>The hill fire is lit; marshmallows welcome.</span></div>
      <div><time>00:00</time><b>Första maj</b><span>Quiet walk home in the blue half-dark.</span></div>
    </div>
  </section>
  <footer class="vb-foot">No glass on the bridge · bring a warm layer, the river keeps winter · songbooks at the kiosk</footer>
</main>`,
  div: () => `
<div class="lf-vb" data-lookfeel-div="dark-may">
<style>
.lf-vb{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-vb-t{display:flex;justify-content:space-between;padding:.7rem 1rem;border-bottom:1px solid var(--vibe-border);font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lf-vb-t b{font:italic 400 1rem var(--font-display);text-transform:none;letter-spacing:.02em;color:var(--vibe-chart-highlight)}
.lf-vb-m{display:grid;grid-template-columns:1fr 1fr;gap:0}
.lf-vb-b{position:relative;min-height:9rem;background:linear-gradient(180deg,var(--vibe-prompt-bg) 0,var(--vibe-interval-bg) 50%,var(--vibe-window-bg) 51%)}
.lf-vb-b::before{content:"";position:absolute;left:0;right:0;top:50%;height:.7rem;background:var(--vibe-border)}
.lf-vb-b::after{content:"";position:absolute;right:14%;bottom:12%;width:2.2rem;height:3.6rem;background:radial-gradient(ellipse at 50% 90%,var(--vibe-quote-glow) 0 22%,var(--vibe-action-fg) 52%,transparent 74%);border-radius:50% 50% 50% 50%/70% 70% 30% 30%}
.lf-vb-b b{position:absolute;left:.8rem;bottom:.6rem;font:italic 400 1.2rem/1.05 var(--font-display)}
.lf-vb-p{padding:.9rem 1rem;background:var(--vibe-card-bg);border-left:1px solid var(--vibe-border);font:400 .76rem/1.65 var(--font-display)}
.lf-vb-p small{display:block;margin-bottom:.4rem;font:500 .56rem var(--font-body);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg)}
@media(max-width:560px){.lf-vb-m{grid-template-columns:1fr}}
</style>
  <div class="lf-vb-t"><b>Valborg vid ån</b><span>30 april · Uppsala</span></div>
  <div class="lf-vb-m"><div class="lf-vb-b"><b>Welcome,<br>light half of the year</b></div><div class="lf-vb-p"><small>Vårsång · 14</small>Tänd en eld på kullens topp,<br>låt oss sjunga rakt ut i natt<br>att ljuset snart får stanna kvar.</div></div>
</div>`,
};
