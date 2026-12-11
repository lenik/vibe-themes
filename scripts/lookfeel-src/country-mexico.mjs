/** Mexico (Light) — Taller Zapoteco: Oaxacan alebrije and papel-picado workshop, banner-garland layout. */
export default {
  fonts: "Rozha+One&family=Quicksand:wght@400;500;700&family=Gaegu:wght@400;700",
  fontVars: `--font-display:"Rozha One",Georgia,serif;--font-body:"Quicksand",system-ui,sans-serif;--font-hand:"Gaegu",cursive;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.tz-bunting{display:flex;overflow:hidden;height:4.6rem;position:relative;border-bottom:2px solid var(--vibe-border)}
.tz-bunting::before{content:"";position:absolute;left:0;right:0;top:.4rem;height:2px;background:var(--vibe-muted-fg);opacity:.5}
.tz-pennant{flex:1 0 4rem;margin:.4rem .15rem 0;clip-path:polygon(0 0,100% 0,100% 82%,88% 70%,76% 85%,64% 70%,50% 88%,36% 70%,24% 85%,12% 70%,0 82%);background:var(--vibe-action-fg)}
.tz-pennant:nth-child(5n+2){background:var(--vibe-interval-fg)}.tz-pennant:nth-child(5n+3){background:var(--vibe-weekday-header)}.tz-pennant:nth-child(5n+4){background:var(--vibe-chart-highlight)}.tz-pennant:nth-child(5n+5){background:var(--vibe-quote-glow)}
.tz-hero{max-width:62rem;margin:0 auto;padding:3rem 1.2rem 2rem;display:grid;grid-template-columns:1.2fr 1fr;gap:2rem;align-items:center}
.tz-hero h1{margin:0;font:400 clamp(2.4rem,6.5vw,4.6rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.tz-hero h1 span{display:block;margin-top:.6rem;font:700 1.9rem var(--font-hand);color:var(--vibe-action-fg)}
.tz-hero p{margin:1rem 0 0;max-width:32rem;line-height:1.8;color:var(--vibe-muted-fg)}
.tz-beast{aspect-ratio:1;border-radius:46% 54% 48% 52%/52% 46% 54% 48%;background:
  radial-gradient(circle at 30% 30%,var(--vibe-chart-highlight) 0 .9rem,transparent .95rem),
  radial-gradient(circle at 70% 32%,var(--vibe-chart-highlight) 0 .9rem,transparent .95rem),
  repeating-radial-gradient(circle at 50% 60%,var(--vibe-action-fg) 0 .7rem,var(--vibe-interval-fg) .7rem 1.4rem,var(--vibe-weekday-header) 1.4rem 2.1rem);border:6px solid var(--vibe-border);position:relative}
.tz-beast::after{content:"";position:absolute;left:30%;right:30%;bottom:22%;height:12%;border-radius:0 0 100% 100%;background:var(--vibe-window-bg);border:3px solid var(--vibe-border)}
.tz-cards{max-width:62rem;margin:1rem auto 3rem;padding:0 1.2rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem}
.tz-cards article{padding:1.4rem;background:var(--vibe-card-bg);border:3px solid var(--vibe-border);border-radius:1.4rem;position:relative}
.tz-cards article:nth-child(2){transform:rotate(1.2deg);background:var(--vibe-quote-bg);color:var(--vibe-quote-text)}
.tz-cards b{display:block;font:400 1.35rem var(--font-display);margin-bottom:.4rem;color:var(--vibe-chart-highlight)}
.tz-cards article:nth-child(2) b{color:var(--vibe-quote-text)}
.tz-cards p{margin:0;line-height:1.7;font-size:.9rem}.tz-cards article:not(:nth-child(2)) p{color:var(--vibe-muted-fg)}
.tz-cards em{display:inline-block;margin-top:.8rem;font:700 1.2rem var(--font-hand);font-style:normal;color:var(--vibe-action-fg)}
@media(max-width:760px){.tz-hero,.tz-cards{grid-template-columns:1fr}.tz-beast{max-width:14rem}}
`,
  body: () => `
<div class="tz-bunting">${Array.from({ length: 24 }, () => `<i class="tz-pennant"></i>`).join("")}</div>
<section class="tz-hero">
  <div><h1>Taller Zapoteco<span>San Martín Tilcajete, Oaxaca</span></h1><p>Copal wood carved with a machete in the morning, sanded at noon, and painted by the whole family at night — spiral by spiral, until a jaguar, a rooster, or a dragon wakes up.</p></div>
  <div class="tz-beast" aria-hidden="true"></div>
</section>
<section class="tz-cards">
  <article><b>1 · Tallar</b><p>Copal is cut green in the dry season, carved while soft, and left to rest in the shade for weeks.</p><em>Martes y jueves</em></article>
  <article><b>2 · Pintar</b><p>Natural dyes from cochineal and indigo, then a dot for every ancestor, drawn with the tip of a cactus thorn.</p><em>Todo el día</em></article>
  <article><b>3 · Picar papel</b><p>Papel picado is cut with a tiny chisel through forty sheets at once. Hang it in the doorway for the guests.</p><em>Sábados</em></article>
</section>`,
  div: () => `
<div class="lf-tz" data-lookfeel-div="country-mexico">
<style>
.lf-tz{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-tz-f{display:flex;gap:.15rem;height:2.4rem;overflow:hidden;border-bottom:2px solid var(--vibe-border)}
.lf-tz-f i{flex:1 0 2.2rem;margin-top:.3rem;clip-path:polygon(0 0,100% 0,100% 80%,75% 68%,50% 88%,25% 68%,0 80%);background:var(--vibe-action-fg)}
.lf-tz-f i:nth-child(4n+2){background:var(--vibe-interval-fg)}.lf-tz-f i:nth-child(4n+3){background:var(--vibe-weekday-header)}.lf-tz-f i:nth-child(4n){background:var(--vibe-chart-highlight)}
.lf-tz-c{padding:1.1rem 1.3rem}
.lf-tz-c b{font:400 1.7rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-tz-c span{display:block;margin:.3rem 0 .5rem;font:700 1.2rem var(--font-hand);color:var(--vibe-action-fg)}
.lf-tz-c p{margin:0;font-size:.8rem;line-height:1.65;color:var(--vibe-muted-fg)}
</style>
<div class="lf-tz-f">${Array.from({ length: 14 }, () => `<i></i>`).join("")}</div>
<div class="lf-tz-c"><b>Taller Zapoteco</b><span>San Martín Tilcajete</span><p>Copal wood, cactus-thorn dots, a jaguar that wakes up at night.</p></div>
</div>`,
};
