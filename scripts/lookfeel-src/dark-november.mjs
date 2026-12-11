/** November (Dark) — Remembrance Day vigil: eleventh hour, poppy field, candle roll of names, order of service. */
export default {
  fonts: "EB+Garamond:ital,wght@0,400;0,500;1,400&family=IBM+Plex+Sans:wght@300;400;500",
  fontVars: `--font-display:"EB Garamond",Georgia,serif;--font-body:"IBM Plex Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.rm-bar{display:flex;justify-content:space-between;padding:1rem clamp(1rem,4vw,3rem);font-size:.72rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-muted-fg);border-bottom:1px solid var(--vibe-border)}
.rm-bar b{font:italic 500 1.2rem var(--font-display);letter-spacing:.02em;text-transform:none;color:var(--vibe-chart-highlight)}
.rm-field{position:relative;overflow:hidden;min-height:min(78vh,34rem);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:2rem 1rem;background:linear-gradient(180deg,var(--vibe-window-bg) 0,var(--vibe-prompt-bg) 140%)}
.rm-field::before{content:"";position:absolute;left:0;right:0;bottom:0;height:46%;background:radial-gradient(circle at 6% 30%,var(--vibe-action-fg) 0 .55rem,transparent .6rem),radial-gradient(circle at 18% 70%,var(--vibe-action-fg) 0 .45rem,transparent .5rem),radial-gradient(circle at 29% 22%,var(--vibe-action-fg) 0 .6rem,transparent .65rem),radial-gradient(circle at 41% 62%,var(--vibe-action-fg) 0 .5rem,transparent .55rem),radial-gradient(circle at 55% 28%,var(--vibe-action-fg) 0 .55rem,transparent .6rem),radial-gradient(circle at 66% 76%,var(--vibe-action-fg) 0 .45rem,transparent .5rem),radial-gradient(circle at 78% 36%,var(--vibe-action-fg) 0 .6rem,transparent .65rem),radial-gradient(circle at 90% 68%,var(--vibe-action-fg) 0 .5rem,transparent .55rem),linear-gradient(0deg,color-mix(in srgb,var(--vibe-action-fg) 14%,transparent),transparent);opacity:.8}
.rm-field time{position:relative;font:400 clamp(4rem,14vw,9rem)/1 var(--font-display);letter-spacing:.04em;color:var(--vibe-chart-highlight)}
.rm-field p{position:relative;margin:.8rem 0 0;font:italic 400 clamp(1.1rem,3vw,1.6rem)/1.5 var(--font-display);max-width:28rem}
.rm-field small{position:relative;margin-top:1.6rem;font-size:.74rem;letter-spacing:.34em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.rm-names{display:grid;grid-template-columns:1fr 1.3fr;border-top:1px solid var(--vibe-border)}
.rm-names>div{padding:2.2rem clamp(1rem,4vw,3rem)}
.rm-names h2{margin:0 0 .9rem;font:italic 400 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
.rm-names>div:first-child{background:var(--vibe-card-bg);border-right:1px solid var(--vibe-border)}
.rm-candles{display:flex;gap:.9rem;align-items:flex-end;margin-bottom:1.2rem;height:5rem}
.rm-candles i{position:relative;width:.9rem;border-radius:.1rem;background:var(--vibe-muted-fg);font-style:normal}
.rm-candles i::before{content:"";position:absolute;left:50%;top:-1rem;width:.55rem;height:.9rem;margin-left:-.28rem;background:radial-gradient(ellipse at 50% 80%,var(--vibe-quote-glow) 0 30%,var(--vibe-action-fg) 70%,transparent 72%);border-radius:50% 50% 50% 50%/65% 65% 35% 35%;filter:drop-shadow(0 0 .35rem var(--vibe-quote-glow))}
.rm-names p{margin:0;line-height:1.75;font-size:.9rem;color:var(--vibe-muted-fg)}
.rm-roll{margin:0;padding:0;list-style:none;columns:2;column-gap:2rem;font:400 1.08rem/1.9 var(--font-display)}
.rm-roll li{break-inside:avoid}.rm-roll span{color:var(--vibe-muted-fg);font-size:.8rem;font-family:var(--font-body);margin-left:.4rem}
.rm-service{padding:2rem clamp(1rem,4vw,3rem) 3rem;border-top:1px solid var(--vibe-border)}
.rm-service h2{margin:0 0 1rem;font:italic 400 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
.rm-order{display:flex;flex-wrap:wrap;gap:0}
.rm-order div{flex:1 1 9rem;padding:.9rem 1rem;border-left:1px solid var(--vibe-action-fg)}
.rm-order time{font-size:.74rem;letter-spacing:.14em;color:var(--vibe-action-fg)}
.rm-order b{display:block;margin:.2rem 0;font:italic 500 1.1rem var(--font-display)}
.rm-order span{font-size:.8rem;color:var(--vibe-muted-fg)}
.rm-foot{padding:1rem;text-align:center;border-top:1px solid var(--vibe-border);font:italic 400 1rem var(--font-display);color:var(--vibe-muted-fg)}
@media(max-width:780px){.rm-names{grid-template-columns:1fr}.rm-names>div:first-child{border-right:0;border-bottom:1px solid var(--vibe-border)}.rm-roll{columns:1}}
`,
  body: () => `
<main>
  <header class="rm-bar"><b>Remembrance</b><span>11 November · Cenotaph, Wellington Street</span></header>
  <section class="rm-field">
    <time>11:00</time>
    <p>At the eleventh hour of the eleventh day of the eleventh month, we will remember them.</p>
    <small>Two minutes' silence</small>
  </section>
  <section class="rm-names">
    <div>
      <h2>Light a candle</h2>
      <div class="rm-candles" aria-hidden="true">${[40, 62, 50, 78, 56, 70, 44, 66].map((h) => `<i style="height:${h}%"></i>`).join("")}</div>
      <p>Lanterns line the steps from dusk. Each candle is lit by a descendant of someone listed on the parish roll — or by anyone who asks. Wind-shielded glass is provided.</p>
    </div>
    <div>
      <h2>Roll of names · St Brigid's parish</h2>
      <ol class="rm-roll">
        <li>Pte. Arthur Bellamy<span>1917</span></li><li>Sgt. Elsie Morrow<span>1944</span></li><li>Cpl. Henri Lachance<span>1918</span></li><li>Gnr. Samuel Okafor<span>1943</span></li><li>Lt. Margaret Quill<span>1945</span></li><li>Pte. Tomas Brandt<span>1916</span></li><li>Sapper W. Fenwick<span>1944</span></li><li>Pilot Off. R. Takeda<span>1943</span></li>
      </ol>
    </div>
  </section>
  <section class="rm-service">
    <h2>Order of service</h2>
    <div class="rm-order">
      <div><time>10:40</time><b>Parade</b><span>Veterans, cadets, standards</span></div>
      <div><time>10:58</time><b>The Last Post</b><span>Solo bugle</span></div>
      <div><time>11:00</time><b>Silence</b><span>Two minutes</span></div>
      <div><time>11:02</time><b>Reveille · Lament</b><span>Pipes at the cenotaph</span></div>
      <div><time>11:10</time><b>Wreaths</b><span>Poppies at the foot of the stone</span></div>
    </div>
  </section>
  <footer class="rm-foot">Lest we forget.</footer>
</main>`,
  div: () => `
<div class="lf-rm" data-lookfeel-div="dark-november">
<style>
.lf-rm{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-rm-f{position:relative;overflow:hidden;text-align:center;padding:1.8rem 1rem 1.4rem;background:linear-gradient(180deg,var(--vibe-window-bg),var(--vibe-prompt-bg) 150%)}
.lf-rm-f::after{content:"";position:absolute;left:0;right:0;bottom:0;height:40%;background:radial-gradient(circle at 10% 40%,var(--vibe-action-fg) 0 .4rem,transparent .45rem),radial-gradient(circle at 30% 70%,var(--vibe-action-fg) 0 .35rem,transparent .4rem),radial-gradient(circle at 52% 30%,var(--vibe-action-fg) 0 .45rem,transparent .5rem),radial-gradient(circle at 72% 66%,var(--vibe-action-fg) 0 .35rem,transparent .4rem),radial-gradient(circle at 90% 34%,var(--vibe-action-fg) 0 .45rem,transparent .5rem);opacity:.8}
.lf-rm-f time{position:relative;display:block;font:400 3.6rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-rm-f p{position:relative;margin:.4rem auto 0;max-width:20rem;font:italic 400 1rem/1.45 var(--font-display)}
.lf-rm-o{display:flex;flex-wrap:wrap;border-top:1px solid var(--vibe-border)}
.lf-rm-o div{flex:1 1 6rem;padding:.6rem .8rem;border-left:1px solid var(--vibe-action-fg);font-size:.7rem;color:var(--vibe-muted-fg)}
.lf-rm-o time{display:block;color:var(--vibe-action-fg);letter-spacing:.12em}.lf-rm-o b{display:block;font:italic 500 .95rem var(--font-display);color:var(--vibe-window-fg)}
</style>
  <div class="lf-rm-f"><time>11:00</time><p>At the eleventh hour, we will remember them.</p></div>
  <div class="lf-rm-o"><div><time>10:58</time><b>The Last Post</b></div><div><time>11:00</time><b>Silence</b></div><div><time>11:10</time><b>Wreaths</b></div></div>
</div>`,
};
