/** Germany (Light) — Werkstatt Lindner: Bauhaus-minded bookbinding & letterpress shop. */
export default {
  fonts: "Archivo:wght@400;600;800&family=Source+Serif+4:ital,wght@0,400;1,400",
  fontVars: `--font-display:"Archivo","Helvetica Neue",Arial,sans-serif;--font-body:"Source Serif 4",Georgia,serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.wl{display:grid;grid-template-columns:repeat(12,1fr);grid-auto-rows:minmax(5.5rem,auto);gap:0;max-width:72rem;margin:0 auto;padding:1.2rem;border-left:1px solid var(--vibe-border);border-right:1px solid var(--vibe-border);min-height:100vh}
.wl>*{padding:1.4rem;border:1px solid var(--vibe-border);margin:-.5px}
.wl-name{grid-column:1/8;grid-row:1/3;display:flex;flex-direction:column;justify-content:space-between;background:var(--vibe-card-bg)}
.wl-name h1{margin:0;font:800 clamp(3rem,9vw,6.4rem)/.82 var(--font-display);letter-spacing:-.04em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.wl-name span{font:600 .72rem var(--font-display);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg)}
.wl-block{grid-column:8/13;grid-row:1/3;background:var(--vibe-action-fg);color:var(--vibe-window-bg);display:flex;align-items:flex-end}
.wl-block p{margin:0;font:800 clamp(1.4rem,3vw,2.2rem)/1 var(--font-display);letter-spacing:-.02em;text-transform:uppercase}
.wl-a{grid-column:1/5}.wl-b{grid-column:5/9}.wl-c{grid-column:9/13}
.wl-a b,.wl-b b,.wl-c b{display:block;font:800 .72rem var(--font-display);letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-action-fg);margin-bottom:.8rem}
.wl-a p,.wl-b p,.wl-c p{margin:0;line-height:1.65;color:var(--vibe-muted-fg)}
.wl-a h3,.wl-b h3,.wl-c h3{margin:0 0 .5rem;font:600 1.5rem/1.1 var(--font-display);color:var(--vibe-window-fg)}
.wl-price{grid-column:1/7;display:flex;justify-content:space-between;align-items:baseline;background:var(--vibe-quote-bg);color:var(--vibe-quote-text)}
.wl-price em{font:italic 400 1.4rem var(--font-body)}.wl-price strong{font:800 2.2rem var(--font-display)}
.wl-end{grid-column:7/13;display:flex;gap:1.6rem;align-items:center;font:600 .78rem var(--font-display);letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.wl-end a{color:var(--vibe-chart-highlight);text-decoration:none;border-bottom:2px solid var(--vibe-action-fg)}
@media(max-width:720px){.wl{display:flex;flex-direction:column}}
`,
  body: () => `
<main class="wl">
  <section class="wl-name"><span>Buchbinderei · Seit 1923 · Leipzig</span><h1>Werk&shy;statt<br>Lindner</h1></section>
  <section class="wl-block"><p>Gefaltet.<br>Genäht.<br>Gepresst.</p></section>
  <article class="wl-a"><b>01 · Faden</b><h3>Fadenheftung</h3><p>Jeder Bogen wird von Hand mit Leinenzwirn geheftet, bis das Buch flach liegt wie ein gutes Argument.</p></article>
  <article class="wl-b"><b>02 · Satz</b><h3>Bleisatz, donnerstags</h3><p>Die Heidelberger Tiegeldruckpresse läuft nur donnerstags — dann riecht die ganze Straße nach Farbe und Kaffee.</p></article>
  <article class="wl-c"><b>03 · Papier</b><h3>Marmorpapier</h3><p>Schwimmende Farben auf Kleisterbad, einmal gezogen, nie wiederholt. Jeder Vorsatz ein Unikat.</p></article>
  <div class="wl-price"><em>Kleines Notizbuch, A6, Leinen</em><strong>38 €</strong></div>
  <div class="wl-end"><a href="#">Werkstattführung</a><a href="#">Kursprogramm</a><a href="#">Anfahrt</a></div>
</main>`,
  div: () => `
<div class="lf-wl" data-lookfeel-div="country-german">
<style>
.lf-wl{display:grid;grid-template-columns:2fr 1fr;border:1px solid var(--vibe-border);background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-wl>*{padding:1.1rem;border:1px solid var(--vibe-border);margin:-.5px}
.lf-wl-n{background:var(--vibe-card-bg)}
.lf-wl-n h4{margin:0;font:800 2.2rem/.85 var(--font-display);letter-spacing:-.03em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.lf-wl-n small{display:block;margin-top:.6rem;font:600 .6rem var(--font-display);letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-wl-b{background:var(--vibe-action-fg);color:var(--vibe-window-bg);font:800 1.1rem/1.05 var(--font-display);text-transform:uppercase;display:flex;align-items:flex-end}
.lf-wl-p{grid-column:1/3;display:flex;justify-content:space-between;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font-size:.85rem}
.lf-wl-p strong{font:800 1.1rem var(--font-display)}
</style>
<div class="lf-wl-n"><h4>Werkstatt Lindner</h4><small>Buchbinderei · Leipzig</small></div>
<div class="lf-wl-b">Gefaltet. Genäht. Gepresst.</div>
<div class="lf-wl-p"><em>Notizbuch A6, Leinen</em><strong>38 €</strong></div>
</div>`,
};
