/** October (Light) — Oktoberfest daytime Wiesn guide: lozenge banner, Festzelt table, Maß price board, Trachten parade. */
export default {
  fonts: "Bevan:ital@0;1&family=Barlow:wght@400;500;600;700",
  fontVars: `--font-display:"Bevan",Georgia,serif;--font-body:"Barlow",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.ok-lozenge{height:2.6rem;background:conic-gradient(from 45deg at 50% 50%,var(--vibe-action-fg) 0 25%,var(--vibe-card-bg) 0 50%,var(--vibe-action-fg) 0 75%,var(--vibe-card-bg) 0) 0 0/2.6rem 2.6rem}
.ok-head{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.9rem clamp(1rem,4vw,3rem);background:var(--vibe-card-bg);border-bottom:3px solid var(--vibe-action-fg)}
.ok-head b{font:400 1.5rem var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:.03em}
.ok-head nav{display:flex;gap:1.2rem;font-weight:700;text-transform:uppercase;letter-spacing:.12em;font-size:.78rem}.ok-head a{color:var(--vibe-muted-fg);text-decoration:none}
.ok-hero{display:grid;grid-template-columns:1.2fr 1fr;min-height:min(58vh,26rem)}
.ok-ttl{padding:clamp(1.6rem,5vw,3.6rem);display:flex;flex-direction:column;justify-content:center;background:var(--vibe-prompt-bg)}
.ok-ttl small{font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg);font-size:.76rem}
.ok-ttl h1{margin:.4rem 0;font:400 clamp(2.6rem,7vw,5.2rem)/.98 var(--font-display);color:var(--vibe-chart-highlight)}
.ok-ttl p{margin:0 0 1rem;max-width:28rem;line-height:1.6;font-size:1.05rem;color:var(--vibe-muted-fg)}
.ok-ttl a{align-self:flex-start;padding:.6rem 1.4rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font-weight:700;text-transform:uppercase;letter-spacing:.14em;text-decoration:none;font-size:.82rem}
.ok-mass{position:relative;display:flex;align-items:center;justify-content:center;background:conic-gradient(from 45deg at 50% 50%,var(--vibe-surface-bg) 0 25%,var(--vibe-card-bg) 0 50%,var(--vibe-surface-bg) 0 75%,var(--vibe-card-bg) 0) 0 0/4rem 4rem}
.ok-mug{position:relative;width:8.6rem;height:11rem;border-radius:.6rem .6rem 1.4rem 1.4rem;background:linear-gradient(180deg,var(--vibe-window-bg) 0 20%,var(--vibe-quote-glow) 20% 100%);border:4px solid var(--vibe-window-fg);box-shadow:.5rem .5rem 0 var(--vibe-action-fg)}
.ok-mug::before{content:"";position:absolute;right:-3.2rem;top:1.8rem;width:2.8rem;height:6.2rem;border:4px solid var(--vibe-window-fg);border-left:0;border-radius:0 3rem 3rem 0}
.ok-mug::after{content:"";position:absolute;left:-.4rem;right:-.4rem;top:-1.5rem;height:2.2rem;border-radius:3rem 3rem 1rem 1rem;background:var(--vibe-card-bg);border:3px solid var(--vibe-window-fg)}
.ok-tents{padding:2.2rem clamp(1rem,4vw,3rem)}
.ok-tents h2,.ok-price h2{margin:0 0 1rem;font:400 1.6rem var(--font-display);color:var(--vibe-chart-highlight)}
.ok-t{width:100%;border-collapse:collapse}
.ok-t th{text-align:left;padding:.5rem .8rem;font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.ok-t td{padding:.75rem .8rem;border-bottom:1px solid var(--vibe-border);background:var(--vibe-card-bg);font-size:.95rem}
.ok-t td:first-child{font:400 1.05rem var(--font-display)}
.ok-t td:last-child{text-align:right;font-weight:700;color:var(--vibe-action-fg)}
.ok-price{padding:0 clamp(1rem,4vw,3rem) 3rem;display:grid;grid-template-columns:1fr 1fr;gap:2rem}
.ok-board{padding:1.2rem 1.4rem;background:var(--vibe-surface-bg);border:3px solid var(--vibe-window-fg);box-shadow:.4rem .4rem 0 var(--vibe-chart-highlight)}
.ok-board div{display:flex;justify-content:space-between;padding:.45rem 0;border-bottom:2px dotted var(--vibe-border);font-weight:600}
.ok-board div b{font:400 1.1rem var(--font-display);color:var(--vibe-chart-highlight)}
.ok-parade{padding:1.2rem 1.4rem;background:var(--vibe-card-bg);border-left:8px solid var(--vibe-action-fg)}
.ok-parade h2{font-size:1.3rem}.ok-parade p{margin:0;line-height:1.7;color:var(--vibe-muted-fg)}
.ok-foot{padding:.9rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.78rem;color:var(--vibe-muted-fg);font-weight:500}
@media(max-width:820px){.ok-hero,.ok-price{grid-template-columns:1fr}.ok-mass{min-height:15rem}.ok-t th:nth-child(3),.ok-t td:nth-child(3){display:none}}
`,
  body: () => `
<main>
  <div class="ok-lozenge" aria-hidden="true"></div>
  <header class="ok-head"><b>Wiesn-Guide</b><nav aria-label="Primary"><a href="#zelte">Zelte</a><a href="#preise">Preise</a><a href="#umzug">Trachtenumzug</a></nav></header>
  <section class="ok-hero">
    <div class="ok-ttl"><small>Theresienwiese · München</small><h1>O'zapft is!</h1><p>Der Bürgermeister schlägt um zwölf an, die Böllerschüsse folgen. Wer vorher am Zelt steht, sitzt drinnen. Wer später kommt, steht beim Brezn-Stand — auch schön.</p><a href="#zelte">Zelt finden</a></div>
    <div class="ok-mass"><div class="ok-mug"></div></div>
  </section>
  <section class="ok-tents" id="zelte">
    <h2>Die großen Zelte</h2>
    <table class="ok-t">
      <thead><tr><th>Zelt</th><th>Brauerei</th><th>Plätze</th><th>Reserv.</th></tr></thead>
      <tbody>
        <tr><td>Hofbräu-Festzelt</td><td>Hofbräu München</td><td>9.800</td><td>Ab 10 Uhr</td></tr>
        <tr><td>Augustiner-Festhalle</td><td>Augustiner · Holzfass</td><td>6.000</td><td>Ab 9 Uhr</td></tr>
        <tr><td>Schottenhamel</td><td>Spaten</td><td>10.000</td><td>Anstich</td></tr>
        <tr><td>Paulaner Festzelt</td><td>Paulaner</td><td>8.500</td><td>Ab 11 Uhr</td></tr>
      </tbody>
    </table>
  </section>
  <section class="ok-price" id="preise">
    <div><h2>Preistafel</h2>
      <div class="ok-board"><div><span>Wiesn-Maß (1 l)</span><b>14,90 €</b></div><div><span>Alkoholfrei (1 l)</span><b>11,20 €</b></div><div><span>Brezn</span><b>6,50 €</b></div><div><span>Hendl, halb</span><b>19,90 €</b></div><div><span>Obatzda mit Radi</span><b>12,50 €</b></div></div>
    </div>
    <div class="ok-parade" id="umzug"><h2>Trachten- und Schützenzug</h2><p>Erster Sonntag, 10 Uhr, Maximilianstraße bis zur Wiese. 9.000 Teilnehmende in Dirndl, Lederhosen und Festwagen der Brauereien — das längste Defilee der Stadt.</p></div>
  </section>
  <footer class="ok-foot">Tagsüber ohne Reservierung am Biergarten · Kinder bis 18 Uhr willkommen · Prost!</footer>
</main>`,
  div: () => `
<div class="lf-ok" data-lookfeel-div="light-october">
<style>
.lf-ok{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-ok-l{height:1.6rem;background:conic-gradient(from 45deg at 50% 50%,var(--vibe-action-fg) 0 25%,var(--vibe-card-bg) 0 50%,var(--vibe-action-fg) 0 75%,var(--vibe-card-bg) 0) 0 0/1.6rem 1.6rem}
.lf-ok-h{display:grid;grid-template-columns:1.2fr 1fr}
.lf-ok-h div:first-child{padding:1.1rem;background:var(--vibe-prompt-bg)}
.lf-ok-h small{font-weight:700;letter-spacing:.24em;text-transform:uppercase;font-size:.6rem;color:var(--vibe-action-fg)}
.lf-ok-h b{display:block;margin-top:.2rem;font:400 2rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-ok-h div:last-child{background:conic-gradient(from 45deg at 50% 50%,var(--vibe-surface-bg) 0 25%,var(--vibe-card-bg) 0 50%,var(--vibe-surface-bg) 0 75%,var(--vibe-card-bg) 0) 0 0/2.4rem 2.4rem}
.lf-ok-p{margin:.9rem 1rem 1rem;padding:.7rem .9rem;background:var(--vibe-surface-bg);border:2px solid var(--vibe-window-fg);box-shadow:.3rem .3rem 0 var(--vibe-chart-highlight);font-size:.8rem;font-weight:600}
.lf-ok-p div{display:flex;justify-content:space-between;padding:.2rem 0;border-bottom:1px dotted var(--vibe-border)}.lf-ok-p b{font:400 .95rem var(--font-display);color:var(--vibe-chart-highlight)}
</style>
  <div class="lf-ok-l"></div>
  <div class="lf-ok-h"><div><small>Theresienwiese</small><b>O'zapft is!</b></div><div></div></div>
  <div class="lf-ok-p"><div><span>Wiesn-Maß</span><b>14,90 €</b></div><div><span>Brezn</span><b>6,50 €</b></div><div><span>Hendl, halb</span><b>19,90 €</b></div></div>
</div>`,
};
