/** France (Light) — Atelier Lavandin: Provençal perfumery & Saturday market, vertical bands of fields. */
export default {
  fonts: "Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Montserrat:wght@300;400;500",
  fontVars: `--font-display:"Cormorant Garamond",Georgia,serif;--font-body:"Montserrat",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-weight:300}
.al-nav{display:flex;justify-content:center;gap:2.2rem;padding:1rem;font-size:.7rem;letter-spacing:.28em;text-transform:uppercase;border-bottom:1px solid var(--vibe-border)}
.al-nav a{color:var(--vibe-muted-fg);text-decoration:none}.al-nav a:first-child{color:var(--vibe-action-fg)}
.al-hero{position:relative;text-align:center;padding:5rem 1rem 3rem;overflow:hidden}
.al-rows{position:absolute;inset:auto 0 0;height:10rem;background:repeating-linear-gradient(100deg,var(--vibe-action-fg) 0 .35rem,transparent .35rem 1.4rem);opacity:.35;-webkit-mask:linear-gradient(to top,#000,transparent);mask:linear-gradient(to top,#000,transparent);transform:perspective(24rem) rotateX(55deg);transform-origin:bottom}
.al-hero small{position:relative;font-size:.68rem;letter-spacing:.45em;text-transform:uppercase;color:var(--vibe-action-fg)}
.al-hero h1{position:relative;margin:.8rem 0;font:italic 400 clamp(3rem,10vw,7rem)/.95 var(--font-display);color:var(--vibe-chart-highlight)}
.al-hero p{position:relative;max-width:30rem;margin:0 auto;line-height:1.9;color:var(--vibe-muted-fg)}
.al-bottles{display:flex;justify-content:center;align-items:flex-end;gap:clamp(1rem,4vw,3rem);margin-top:3rem;position:relative}
.al-bottle{text-align:center;width:6.5rem}
.al-bottle i{display:block;margin:0 auto;width:3.2rem;height:5.4rem;border-radius:.5rem .5rem 1rem 1rem;background:linear-gradient(90deg,var(--vibe-card-bg),var(--vibe-panel-bg));border:1px solid var(--vibe-border);position:relative}
.al-bottle i::before{content:"";position:absolute;left:50%;bottom:100%;width:1.2rem;height:1.5rem;margin-left:-.6rem;background:var(--vibe-chart-highlight);border-radius:.2rem}
.al-bottle i::after{content:"";position:absolute;left:12%;right:12%;top:35%;height:40%;background:var(--vibe-action-fg);opacity:.75;border-radius:.2rem}
.al-bottle:nth-child(2) i{height:6.4rem}.al-bottle:nth-child(2) i::after{background:var(--vibe-interval-fg)}
.al-bottle:nth-child(3) i::after{background:var(--vibe-weekday-header)}
.al-bottle b{display:block;margin-top:.8rem;font:italic 600 1.1rem var(--font-display)}
.al-bottle span{font-size:.65rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.al-market{max-width:52rem;margin:3.5rem auto;padding:0 1.2rem;display:grid;grid-template-columns:1fr 1fr;gap:3rem}
.al-market h2{margin:0 0 .8rem;font:italic 400 2rem var(--font-display);color:var(--vibe-chart-highlight)}
.al-market p{margin:0;line-height:1.9;font-size:.9rem;color:var(--vibe-muted-fg)}
.al-sign{padding:1.6rem;text-align:center;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:italic 400 1.5rem var(--font-display)}
@media(max-width:700px){.al-market{grid-template-columns:1fr;gap:2rem}}
`,
  body: () => `
<nav class="al-nav"><a href="#">Parfumerie</a><a href="#">Marché</a><a href="#">Distillerie</a><a href="#">Atelier</a></nav>
<header class="al-hero">
  <div class="al-rows"></div>
  <small>Sault · Vaucluse · depuis 1924</small>
  <h1>Atelier Lavandin</h1>
  <p>Chaque été, la colline devient violette et l'alambic chante. Nous distillons le lavandin au petit matin, quand la rosée n'a pas encore quitté les tiges.</p>
  <div class="al-bottles"><div class="al-bottle"><i></i><b>Matin</b><span>lavande fine</span></div><div class="al-bottle"><i></i><b>Midi</b><span>immortelle</span></div><div class="al-bottle"><i></i><b>Soir</b><span>thym &amp; cèdre</span></div></div>
</header>
<section class="al-market">
  <div><h2>Le marché du samedi</h2><p>Sous les platanes, on goûte l'huile d'olive sur un croûton, on discute le prix du miel de lavande, et l'on repart avec trop de melons.</p></div>
  <div><h2>L'alambic, mode d'emploi</h2><p>Trois heures de vapeur, une goutte de fleur à la fois. On le visite sur rendez-vous, de préférence avec un chapeau et l'envie de rester à déjeuner.</p></div>
</section>
<div class="al-sign">Le parfum d'un endroit est sa mémoire la plus fidèle.</div>`,
  div: () => `
<div class="lf-al2" data-lookfeel-div="country-france">
<style>
.lf-al2{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-weight:300;text-align:center;padding:1.4rem 1rem 1.2rem;position:relative;overflow:hidden}
.lf-al2 small{font-size:.6rem;letter-spacing:.35em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-al2 b{display:block;margin:.3rem 0 .6rem;font:italic 400 2.5rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-al2 p{margin:0 auto;max-width:22rem;font-size:.78rem;line-height:1.8;color:var(--vibe-muted-fg)}
.lf-al2 i{position:absolute;left:0;right:0;bottom:0;height:2rem;background:repeating-linear-gradient(100deg,var(--vibe-action-fg) 0 .25rem,transparent .25rem 1rem);opacity:.3}
</style>
<small>Sault · Vaucluse</small><b>Atelier Lavandin</b><p>On distille au petit matin, quand la rosée est encore sur les tiges.</p><i></i>
</div>`,
};
