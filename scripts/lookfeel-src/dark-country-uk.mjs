/** United Kingdom (Dark) — The Lamplighter: real-ale cask list as a pub wall chalk table. */
export default {
  fonts: "Alfa+Slab+One&family=Work+Sans:wght@400;500;600&family=Courier+Prime:ital@0;1",
  fontVars: `--font-display:"Alfa Slab One",Georgia,serif;--font-body:"Work Sans",system-ui,sans-serif;--font-mono:"Courier Prime",ui-monospace,monospace;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.ll-sign{display:flex;justify-content:center;padding:2rem 1rem 1rem}
.ll-sign div{position:relative;padding:.9rem 2.4rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font:400 clamp(1.4rem,5vw,2.4rem) var(--font-display);letter-spacing:.04em;border:4px double var(--vibe-window-bg);outline:3px solid var(--vibe-action-fg);box-shadow:0 0 0 8px var(--vibe-surface-bg),0 10px 40px color-mix(in srgb,var(--vibe-action-fg) 40%,transparent)}
.ll-sign small{display:block;margin-top:.2rem;font:600 .62rem var(--font-body);letter-spacing:.4em;text-align:center}
.ll-sub{text-align:center;margin:1.2rem auto 2rem;max-width:30rem;font-size:.92rem;line-height:1.7;color:var(--vibe-muted-fg)}
.ll-wall{max-width:56rem;margin:0 auto;padding:1.4rem;background:var(--vibe-panel-bg);border:12px solid var(--vibe-border);border-bottom-width:16px}
.ll-wall table{width:100%;border-collapse:collapse;font-family:var(--font-mono)}
.ll-wall caption{padding:.4rem 0 1rem;text-align:left;font:400 1.4rem var(--font-display);color:var(--vibe-chart-highlight)}
.ll-wall th{text-align:left;padding:.4rem .5rem;font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg);border-bottom:2px solid var(--vibe-border)}
.ll-wall td{padding:.8rem .5rem;border-bottom:1px dashed var(--vibe-border);font-size:.95rem;vertical-align:top}
.ll-wall td:first-child{font:italic 700 1.05rem var(--font-mono);color:var(--vibe-window-fg)}
.ll-wall td small{display:block;margin-top:.2rem;font:400 .8rem var(--font-body);color:var(--vibe-muted-fg)}
.ll-wall td:nth-child(3){color:var(--vibe-chart-highlight)}
.ll-wall td:last-child{text-align:right;color:var(--vibe-action-fg)}
.ll-quiz{max-width:56rem;margin:2rem auto 3rem;display:grid;grid-template-columns:1fr 1fr;gap:1rem;padding:0 1rem}
.ll-quiz div{padding:1.2rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);line-height:1.6;font-size:.9rem;color:var(--vibe-muted-fg)}
.ll-quiz div:first-child{background:var(--vibe-quote-bg);color:var(--vibe-quote-text)}
.ll-quiz b{display:block;font:400 1.15rem var(--font-display);margin-bottom:.4rem;color:var(--vibe-chart-highlight)}
@media(max-width:620px){.ll-quiz{grid-template-columns:1fr}.ll-wall th:nth-child(3),.ll-wall td:nth-child(3){display:none}}
`,
  body: () => `
<header class="ll-sign"><div>THE LAMPLIGHTER<small>FREE HOUSE · EST. 1789 · WHITBY</small></div></header>
<p class="ll-sub">A low-ceilinged harbour pub where the beams are black with four centuries of pipe smoke and the cask ales are pulled slow.</p>
<section class="ll-wall">
  <table>
    <caption>On the handpumps tonight</caption>
    <tr><th>Cask</th><th>Brewer</th><th>ABV</th><th>Pint</th></tr>
    <tr><td>Harbour Black<small>Roasty mild with a treacle edge</small></td><td>Esk Valley</td><td>4.2%</td><td>£4.60</td></tr>
    <tr><td>Captain's Gold<small>Citrus bitter, light as the morning</small></td><td>Whitby Brewing</td><td>3.8%</td><td>£4.40</td></tr>
    <tr><td>Lamp Oil IPA<small>Resiny, bitter, slow to finish</small></td><td>Black Sheep</td><td>5.5%</td><td>£5.20</td></tr>
  </table>
</section>
<section class="ll-quiz"><div><b>Tuesday Quiz</b>Eight o'clock, teams of six, prizes paid in pork scratchings and bragging rights.</div><div><b>Fire's lit at four</b>Dogs welcome, boots wet, no screens — only the fish-and-chips at the bar and the tide outside.</div></section>`,
  div: () => `
<div class="lf-ll" data-lookfeel-div="dark-country-uk">
<style>
.lf-ll{padding:1rem;background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-ll-s{display:inline-block;padding:.5rem 1.2rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font:400 1.2rem var(--font-display);border:3px double var(--vibe-window-bg);outline:2px solid var(--vibe-action-fg)}
.lf-ll-w{margin-top:.9rem;padding:.8rem 1rem;background:var(--vibe-panel-bg);border:8px solid var(--vibe-border);font-family:var(--font-mono);font-size:.85rem}
.lf-ll-w div{display:flex;justify-content:space-between;padding:.35rem 0;border-bottom:1px dashed var(--vibe-border)}
.lf-ll-w em{font-style:normal;color:var(--vibe-action-fg)}
</style>
<span class="lf-ll-s">THE LAMPLIGHTER</span>
<div class="lf-ll-w"><div><span>Harbour Black</span><em>4.2%</em></div><div><span>Captain's Gold</span><em>3.8%</em></div><div><span>Lamp Oil IPA</span><em>5.5%</em></div></div>
</div>`,
};
