/** Italy (Dark) — Trattoria La Sera: printed evening menu card with aperitivo ritual. */
export default {
  fonts: "Bodoni+Moda:ital,wght@0,500;0,700;1,500&family=Lato:wght@300;400;700",
  fontVars: `--font-display:"Bodoni Moda",Didot,serif;--font-body:"Lato",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body);display:grid;place-items:center;padding:2rem 1rem}
.ls-card{width:min(46rem,100%);padding:3rem clamp(1.4rem,6vw,4rem);background:var(--vibe-card-bg);border:1px solid var(--vibe-border);outline:6px solid var(--vibe-card-bg);outline-offset:-14px;position:relative;box-shadow:0 30px 60px var(--vibe-window-shadow)}
.ls-card::before{content:"";position:absolute;inset:14px;border:1px solid var(--vibe-action-fg);pointer-events:none;opacity:.6}
.ls-top{text-align:center}
.ls-top small{font-size:.66rem;letter-spacing:.45em;text-transform:uppercase;color:var(--vibe-action-fg)}
.ls-top h1{margin:.5rem 0 0;font:italic 500 clamp(2.6rem,8vw,4.4rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.ls-top p{margin:.7rem auto 0;max-width:24rem;font-size:.85rem;line-height:1.7;color:var(--vibe-muted-fg);font-weight:300}
.ls-sec{margin-top:2.2rem}
.ls-sec h2{display:flex;align-items:center;gap:1rem;margin:0 0 1rem;font:700 .8rem var(--font-body);letter-spacing:.35em;text-transform:uppercase;color:var(--vibe-action-fg)}
.ls-sec h2::before,.ls-sec h2::after{content:"";flex:1;height:1px;background:var(--vibe-border)}
.ls-dish{display:flex;align-items:baseline;gap:.6rem;margin-bottom:1rem}
.ls-dish b{font:500 1.25rem var(--font-display);color:var(--vibe-window-fg)}
.ls-dish::after{content:"";order:2;flex:1;border-bottom:1px dotted var(--vibe-border)}
.ls-dish s{order:3;text-decoration:none;font:italic 500 1.1rem var(--font-display);color:var(--vibe-chart-highlight)}
.ls-desc{margin:-.7rem 0 1rem;font-size:.8rem;line-height:1.55;color:var(--vibe-muted-fg);font-weight:300;max-width:30rem}
.ls-note{margin-top:2.2rem;padding:1rem 1.2rem;text-align:center;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:italic 500 1.1rem/1.5 var(--font-display)}
`,
  body: () => `
<main class="ls-card">
  <header class="ls-top"><small>Trastevere · Roma · dalle 19:00</small><h1>La Sera</h1><p>Una trattoria con otto tavoli, una nonna in cucina e nessuna fretta.</p></header>
  <section class="ls-sec"><h2>Aperitivo</h2>
    <div class="ls-dish"><b>Spritz della casa</b><s>7</s></div><p class="ls-desc">Prosecco, bitter, scorza d'arancia. Con pizzette e olive.</p>
    <div class="ls-dish"><b>Supplì al telefono</b><s>4</s></div><p class="ls-desc">Riso, ragù, mozzarella che fila fino al tavolo accanto.</p>
  </section>
  <section class="ls-sec"><h2>Primi</h2>
    <div class="ls-dish"><b>Cacio e pepe</b><s>13</s></div><p class="ls-desc">Tonnarelli, pecorino, pepe tostato — mantecati al momento.</p>
    <div class="ls-dish"><b>Gnocchi alla romana</b><s>12</s></div><p class="ls-desc">Semolino gratinato, burro e salvia, il giovedì soltanto.</p>
  </section>
  <div class="ls-note">Il conto arriva quando smetti di parlare.</div>
</main>`,
  div: () => `
<div class="lf-ls" data-lookfeel-div="dark-country-italy">
<style>
.lf-ls{padding:1rem;background:var(--vibe-surface-bg);font-family:var(--font-body);color:var(--vibe-window-fg)}
.lf-ls-c{position:relative;padding:1.4rem 1.6rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);text-align:center}
.lf-ls-c::before{content:"";position:absolute;inset:6px;border:1px solid var(--vibe-action-fg);opacity:.55;pointer-events:none}
.lf-ls-c small{font-size:.58rem;letter-spacing:.35em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-ls-c b{display:block;margin:.3rem 0 .8rem;font:italic 500 2.3rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-ls-d{display:flex;gap:.5rem;align-items:baseline;font:500 1rem var(--font-display);text-align:left}
.lf-ls-d::after{content:"";order:2;flex:1;border-bottom:1px dotted var(--vibe-border)}
.lf-ls-d s{order:3;text-decoration:none;font-style:italic;color:var(--vibe-chart-highlight)}
</style>
<div class="lf-ls-c"><small>Trastevere · dalle 19:00</small><b>La Sera</b><div class="lf-ls-d">Cacio e pepe<s>13</s></div><div class="lf-ls-d">Supplì al telefono<s>4</s></div></div>
</div>`,
};
