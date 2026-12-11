/** France (Dark) — Café de Minuit: Left Bank poetry salon, a programme in two columns. */
export default {
  fonts: "Playfair+Display:ital,wght@0,400;0,700;1,400&family=Jost:wght@300;400;500&family=Homemade+Apple",
  fontVars: `--font-display:"Playfair Display",Georgia,serif;--font-body:"Jost",system-ui,sans-serif;--font-hand:"Homemade Apple",cursive;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.cm-awning{height:3.2rem;background:repeating-linear-gradient(90deg,var(--vibe-action-fg) 0 2.4rem,var(--vibe-panel-bg) 2.4rem 4.8rem);border-bottom:1px solid var(--vibe-border);-webkit-mask:radial-gradient(1.2rem at 1.2rem 100%,#0000 98%,#000) 0 0/2.4rem 100% repeat-x;mask:radial-gradient(1.2rem at 1.2rem 100%,#0000 98%,#000) 0 0/2.4rem 100% repeat-x}
.cm-main{max-width:58rem;margin:0 auto;padding:3rem 1.2rem 4rem;display:grid;grid-template-columns:1fr 1.5fr;gap:3rem}
.cm-title{position:sticky;top:2rem;align-self:start}
.cm-title small{font-size:.68rem;letter-spacing:.4em;text-transform:uppercase;color:var(--vibe-action-fg)}
.cm-title h1{margin:.8rem 0 1rem;font:italic 400 clamp(2.6rem,6vw,4.2rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.cm-title p{margin:0;line-height:1.8;font-weight:300;color:var(--vibe-muted-fg)}
.cm-title em{display:block;margin-top:2rem;font:400 1.5rem var(--font-hand);color:var(--vibe-action-fg);transform:rotate(-3deg)}
.cm-prog article{padding:1.5rem 0;border-bottom:1px solid var(--vibe-border);display:grid;grid-template-columns:4.6rem 1fr;gap:1.2rem}
.cm-prog time{font:italic 700 1.5rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.cm-prog time small{display:block;margin-top:.4rem;font:400 .62rem var(--font-body);letter-spacing:.2em;font-style:normal;color:var(--vibe-muted-fg)}
.cm-prog b{display:block;font:700 1.35rem var(--font-display)}
.cm-prog span{display:block;margin:.25rem 0 .5rem;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-action-fg)}
.cm-prog p{margin:0;line-height:1.75;font-size:.92rem;font-weight:300;color:var(--vibe-muted-fg)}
.cm-verse{margin-top:2rem;padding:1.6rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:italic 400 1.3rem/1.7 var(--font-display);border-left:3px solid var(--vibe-quote-glow)}
@media(max-width:760px){.cm-main{grid-template-columns:1fr}.cm-title{position:static}}
`,
  body: () => `
<div class="cm-awning"></div>
<div class="cm-main">
  <header class="cm-title"><small>Rue de Seine · Paris VI</small><h1>Café de Minuit</h1><p>Un petit comptoir de zinc, douze chaises, et des poèmes lus à voix basse après le dernier métro.</p><em>à minuit pile</em></header>
  <main class="cm-prog">
    <article><time>22h<small>jeudi</small></time><div><b>Lectures à voix nue</b><span>Scène ouverte</span><p>Trois minutes par poète, un verre de vin rouge par silence. On applaudit en claquant des doigts.</p></div></article>
    <article><time>23h30<small>vendredi</small></time><div><b>Chansons de Prévert</b><span>Accordéon &amp; contrebasse</span><p>Les feuilles mortes, plus lentes que d'habitude, pour ceux qui ne veulent pas rentrer.</p></div></article>
    <article><time>00h<small>samedi</small></time><div><b>Le dernier mot</b><span>Atelier d'écriture</span><p>Un mot tiré au sort, un quart d'heure, une page. Le café est offert à l'auteur le plus bref.</p></div></article>
    <div class="cm-verse">« Il faut toujours garder un peu de nuit dans la poche. »</div>
  </main>
</div>`,
  div: () => `
<div class="lf-cm" data-lookfeel-div="dark-country-france">
<style>
.lf-cm{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-cm-a{height:1.6rem;background:repeating-linear-gradient(90deg,var(--vibe-action-fg) 0 1.2rem,var(--vibe-panel-bg) 1.2rem 2.4rem);border-bottom:1px solid var(--vibe-border)}
.lf-cm-c{padding:1.1rem 1.3rem}
.lf-cm-c b{font:italic 400 2rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-cm-c p{margin:.5rem 0 0;font-size:.8rem;font-weight:300;color:var(--vibe-muted-fg)}
.lf-cm-c span{display:block;margin-top:.7rem;padding-top:.5rem;border-top:1px solid var(--vibe-border);font:italic 700 .95rem var(--font-display);color:var(--vibe-action-fg)}
</style>
<div class="lf-cm-a"></div>
<div class="lf-cm-c"><b>Café de Minuit</b><p>Poèmes lus à voix basse après le dernier métro.</p><span>22h · Lectures à voix nue</span></div>
</div>`,
};
