/** October (Dark) — Wiesn after dark: lit Riesenrad, Kapelle setlist with Prosit slots, last call, Heimweg. */
export default {
  fonts: "UnifrakturMaguntia&family=Barlow+Condensed:wght@400;500;600;700",
  fontVars: `--font-display:"UnifrakturMaguntia","Old English Text MT",serif;--font-body:"Barlow Condensed","Arial Narrow",sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-size:1.05rem}
.wn-top{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.8rem clamp(1rem,4vw,3rem);border-bottom:2px solid var(--vibe-action-fg)}
.wn-top b{font:400 1.8rem var(--font-display);color:var(--vibe-chart-highlight)}
.wn-top span{font-weight:600;text-transform:uppercase;letter-spacing:.2em;font-size:.82rem;color:var(--vibe-muted-fg)}
.wn-stage{display:grid;grid-template-columns:minmax(16rem,1fr) 1.1fr;min-height:min(78vh,36rem)}
.wn-wheel{position:relative;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 46%,color-mix(in srgb,var(--vibe-quote-glow) 22%,transparent),transparent 60%),var(--vibe-prompt-bg)}
.wn-rad{position:relative;width:min(80%,22rem);aspect-ratio:1;border-radius:50%;border:3px solid var(--vibe-action-fg);box-shadow:0 0 2rem color-mix(in srgb,var(--vibe-quote-glow) 50%,transparent),inset 0 0 2rem color-mix(in srgb,var(--vibe-quote-glow) 30%,transparent);animation:wnr 40s linear infinite}
.wn-rad::before{content:"";position:absolute;inset:0;background:repeating-conic-gradient(from 0deg,var(--vibe-action-fg) 0 .6deg,transparent .6deg 30deg);opacity:.8;border-radius:50%}
.wn-rad::after{content:"";position:absolute;inset:-.5rem;border-radius:50%;background:repeating-conic-gradient(from 0deg,var(--vibe-quote-glow) 0 2deg,transparent 2deg 15deg);-webkit-mask:radial-gradient(circle,transparent 66%,#000 67% 70%,transparent 71%);mask:radial-gradient(circle,transparent 66%,#000 67% 70%,transparent 71%);animation:wnb 2s steps(2) infinite}
@keyframes wnr{to{transform:rotate(360deg)}}@keyframes wnb{50%{opacity:.4}}
.wn-hub{position:absolute;left:50%;top:50%;width:1.6rem;height:1.6rem;margin:-.8rem;border-radius:50%;background:var(--vibe-quote-glow);box-shadow:0 0 1.2rem var(--vibe-quote-glow)}
.wn-base{position:absolute;bottom:8%;left:50%;width:7rem;height:9rem;transform:translateX(-50%);clip-path:polygon(50% 0,100% 100%,84% 100%,50% 18%,16% 100%,0 100%);background:var(--vibe-border)}
.wn-set{padding:clamp(1.4rem,4vw,3rem);background:var(--vibe-window-bg)}
.wn-set small{font-weight:700;letter-spacing:.34em;text-transform:uppercase;color:var(--vibe-action-fg);font-size:.8rem}
.wn-set h1{margin:.2rem 0 1rem;font:400 clamp(2.6rem,6vw,4.4rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.wn-list{margin:0;padding:0;list-style:none}
.wn-list li{display:grid;grid-template-columns:4.2rem 1fr auto;gap:1rem;align-items:baseline;padding:.65rem 0;border-bottom:1px solid var(--vibe-border)}
.wn-list time{font-weight:700;font-size:1.25rem;color:var(--vibe-action-fg)}
.wn-list b{font-weight:600;font-size:1.2rem;letter-spacing:.02em}
.wn-list span{font-size:.9rem;color:var(--vibe-muted-fg)}
.wn-list em{font-style:normal;font-weight:700;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;padding:.15rem .6rem;border:1px solid var(--vibe-action-fg);color:var(--vibe-action-fg)}
.wn-list li.hot{background:linear-gradient(90deg,color-mix(in srgb,var(--vibe-quote-glow) 18%,transparent),transparent)}
.wn-lower{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--vibe-border);border-top:1px solid var(--vibe-border)}
.wn-lower article{padding:1.4rem clamp(1rem,3vw,2rem);background:var(--vibe-card-bg)}
.wn-lower h2{margin:0 0 .5rem;font:400 1.5rem var(--font-display);color:var(--vibe-chart-highlight)}
.wn-lower p{margin:0;line-height:1.5;color:var(--vibe-muted-fg)}
.wn-foot{padding:.9rem clamp(1rem,4vw,3rem);font-size:.85rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg);border-top:1px solid var(--vibe-border)}
@media(max-width:800px){.wn-stage{grid-template-columns:1fr}.wn-wheel{min-height:20rem}.wn-lower{grid-template-columns:1fr}}
`,
  body: () => `
<main>
  <header class="wn-top"><b>Wiesn bei Nacht</b><span>21:40 · Festzelt Hacker · Schottenhamel · Riesenrad</span></header>
  <section class="wn-stage">
    <div class="wn-wheel"><div class="wn-base"></div><div class="wn-rad"></div><div class="wn-hub"></div></div>
    <div class="wn-set">
      <small>Kapelle spielt heute</small>
      <h1>Ein Prosit<br>der Gemütlichkeit</h1>
      <ul class="wn-list">
        <li><time>19:30</time><div><b>Anstich-Marsch</b><br><span>Einzug der Kapelle · Blasmusik pur</span></div><em>Zelt</em></li>
        <li><time>20:45</time><div><b>Fürstenfeld</b><br><span>Alle auf die Bänke · Hände hoch</span></div><em>Bänke</em></li>
        <li class="hot"><time>21:30</time><div><b>Ein Prosit der Gemütlichkeit</b><br><span>Alle halbe Stunde · Maß hoch, anstoßen, austrinken</span></div><em>Jetzt</em></li>
        <li><time>22:15</time><div><b>Sweet Caroline</b><br><span>Die Kapelle wechselt zu Schlager</span></div><em>Chor</em></li>
        <li><time>23:00</time><div><b>Letzte Runde</b><br><span>Letzte Maß um 22:30 · Zeltschluss 23:30</span></div><em>Ende</em></li>
      </ul>
    </div>
  </section>
  <section class="wn-lower">
    <article><h2>Heimweg</h2><p>U4/U5 bis Theresienwiese ist ab 22:00 nur Ausstieg. Der Fußweg zur Hackerbrücke dauert acht Minuten. Taxi-Stand am Bavariaring.</p></article>
    <article><h2>Fundbüro</h2><p>Handy, Hut, Dirndlschürze — alles wandert ans Fundbüro hinter Zelt 7. Ab dem Folgetag in der Stadt.</p></article>
    <article><h2>Sicher feiern</h2><p>Sicherheitswache der Wiesn mit Frauenzelt. Wasser gibt es gratis an den roten Säulen.</p></article>
  </section>
  <footer class="wn-foot">Bis 23:30 Uhr · Schankschluss 22:30 · Prosit!</footer>
</main>`,
  div: () => `
<div class="lf-wn" data-lookfeel-div="dark-october">
<style>
.lf-wn{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-wn-t{display:flex;justify-content:space-between;align-items:center;padding:.6rem 1rem;border-bottom:2px solid var(--vibe-action-fg)}
.lf-wn-t b{font:400 1.4rem var(--font-display);color:var(--vibe-chart-highlight)}.lf-wn-t span{font-weight:600;font-size:.7rem;letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lf-wn-m{display:grid;grid-template-columns:8rem 1fr}
.lf-wn-w{display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,color-mix(in srgb,var(--vibe-quote-glow) 22%,transparent),transparent 65%),var(--vibe-prompt-bg)}
.lf-wn-w i{width:5.4rem;aspect-ratio:1;border-radius:50%;border:2px solid var(--vibe-action-fg);background:repeating-conic-gradient(var(--vibe-action-fg) 0 1deg,transparent 1deg 30deg);box-shadow:0 0 1.2rem color-mix(in srgb,var(--vibe-quote-glow) 50%,transparent)}
.lf-wn-l{padding:.7rem 1rem}
.lf-wn-l div{display:flex;gap:.8rem;padding:.35rem 0;border-bottom:1px solid var(--vibe-border);font-size:.95rem}
.lf-wn-l time{font-weight:700;color:var(--vibe-action-fg);min-width:2.8rem}.lf-wn-l div.hot{background:linear-gradient(90deg,color-mix(in srgb,var(--vibe-quote-glow) 18%,transparent),transparent)}
@media(max-width:480px){.lf-wn-m{grid-template-columns:1fr}.lf-wn-w{height:8rem}}
</style>
  <div class="lf-wn-t"><b>Wiesn bei Nacht</b><span>21:40 · Riesenrad</span></div>
  <div class="lf-wn-m"><div class="lf-wn-w"><i></i></div><div class="lf-wn-l"><div><time>20:45</time>Fürstenfeld</div><div class="hot"><time>21:30</time>Ein Prosit der Gemütlichkeit</div><div><time>22:15</time>Sweet Caroline</div><div><time>23:00</time>Letzte Runde</div></div></div>
</div>`,
};
