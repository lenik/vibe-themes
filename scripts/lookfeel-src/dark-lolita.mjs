/** Lolita (Dark) — Salon Velours: an after-hours parlor programme with curtain hero, music-box setlist and pearl rule. */
export default {
  fonts: "Cormorant+Infant:ital,wght@0,400;0,600;1,400&family=Marcellus&family=Mulish:wght@300;400;600",
  fontVars: `--font-display:"Marcellus","Cormorant Infant",Georgia,serif;--font-body:"Mulish",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-weight:300}
.sv{min-height:100vh;background:var(--vibe-window-bg)}
.sv-top{display:flex;justify-content:space-between;align-items:center;padding:1.1rem clamp(1.2rem,5vw,4rem);border-bottom:1px solid var(--vibe-border)}
.sv-top b{font:400 1.45rem var(--font-display);letter-spacing:.2em;color:var(--vibe-chart-highlight)}
.sv-top b span{display:block;font:300 .56rem var(--font-body);letter-spacing:.36em;text-transform:uppercase;color:var(--vibe-weekday-header);margin-top:.2rem}
.sv-top nav{display:flex;gap:1.6rem;font-size:.68rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-interval-fg)}
.sv-top nav a{color:inherit;text-decoration:none}
.sv-stage{position:relative;overflow:hidden;min-height:30rem;display:grid;place-items:center;text-align:center;padding:3rem 1.4rem;background:radial-gradient(ellipse at 50% 100%,color-mix(in srgb,var(--vibe-quote-glow) 32%,transparent),transparent 60%),var(--vibe-quote-bg)}
.sv-curtain{position:absolute;top:0;bottom:0;width:22%;background:repeating-linear-gradient(90deg,var(--vibe-prompt-bg) 0 1.2rem,var(--vibe-selected-bg) 1.2rem 1.9rem,var(--vibe-prompt-bg) 1.9rem 3rem);box-shadow:0 0 3rem color-mix(in srgb,var(--vibe-window-shadow) 50%,transparent)}
.sv-curtain.l{left:0;border-right:2px solid var(--vibe-action-fg);clip-path:polygon(0 0,100% 0,82% 100%,0 100%)}
.sv-curtain.r{right:0;border-left:2px solid var(--vibe-action-fg);clip-path:polygon(18% 0,100% 0,100% 100%,0 100%)}
.sv-txt{position:relative;max-width:30rem}
.sv-txt small{font-size:.66rem;letter-spacing:.34em;text-transform:uppercase;color:var(--vibe-interval-fg)}
.sv-txt h1{margin:1rem 0;font:400 clamp(2.2rem,6vw,3.8rem)/1.1 var(--font-display);color:var(--vibe-window-fg)}
.sv-txt h1 em{display:block;font:italic 400 .62em "Cormorant Infant",serif;color:var(--vibe-chart-highlight);margin-top:.4rem}
.sv-txt p{margin:0;line-height:1.8;color:var(--vibe-quote-text)}
.sv-pearls{height:1.4rem;background:radial-gradient(circle,var(--vibe-chart-highlight) 0 .22rem,transparent .26rem) 0 50%/1.1rem 1.4rem repeat-x;opacity:.75}
.sv-prog{display:grid;grid-template-columns:1fr 1fr;gap:3rem;padding:3rem clamp(1.2rem,5vw,4rem)}
.sv-prog h2{margin:0 0 1.2rem;font:400 1.2rem var(--font-display);letter-spacing:.22em;color:var(--vibe-action-fg)}
.sv-set{list-style:none;margin:0;padding:0;counter-reset:s}
.sv-set li{counter-increment:s;display:grid;grid-template-columns:2.6rem 1fr auto;gap:.6rem;align-items:baseline;padding:.8rem 0;border-bottom:1px solid var(--vibe-border)}
.sv-set li::before{content:counter(s,upper-roman);font:400 1rem var(--font-display);color:var(--vibe-action-fg)}
.sv-set b{font:400 1.08rem "Cormorant Infant",serif;font-style:italic;color:var(--vibe-window-fg)}
.sv-set span{font-size:.74rem;letter-spacing:.1em;color:var(--vibe-muted-fg)}
.sv-note{padding:1.6rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);box-shadow:inset 0 0 0 .35rem var(--vibe-card-bg),inset 0 0 0 calc(.35rem + 1px) var(--vibe-action-fg)}
.sv-note p{margin:0 0 .8rem;font:italic 400 1.2rem/1.5 "Cormorant Infant",serif;color:var(--vibe-quote-text)}
.sv-note dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:.4rem 1rem;font-size:.82rem}
.sv-note dt{letter-spacing:.14em;text-transform:uppercase;font-size:.62rem;color:var(--vibe-weekday-header);padding-top:.2rem}
.sv-note dd{margin:0;color:var(--vibe-quote-text)}
.sv-foot{padding:1.2rem clamp(1.2rem,5vw,4rem) 2rem;border-top:1px solid var(--vibe-border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;font-size:.66rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
@media(max-width:780px){.sv-prog{grid-template-columns:1fr}.sv-curtain{width:12%}.sv-top nav{display:none}}
`,
  body: () => `
<div class="sv">
  <header class="sv-top"><b>SALON VELOURS<span>the parlor after the guests have gone</span></b><nav aria-label="Primary"><a href="#tonight">Tonight</a><a href="#setlist">Music box</a><a href="#parlor">Parlor</a><a href="#invite">Invitations</a></nav></header>
  <section class="sv-stage" id="tonight">
    <div class="sv-curtain l"></div><div class="sv-curtain r"></div>
    <div class="sv-txt"><small>Private recital · by candle</small><h1>The last waltz<em>of the evening, played softly</em></h1><p>When the tea has been cleared and the lace gloves laid on the velvet, the music box is wound once more. Stay if you wish. The parlor is never quite empty.</p></div>
  </section>
  <div class="sv-pearls" aria-hidden="true"></div>
  <section class="sv-prog" id="setlist">
    <div><h2>PROGRAMME</h2>
      <ol class="sv-set"><li><b>Waltz for a Porcelain Heart</b><span>3 min</span></li><li><b>The Doll's Lullaby</b><span>4 min</span></li><li><b>Rose Window Nocturne</b><span>5 min</span></li><li><b>Farewell, Little Carousel</b><span>3 min</span></li></ol></div>
    <aside class="sv-note" id="parlor"><p>"The velvet remembers every guest, and forgives all of them."</p>
      <dl><dt>Doors</dt><dd>After the tea is cleared</dd><dt>Dress</dt><dd>Black lace, pearl, ribbon at the throat</dd><dt>Seats</dt><dd>Twelve, upholstered in wine velvet</dd></dl></aside>
  </section>
  <footer class="sv-foot" id="invite"><span>Salon Velours · by invitation, sealed with rose wax</span><span>The house · Etiquette · Write to us</span></footer>
</div>`,
  div: () => `
<div class="lf-sv" data-lookfeel-div="dark-lolita">
<style>
.lf-sv{font-family:var(--font-body);font-weight:300;background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-sv-t{padding:.8rem 1.2rem;border-bottom:1px solid var(--vibe-border);font:400 1.1rem var(--font-display);letter-spacing:.2em;color:var(--vibe-chart-highlight)}
.lf-sv-s{position:relative;overflow:hidden;padding:1.6rem 1.2rem;text-align:center;background:radial-gradient(ellipse at 50% 100%,color-mix(in srgb,var(--vibe-quote-glow) 32%,transparent),transparent 60%),var(--vibe-quote-bg)}
.lf-sv-s::before,.lf-sv-s::after{content:"";position:absolute;top:0;bottom:0;width:14%;background:repeating-linear-gradient(90deg,var(--vibe-prompt-bg) 0 .6rem,var(--vibe-selected-bg) .6rem .95rem)}
.lf-sv-s::before{left:0}.lf-sv-s::after{right:0}
.lf-sv-s b{position:relative;display:block;font:400 1.5rem/1.1 var(--font-display)}
.lf-sv-s i{position:relative;display:block;margin-top:.3rem;font:italic 400 .95rem "Cormorant Infant",serif;color:var(--vibe-chart-highlight)}
.lf-sv-p{height:1rem;background:radial-gradient(circle,var(--vibe-chart-highlight) 0 .18rem,transparent .22rem) 0 50%/.9rem 1rem repeat-x;opacity:.75}
.lf-sv-l{padding:.4rem 1.2rem .8rem;font:italic 400 .98rem "Cormorant Infant",serif;color:var(--vibe-quote-text)}
.lf-sv-l div{display:flex;justify-content:space-between;padding:.4rem 0;border-bottom:1px solid var(--vibe-border)}
.lf-sv-l span{font:300 .68rem var(--font-body);font-style:normal;color:var(--vibe-muted-fg)}
</style>
  <div class="lf-sv-t">SALON VELOURS</div>
  <div class="lf-sv-s"><b>The last waltz</b><i>of the evening, played softly</i></div>
  <div class="lf-sv-p"></div>
  <div class="lf-sv-l"><div>Waltz for a Porcelain Heart<span>3 min</span></div><div>The Doll's Lullaby<span>4 min</span></div></div>
</div>`,
};
