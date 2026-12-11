/** Mexico (Dark) — Ofrenda: tiered Día de Muertos altar guide, stepped pyramid layout. */
export default {
  fonts: "Fraunces:ital,wght@0,500;0,800;1,500&family=Nunito+Sans:wght@300;400;700",
  fontVars: `--font-display:"Fraunces",Georgia,serif;--font-body:"Nunito Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.of-head{text-align:center;padding:3rem 1rem 1.4rem}
.of-head small{font-size:.7rem;letter-spacing:.4em;text-transform:uppercase;color:var(--vibe-action-fg)}
.of-head h1{margin:.5rem 0 0;font:800 clamp(2.6rem,8vw,5.4rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.of-head p{max-width:34rem;margin:1rem auto 0;line-height:1.8;color:var(--vibe-muted-fg)}
.of-altar{max-width:50rem;margin:1.5rem auto 0;padding:0 1rem}
.of-tier{position:relative;margin:0 auto;padding:1.5rem 2rem;text-align:center;border:1px solid var(--vibe-border);border-bottom:0;background:var(--vibe-card-bg)}
.of-tier:nth-child(1){width:46%;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);box-shadow:0 0 50px color-mix(in srgb,var(--vibe-action-fg) 35%,transparent)}
.of-tier:nth-child(2){width:68%;background:var(--vibe-panel-bg)}
.of-tier:nth-child(3){width:90%}
.of-tier:nth-child(4){width:100%;background:var(--vibe-surface-bg);border-bottom:6px solid var(--vibe-action-fg)}
.of-tier h2{margin:0 0 .4rem;font:500 1.3rem var(--font-display);font-style:italic;color:var(--vibe-chart-highlight)}
.of-tier:nth-child(1) h2{color:var(--vibe-quote-text)}
.of-tier p{margin:0;font-size:.88rem;line-height:1.7;color:var(--vibe-muted-fg)}
.of-tier:nth-child(1) p{color:var(--vibe-quote-text)}
.of-tier .dots{display:flex;justify-content:center;gap:.5rem;margin-top:.8rem}
.of-tier .dots i{width:.9rem;height:.9rem;border-radius:50%;background:var(--vibe-action-fg);box-shadow:0 0 12px var(--vibe-action-fg)}
.of-tier .dots i:nth-child(even){background:var(--vibe-chart-highlight)}
.of-path{max-width:50rem;margin:2.5rem auto 3rem;padding:0 1rem;display:flex;gap:1.5rem;align-items:center;flex-wrap:wrap}
.of-path b{font:800 1.1rem var(--font-display);color:var(--vibe-action-fg)}
.of-path span{flex:1;min-width:12rem;font-size:.9rem;line-height:1.7;color:var(--vibe-muted-fg)}
`,
  body: () => `
<header class="of-head"><small>1 – 2 de noviembre · Pátzcuaro, Michoacán</small><h1>Ofrenda</h1><p>Una casa que espera. Cada nivel del altar recibe a los que vuelven por una noche: con luz, con agua, con el plato que más querían.</p></header>
<section class="of-altar">
  <div class="of-tier"><h2>Nivel 1 · El retrato</h2><p>La foto de quien viene a visitarnos, rodeada de veladoras y de papel picado.</p><div class="dots"><i></i><i></i><i></i></div></div>
  <div class="of-tier"><h2>Nivel 2 · Agua y sal</h2><p>Un vaso de agua para la sed del camino, sal para que el cuerpo no se corrompa.</p></div>
  <div class="of-tier"><h2>Nivel 3 · Pan de muerto</h2><p>Huesos de masa y azúcar, atole caliente, y mole que huele desde la calle.</p></div>
  <div class="of-tier"><h2>Nivel 4 · Cempasúchil</h2><p>Pétalos de flor naranja tendidos en el suelo, de la puerta de la calle hasta la mesa.</p><div class="dots"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
</section>
<div class="of-path"><b>El camino de pétalos →</b><span>Si pasas por la casa de otra familia, deja una veladora. Alguien también está esperando a los tuyos.</span></div>`,
  div: () => `
<div class="lf-of" data-lookfeel-div="dark-country-mexico">
<style>
.lf-of{padding:1.1rem 1rem 0;background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body);text-align:center}
.lf-of b{font:800 1.9rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-of p{margin:.3rem 0 .9rem;font-size:.74rem;color:var(--vibe-muted-fg)}
.lf-of i{display:block;margin:0 auto;height:1.5rem;border:1px solid var(--vibe-border);border-bottom:0;background:var(--vibe-card-bg)}
.lf-of i:nth-of-type(1){width:34%;background:var(--vibe-quote-bg);box-shadow:0 0 24px color-mix(in srgb,var(--vibe-action-fg) 40%,transparent)}.lf-of i:nth-of-type(2){width:58%;background:var(--vibe-panel-bg)}.lf-of i:nth-of-type(3){width:82%}.lf-of i:nth-of-type(4){width:100%;border-bottom:5px solid var(--vibe-action-fg)}
</style>
<b>Ofrenda</b><p>Pátzcuaro · 1 y 2 de noviembre</p><i></i><i></i><i></i><i></i>
</div>`,
};
