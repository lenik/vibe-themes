/** Lolita (Light) — Maison de Rosette: a rococo tea-party boutique with a scalloped frame, ribbon banner and tiered cake cards. */
export default {
  fonts: "Playfair+Display:ital,wght@0,500;0,700;1,500&family=Great+Vibes&family=Quattrocento:wght@400;700",
  fontVars: `--font-display:"Playfair Display",Georgia,serif;--font-body:"Quattrocento",Georgia,serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:radial-gradient(circle at 20% 20%,var(--vibe-quote-bg) 0 .25rem,transparent .3rem) 0 0/2.4rem 2.4rem,var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.mr{max-width:64rem;margin:0 auto;padding:1.4rem clamp(.8rem,3vw,2rem) 2.6rem}
.mr-scallop{height:1.1rem;background:radial-gradient(circle at 50% 0,var(--vibe-action-fg) 0 .55rem,transparent .6rem) 0 0/1.4rem 1.1rem;opacity:.85}
.mr-top{text-align:center;padding:1.2rem 0 .6rem}
.mr-top h1{margin:0;font:400 clamp(2.6rem,8vw,4.8rem)/1 "Great Vibes",cursive;color:var(--vibe-action-fg)}
.mr-top p{margin:.2rem 0 0;font:italic 500 1rem var(--font-display);letter-spacing:.08em;color:var(--vibe-interval-fg)}
.mr-nav{display:flex;justify-content:center;gap:.6rem;flex-wrap:wrap;margin:.8rem 0 0}
.mr-nav a{padding:.35rem 1.1rem;border:1px solid var(--vibe-action-fg);border-radius:99px;font:700 .8rem var(--font-body);letter-spacing:.12em;text-transform:uppercase;text-decoration:none;color:var(--vibe-action-fg);background:var(--vibe-prompt-bg)}
.mr-nav a:first-child{background:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.mr-ribbon{position:relative;margin:1.8rem auto 0;max-width:36rem;padding:.7rem 3rem;text-align:center;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font:italic 500 1.2rem var(--font-display);clip-path:polygon(0 0,100% 0,96% 50%,100% 100%,0 100%,4% 50%)}
.mr-hero{margin-top:-.2rem;padding:2.6rem clamp(1.2rem,5vw,3.4rem) 2rem;background:var(--vibe-card-bg);border:2px solid var(--vibe-action-fg);border-radius:0 0 2rem 2rem;box-shadow:inset 0 0 0 .4rem var(--vibe-card-bg),inset 0 0 0 calc(.4rem + 1px) var(--vibe-border);display:grid;grid-template-columns:1fr 1fr;gap:2rem;align-items:center}
.mr-hero h2{margin:0 0 .6rem;font:italic 500 clamp(1.8rem,4vw,2.6rem)/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.mr-hero p{margin:0;font-size:1.1rem;line-height:1.7;color:var(--vibe-quote-text)}
.mr-tier{display:flex;flex-direction:column;align-items:center}
.mr-tier i{display:block;height:3.2rem;border-radius:.6rem;border:2px solid var(--vibe-action-fg);position:relative;background:var(--c)}
.mr-tier i::after{content:"";position:absolute;left:8%;right:8%;top:-.55rem;height:.9rem;border-radius:50%;background:var(--vibe-prompt-bg);border:2px solid var(--vibe-action-fg)}
.mr-tier i:nth-child(1){width:8rem;--c:var(--vibe-quote-bg)}
.mr-tier i:nth-child(2){width:12rem;--c:var(--vibe-interval-bg)}
.mr-tier i:nth-child(3){width:16rem;--c:var(--vibe-selected-bg)}
.mr-tier b{margin-bottom:.4rem;font-size:1.8rem;color:var(--vibe-action-fg)}
.mr-menu{margin-top:2rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1.1rem}
.mr-item{padding:1.2rem;border:2px solid var(--vibe-border);border-radius:1.4rem 1.4rem .4rem .4rem;background:var(--vibe-card-bg);text-align:center;position:relative}
.mr-item::before{content:"❀";display:block;margin-bottom:.4rem;font-size:1.3rem;color:var(--vibe-action-fg)}
.mr-item b{display:block;font:italic 700 1.2rem var(--font-display);color:var(--vibe-chart-highlight)}
.mr-item span{display:block;margin-top:.3rem;font-size:.95rem;line-height:1.5;color:var(--vibe-muted-fg)}
.mr-item em{display:inline-block;margin-top:.6rem;font:700 .76rem var(--font-body);letter-spacing:.14em;text-transform:uppercase;font-style:normal;color:var(--vibe-interval-fg)}
.mr-foot{margin-top:2rem;text-align:center;font-size:.9rem;color:var(--vibe-muted-fg)}
.mr-foot i{display:block;margin-bottom:.3rem;font:400 1.6rem "Great Vibes",cursive;font-style:normal;color:var(--vibe-action-fg)}
@media(max-width:760px){.mr-hero{grid-template-columns:1fr}.mr-menu{grid-template-columns:1fr}}
`,
  body: () => `
<main class="mr">
  <div class="mr-scallop"></div>
  <header class="mr-top">
    <h1>Maison de Rosette</h1>
    <p>tea salon &amp; atelier of ribbons</p>
    <nav class="mr-nav" aria-label="Primary"><a href="#salon">Salon</a><a href="#menu">Tea menu</a><a href="#atelier">Atelier</a><a href="#invite">Invitations</a></nav>
  </header>
  <div class="mr-ribbon">The Spring Tea Party · Saturdays at three</div>
  <section class="mr-hero" id="salon">
    <div><h2>Please take a seat beneath the chandelier</h2><p>Porcelain cups, three tiers of tiny cakes, and a rose-pink room where every guest is addressed as a lady. Wear your best bows; we will provide the lace.</p></div>
    <div class="mr-tier" aria-hidden="true"><b>♡</b><i></i><i></i><i></i></div>
  </section>
  <section class="mr-menu" id="menu">
    <article class="mr-item"><b>Rose &amp; Pearl Tea</b><span>damask rose petals, white peony, a sugar cube shaped like a heart</span><em>pot for two · ¥1,400</em></article>
    <article class="mr-item"><b>Ribbon Mille-Feuille</b><span>strawberry cream between sugar-glass layers, tied in pink icing</span><em>one slice · ¥980</em></article>
    <article class="mr-item" id="atelier"><b>Cameo Macarons</b><span>six pastel shells with piped lace, in a hat-box tied with satin</span><em>box of six · ¥1,260</em></article>
  </section>
  <footer class="mr-foot" id="invite"><i>with love</i>Maison de Rosette · 3 Rue du Ruban · reservations by letter or telephone · parasols may be left at the door</footer>
</main>`,
  div: () => `
<div class="lf-mr" data-lookfeel-div="light-lolita">
<style>
.lf-mr{font-family:var(--font-body);background:radial-gradient(circle at 20% 20%,var(--vibe-quote-bg) 0 .2rem,transparent .25rem) 0 0/2rem 2rem,var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.8rem 1rem 1rem;text-align:center}
.lf-mr-s{height:.8rem;background:radial-gradient(circle at 50% 0,var(--vibe-action-fg) 0 .4rem,transparent .45rem) 0 0/1rem .8rem}
.lf-mr b{display:block;margin-top:.4rem;font:400 2.4rem/1 "Great Vibes",cursive;color:var(--vibe-action-fg)}
.lf-mr-r{margin:.6rem auto 0;max-width:20rem;padding:.4rem 2rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font:italic 500 .9rem var(--font-display);clip-path:polygon(0 0,100% 0,96% 50%,100% 100%,0 100%,4% 50%)}
.lf-mr-h{margin:0 auto;max-width:20rem;padding:.9rem 1rem;background:var(--vibe-card-bg);border:2px solid var(--vibe-action-fg);border-radius:0 0 1.3rem 1.3rem;font:italic 500 1.05rem/1.2 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-mr-h span{display:block;margin-top:.3rem;font:400 .78rem/1.4 var(--font-body);font-style:normal;color:var(--vibe-muted-fg)}
</style>
  <div class="lf-mr-s"></div>
  <b>Maison de Rosette</b>
  <div class="lf-mr-r">The Spring Tea Party · Saturdays at three</div>
  <div class="lf-mr-h">Please take a seat beneath the chandelier<span>Porcelain cups, three tiers of tiny cakes.</span></div>
</div>`,
};
