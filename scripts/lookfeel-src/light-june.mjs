/** June (Light) — Midsommar village site: maypole green, flower-crown workshop, smörgåsbord board, 24h sun. */
export default {
  fonts: "Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Nunito:wght@400;600;700",
  fontVars: `--font-display:"Fraunces",Georgia,serif;--font-body:"Nunito",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.ms-top{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.9rem clamp(1rem,4vw,3rem);background:var(--vibe-card-bg);border-bottom:1px solid var(--vibe-border)}
.ms-top b{font:italic 600 1.35rem var(--font-display);color:var(--vibe-chart-highlight)}
.ms-top nav{display:flex;gap:1.2rem;font-size:.84rem;font-weight:600}.ms-top a{color:var(--vibe-muted-fg);text-decoration:none}
.ms-green{display:grid;grid-template-columns:1fr minmax(14rem,22rem) 1fr;align-items:end;gap:1rem;padding:2.4rem clamp(1rem,4vw,3rem) 0;background:linear-gradient(180deg,var(--vibe-interval-bg) 0,var(--vibe-prompt-bg) 55%,var(--vibe-surface-bg) 55%)}
.ms-side{padding-bottom:2.4rem}
.ms-side h1{margin:0;font:italic 400 clamp(2.2rem,5vw,3.8rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.ms-side p{margin:.8rem 0 0;max-width:20rem;line-height:1.7;font-size:.95rem;color:var(--vibe-muted-fg)}
.ms-pole{position:relative;height:25rem;margin:0 auto;width:100%}
.ms-pole::before{content:"";position:absolute;left:50%;bottom:0;width:.8rem;height:21rem;margin-left:-.4rem;background:var(--vibe-chart-highlight)}
.ms-pole .arm{position:absolute;left:50%;transform:translateX(-50%);height:.55rem;background:var(--vibe-chart-highlight)}
.ms-pole .a1{top:3.6rem;width:92%}.ms-pole .a2{top:9rem;width:60%}
.ms-pole .sw{position:absolute;top:3.9rem;width:3.2rem;height:3.2rem;border-radius:50%;border:.5rem dotted var(--vibe-action-fg);background:var(--vibe-quote-glow)}
.ms-pole .sw.l{left:2%}.ms-pole .sw.r{right:2%}
.ms-pole .sw2{position:absolute;top:9.3rem;width:2.4rem;height:2.4rem;border-radius:50%;border:.4rem dotted var(--vibe-interval-bg);background:var(--vibe-surface-bg)}
.ms-pole .sw2.l{left:18%}.ms-pole .sw2.r{right:18%}
.ms-pole .crown{position:absolute;top:.4rem;left:50%;width:2.6rem;height:2.6rem;margin-left:-1.3rem;border-radius:50%;background:radial-gradient(circle,var(--vibe-quote-glow) 0 40%,var(--vibe-action-fg) 41%)}
.ms-list{padding-bottom:2.4rem;display:flex;flex-direction:column;gap:.6rem}
.ms-list div{display:flex;gap:.8rem;align-items:baseline;padding:.6rem .8rem;background:var(--vibe-card-bg);border-left:4px solid var(--vibe-action-fg);font-size:.86rem}
.ms-list time{font:600 .9rem var(--font-display);min-width:2.8rem;color:var(--vibe-action-fg)}
.ms-craft{padding:2.4rem clamp(1rem,4vw,3rem);display:grid;grid-template-columns:1fr 1.4fr;gap:2.4rem}
.ms-craft h2,.ms-board h2{margin:0 0 .8rem;font:italic 400 1.7rem var(--font-display);color:var(--vibe-chart-highlight)}
.ms-craft p{margin:0;line-height:1.75;color:var(--vibe-muted-fg)}
.ms-craft ol{margin:0;padding:0;list-style:none;counter-reset:s;display:grid;grid-template-columns:1fr 1fr;gap:.7rem}
.ms-craft li{counter-increment:s;padding:.9rem 1rem .9rem 3rem;position:relative;background:var(--vibe-card-bg);border-radius:1.2rem;font-size:.86rem;line-height:1.5}
.ms-craft li::before{content:counter(s);position:absolute;left:.8rem;top:.8rem;width:1.6rem;height:1.6rem;border-radius:50%;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font:600 .8rem/1.6rem var(--font-display);text-align:center}
.ms-board{padding:0 clamp(1rem,4vw,3rem) 3rem}
.ms-tags{display:flex;flex-wrap:wrap;gap:.6rem}
.ms-tags span{padding:.55rem 1rem;border-radius:2rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);font-size:.86rem}
.ms-tags span:nth-child(3n+1){background:var(--vibe-prompt-bg)}.ms-tags span:nth-child(5n){background:var(--vibe-interval-bg);color:var(--vibe-quote-text)}
.ms-foot{padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.76rem;color:var(--vibe-muted-fg)}
@media(max-width:900px){.ms-green{grid-template-columns:1fr}.ms-pole{height:20rem;max-width:18rem}.ms-craft{grid-template-columns:1fr}.ms-craft ol{grid-template-columns:1fr}}
`,
  body: () => `
<main>
  <header class="ms-top"><b>Midsommar i Dalarna</b><nav aria-label="Primary"><a href="#green">Byn</a><a href="#craft">Blomsterkrans</a><a href="#board">Smörgåsbord</a></nav></header>
  <section class="ms-green" id="green">
    <div class="ms-side"><h1>The sun<br>doesn't leave</h1><p>Friday before the solstice: the village raises its pole, the dancers form a ring, and no one checks the time. Light until 23:50, light again at 02:50.</p></div>
    <div class="ms-pole" aria-hidden="true"><span class="crown"></span><span class="arm a1"></span><span class="sw l"></span><span class="sw r"></span><span class="arm a2"></span><span class="sw2 l"></span><span class="sw2 r"></span></div>
    <div class="ms-list">
      <div><time>10:00</time>Pick flowers on the meadow</div>
      <div><time>13:00</time>Raise the pole · everyone helps</div>
      <div><time>14:00</time>Små grodorna — the frog dance</div>
      <div><time>15:30</time>Lunch on long tables</div>
    </div>
  </section>
  <section class="ms-craft" id="craft">
    <div><h2>Bind your own krans</h2><p>Seven kinds of flower under your pillow tonight, and you'll dream of whoever you'll marry. At least that is what grandmother said.</p></div>
    <ol>
      <li>Gather wire, string, and seven wildflowers — cow parsley, buttercup, clover.</li>
      <li>Wrap the stems in loops around a ring of birch twigs.</li>
      <li>Layer small blooms over the stems, heads facing forward.</li>
      <li>Tie off, lift, and put it on someone else first.</li>
    </ol>
  </section>
  <section class="ms-board" id="board">
    <h2>Smörgåsbord</h2>
    <div class="ms-tags"><span>Sill — three ways</span><span>New potatoes with dill</span><span>Gräddfil &amp; chives</span><span>Gravad lax</span><span>Västerbotten pie</span><span>Jordgubbar with cream</span><span>Snaps &amp; song</span></div>
  </section>
  <footer class="ms-foot">Mosquitoes are part of the programme · bring a sweater for 2 a.m. · all ages dance</footer>
</main>`,
  div: () => `
<div class="lf-ms" data-lookfeel-div="light-june">
<style>
.lf-ms{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-ms-g{display:grid;grid-template-columns:1.1fr 1fr;gap:1rem;padding:1.2rem 1rem;background:linear-gradient(180deg,var(--vibe-interval-bg),var(--vibe-prompt-bg))}
.lf-ms-g h4{margin:0;font:italic 400 1.7rem/1.02 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-ms-g p{margin:.5rem 0 0;font-size:.78rem;line-height:1.55;color:var(--vibe-muted-fg)}
.lf-ms-g ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:.35rem;justify-content:center}
.lf-ms-g li{padding:.4rem .6rem;background:var(--vibe-card-bg);border-left:3px solid var(--vibe-action-fg);font-size:.76rem}
.lf-ms-g li b{font:600 .82rem var(--font-display);color:var(--vibe-action-fg);margin-right:.4rem}
.lf-ms-t{display:flex;flex-wrap:wrap;gap:.4rem;padding:.8rem 1rem 1rem}
.lf-ms-t span{padding:.3rem .7rem;border-radius:2rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);font-size:.72rem}
@media(max-width:560px){.lf-ms-g{grid-template-columns:1fr}}
</style>
  <div class="lf-ms-g"><div><h4>The sun doesn't leave</h4><p>Midsommar i Dalarna — pole, ring dance, light until 23:50.</p></div><ul><li><b>13:00</b>Raise the pole</li><li><b>14:00</b>Små grodorna</li><li><b>15:30</b>Long-table lunch</li></ul></div>
  <div class="lf-ms-t"><span>Sill</span><span>New potatoes</span><span>Gravad lax</span><span>Jordgubbar</span></div>
</div>`,
};
