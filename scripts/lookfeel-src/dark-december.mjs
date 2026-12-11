/** December (Dark) — Luciamorgon in the dark: candle procession, six-hour daylight bar, hymn sheet, saffron buns. */
export default {
  fonts: "Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,500&family=Lato:wght@300;400;700",
  fontVars: `--font-display:"Cormorant Garamond",Georgia,serif;--font-body:"Lato",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lu-top{display:flex;justify-content:space-between;align-items:baseline;padding:1rem clamp(1rem,4vw,3rem);font-size:.7rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lu-top b{font:italic 500 1.35rem var(--font-display);letter-spacing:.02em;text-transform:none;color:var(--vibe-chart-highlight)}
.lu-proc{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-height:min(78vh,34rem);padding:0 1rem 0;background:radial-gradient(ellipse at 50% 70%,color-mix(in srgb,var(--vibe-quote-glow) 20%,transparent),transparent 60%),var(--vibe-window-bg);overflow:hidden}
.lu-head{text-align:center;padding:2.4rem 0 1.6rem}
.lu-head time{font-size:.74rem;letter-spacing:.4em;color:var(--vibe-action-fg)}
.lu-head h1{margin:.5rem 0;font:italic 400 clamp(2.4rem,7vw,5rem)/1 var(--font-display)}
.lu-head p{margin:0 auto;max-width:28rem;line-height:1.75;font-weight:300;color:var(--vibe-muted-fg)}
.lu-line{display:flex;gap:clamp(.7rem,3vw,2.2rem);align-items:flex-end;justify-content:center;margin-top:auto}
.lu-fig{position:relative;width:3.2rem;height:9rem;display:flex;flex-direction:column;align-items:center}
.lu-fig.lead{transform:scale(1.25);transform-origin:bottom center;margin:0 1.2rem}
.lu-fig::before{content:"";position:absolute;top:-.6rem;left:50%;width:1.3rem;height:.9rem;margin-left:-.65rem;background:radial-gradient(ellipse at 50% 90%,var(--vibe-quote-glow) 0 30%,var(--vibe-action-fg) 70%,transparent 72%);border-radius:50% 50% 50% 50%/65% 65% 35% 35%;filter:drop-shadow(0 0 .6rem var(--vibe-quote-glow));animation:luf 1.6s ease-in-out infinite alternate}
.lu-fig:nth-child(even)::before{animation-delay:-.8s}
@keyframes luf{from{transform:scale(.9) skewX(-3deg)}to{transform:scale(1.1) skewX(3deg)}}
.lu-fig i{display:block;width:1.5rem;height:1.5rem;margin-top:.5rem;border-radius:50%;background:var(--vibe-chart-highlight);border-top:.25rem solid var(--vibe-action-fg)}
.lu-fig b{display:block;flex:1;width:2.6rem;margin-top:.15rem;background:linear-gradient(180deg,var(--vibe-window-fg),var(--vibe-chart-highlight));clip-path:polygon(25% 0,75% 0,100% 100%,0 100%);opacity:.92}
.lu-day{padding:2.4rem clamp(1rem,4vw,3rem) 1rem}
.lu-day h2,.lu-two h2{margin:0 0 .8rem;font:italic 500 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
.lu-bar{position:relative;height:1.8rem;border:1px solid var(--vibe-border);background:var(--vibe-surface-bg)}
.lu-bar i{position:absolute;top:0;bottom:0;left:36.5%;width:25.5%;background:linear-gradient(90deg,var(--vibe-interval-bg),var(--vibe-quote-glow) 50%,var(--vibe-interval-bg));box-shadow:0 0 1.6rem var(--vibe-quote-glow)}
.lu-ticks{display:flex;justify-content:space-between;margin-top:.4rem;font-size:.68rem;letter-spacing:.14em;color:var(--vibe-muted-fg)}
.lu-day p{margin:.8rem 0 0;font-size:.86rem;color:var(--vibe-muted-fg)}
.lu-two{display:grid;grid-template-columns:1fr 1fr;gap:1px;margin:1.6rem clamp(1rem,4vw,3rem) 3rem;background:var(--vibe-border);border:1px solid var(--vibe-border)}
.lu-two>div{padding:1.5rem 1.6rem;background:var(--vibe-card-bg)}
.lu-two blockquote{margin:0;font:italic 400 1.2rem/1.7 var(--font-display)}
.lu-two cite{display:block;margin-top:.7rem;font:400 .7rem var(--font-body);font-style:normal;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lu-two dl{margin:0}.lu-two dt{font-weight:700;font-size:.9rem;margin-top:.6rem}.lu-two dd{margin:.1rem 0 0;font-size:.84rem;color:var(--vibe-muted-fg);line-height:1.6}
.lu-foot{padding:1rem clamp(1rem,4vw,3rem);border-top:1px solid var(--vibe-border);font-size:.72rem;letter-spacing:.14em;color:var(--vibe-muted-fg)}
@media(max-width:760px){.lu-two{grid-template-columns:1fr}.lu-fig:nth-child(n+7){display:none}}
`,
  body: () => `
<main>
  <header class="lu-top"><b>Luciamorgon · Uppsala domkyrka</b><span>13 december · 06:00</span></header>
  <section class="lu-proc">
    <div class="lu-head"><time>SOLUPPGÅNG 08:46 · SOLNEDGÅNG 14:48</time><h1>Ljus i den mörkaste veckan</h1><p>Före gryningen går tåget genom kyrkan: vita klänningar, röda skärp, ljuskronor av levande ljus. Lucia sjunger tillbaka dagen.</p></div>
    <div class="lu-line" aria-hidden="true">
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((n) => `<div class="lu-fig${n === 3 ? " lead" : ""}"><i></i><b></b></div>`).join("")}
    </div>
  </section>
  <section class="lu-day">
    <h2>Dagens ljus i december</h2>
    <div class="lu-bar" role="img" aria-label="6 hours of daylight"><i></i></div>
    <div class="lu-ticks"><span>00</span><span>06</span><span>09 uppgång</span><span>15 ned</span><span>18</span><span>24</span></div>
    <p>6 timmar och 2 minuter. Imorgon ytterligare 44 sekunder fram till midvinter.</p>
  </section>
  <section class="lu-two">
    <div><h2>Sången</h2><blockquote>Natten går tunga fjät<br>runt gård och stuva…<br>Då går det en sol i vårt mörka hus.<cite>Sankta Lucia · traditionell</cite></blockquote></div>
    <div><h2>Kaffe efteråt</h2><dl><dt>Lussekatter</dt><dd>Saffransjäst, formade som S, med russin i varje spiral.</dd><dt>Pepparkakor</dt><dd>Hjärtan och bockar — knaperbaka dem tunna.</dd><dt>Varm glögg</dt><dd>Kardemumma och apelsinskal i en termos.</dd></dl></div>
  </section>
  <footer class="lu-foot">Dörrarna öppnas 05:30 · fria platser · ta med egen ljuslykta hem</footer>
</main>`,
  div: () => `
<div class="lf-lu" data-lookfeel-div="dark-december">
<style>
.lf-lu{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-lu-p{display:flex;flex-direction:column;align-items:center;padding:1.2rem 1rem 0;background:radial-gradient(ellipse at 50% 90%,color-mix(in srgb,var(--vibe-quote-glow) 20%,transparent),transparent 62%)}
.lf-lu-p small{font-size:.58rem;letter-spacing:.34em;color:var(--vibe-action-fg)}
.lf-lu-p b{margin:.3rem 0 .8rem;font:italic 400 1.6rem/1.05 var(--font-display);text-align:center}
.lf-lu-l{display:flex;gap:.9rem;align-items:flex-end}
.lf-lu-l i{position:relative;display:block;width:1.3rem;height:3.4rem;background:linear-gradient(180deg,var(--vibe-window-fg),var(--vibe-chart-highlight));clip-path:polygon(30% 0,70% 0,100% 100%,0 100%);margin-top:.9rem;opacity:.92}
.lf-lu-l i::before{content:"";position:absolute;top:-.8rem;left:50%;width:.5rem;height:.7rem;margin-left:-.25rem;background:var(--vibe-quote-glow);border-radius:50%;box-shadow:0 0 .5rem var(--vibe-quote-glow)}
.lf-lu-d{padding:.8rem 1rem 1rem}
.lf-lu-d div{position:relative;height:1rem;border:1px solid var(--vibe-border);background:var(--vibe-surface-bg)}
.lf-lu-d div i{position:absolute;top:0;bottom:0;left:36.5%;width:25.5%;background:linear-gradient(90deg,var(--vibe-interval-bg),var(--vibe-quote-glow) 50%,var(--vibe-interval-bg))}
.lf-lu-d span{display:block;margin-top:.35rem;font-size:.64rem;letter-spacing:.12em;color:var(--vibe-muted-fg)}
</style>
  <div class="lf-lu-p"><small>LUCIAMORGON · 06:00</small><b>Ljus i den mörkaste veckan</b><div class="lf-lu-l">${"<i></i>".repeat(7)}</div></div>
  <div class="lf-lu-d"><div><i></i></div><span>solen upp 08:46 · ned 14:48 · 6 h 02 min ljus</span></div>
</div>`,
};
