/** Indonesia (Light) — Batik Tulis Kauman: Yogyakarta wax-resist studio, process-stage diptych. */
export default {
  fonts: "Cinzel:wght@400;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;700",
  fontVars: `--font-display:"Cinzel",Georgia,serif;--font-body:"Plus Jakarta Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.bt{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);min-height:100vh}
.bt-cloth{position:relative;padding:3rem 2rem;display:flex;flex-direction:column;justify-content:space-between;color:var(--vibe-window-bg);background:
  radial-gradient(circle at 50% 50%,transparent 0 .35rem,color-mix(in srgb,var(--vibe-window-bg) 25%,transparent) .35rem .5rem,transparent .5rem) 0 0/2.4rem 2.4rem,
  radial-gradient(circle at 0 0,transparent 0 .35rem,color-mix(in srgb,var(--vibe-window-bg) 25%,transparent) .35rem .5rem,transparent .5rem) 0 0/2.4rem 2.4rem,
  var(--vibe-action-fg)}
.bt-cloth small{font-size:.68rem;letter-spacing:.35em;text-transform:uppercase}
.bt-cloth h1{margin:.8rem 0 0;font:700 clamp(2.4rem,5vw,3.8rem)/1.1 var(--font-display);padding:1rem 1.2rem;background:var(--vibe-window-bg);color:var(--vibe-chart-highlight)}
.bt-cloth p{margin:0;padding:1rem 1.2rem;max-width:22rem;background:var(--vibe-window-bg);color:var(--vibe-muted-fg);line-height:1.75;font-size:.9rem}
.bt-flow{padding:3rem clamp(1.4rem,5vw,4rem)}
.bt-flow h2{margin:0 0 2rem;font:600 .8rem var(--font-display);letter-spacing:.4em;text-transform:uppercase;color:var(--vibe-action-fg)}
.bt-st{position:relative;padding:0 0 2rem 2.6rem;border-left:2px solid var(--vibe-border);margin-left:.8rem}
.bt-st::before{content:"";position:absolute;left:-.62rem;top:.2rem;width:1.1rem;height:1.1rem;transform:rotate(45deg);background:var(--vibe-action-fg);border:2px solid var(--vibe-window-bg)}
.bt-st:nth-child(3)::before{background:var(--vibe-interval-fg)}.bt-st:nth-child(4)::before{background:var(--vibe-weekday-header)}.bt-st:nth-child(5)::before{background:var(--vibe-chart-highlight)}
.bt-st b{display:block;font:600 1.3rem var(--font-display);color:var(--vibe-window-fg)}
.bt-st em{display:block;margin:.2rem 0 .5rem;font-size:.72rem;letter-spacing:.15em;text-transform:uppercase;font-style:normal;color:var(--vibe-action-fg)}
.bt-st p{margin:0;font-size:.92rem;line-height:1.85;color:var(--vibe-muted-fg)}
.bt-motif{margin-top:.5rem;padding:1.3rem 1.5rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:400 1rem/1.8 var(--font-body)}
.bt-motif b{font-family:var(--font-display);color:var(--vibe-chart-highlight)}
@media(max-width:800px){.bt{grid-template-columns:1fr}.bt-cloth{min-height:22rem}}
`,
  body: () => `
<div class="bt">
  <aside class="bt-cloth"><div><small>Kauman · Yogyakarta · sejak 1952</small><h1>Batik Tulis<br>Kauman</h1></div><p>Setiap garis lilin ditulis dengan canting; setiap kain membutuhkan sebulan dan kesabaran seorang ibu. No two cloths here are ever the same.</p></aside>
  <main class="bt-flow">
    <h2>Dari lilin ke warna</h2>
    <div class="bt-st"><b>Nyanting</b><em>step 1 · wax writing</em><p>Hot wax flows from a copper canting. A hand-drawn kawung or parang motif holds the first colour out of the cloth.</p></div>
    <div class="bt-st"><b>Nyolet</b><em>step 2 · first dye</em><p>Indigo vat, three dips, each overnight. The wax stays white; the rest drinks colour.</p></div>
    <div class="bt-st"><b>Nglorod</b><em>step 3 · boil off</em><p>The wax melts away in a boiling bath, and the pattern appears — pale, exact, a little irregular on purpose.</p></div>
    <div class="bt-st"><b>Njemur</b><em>step 4 · shade-dry</em><p>Hung in the courtyard in soft light. A cloth is never dried in the sun; it would fade its memory.</p></div>
    <div class="bt-motif"><b>Parang</b> — diagonal blades of a sword-wave, once reserved for the royal court. Today anyone may wear it, but few can resist standing straighter.</div>
  </main>
</div>`,
  div: () => `
<div class="lf-bt" data-lookfeel-div="country-indonesia">
<style>
.lf-bt{display:grid;grid-template-columns:1fr 1.3fr;background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-bt-c{padding:1.2rem 1rem;display:flex;align-items:flex-end;background:radial-gradient(circle at 50% 50%,transparent 0 .25rem,color-mix(in srgb,var(--vibe-window-bg) 25%,transparent) .25rem .35rem,transparent .35rem) 0 0/1.6rem 1.6rem,var(--vibe-action-fg)}
.lf-bt-c b{padding:.6rem .8rem;background:var(--vibe-window-bg);font:700 1.3rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-bt-f{padding:1.1rem 1.2rem;font-size:.78rem;color:var(--vibe-muted-fg)}
.lf-bt-f div{padding:.45rem 0 .45rem 1.3rem;border-left:2px solid var(--vibe-border);position:relative}
.lf-bt-f div::before{content:"";position:absolute;left:-.4rem;top:.7rem;width:.7rem;height:.7rem;transform:rotate(45deg);background:var(--vibe-action-fg)}
.lf-bt-f strong{font:600 .95rem var(--font-display);color:var(--vibe-window-fg)}
@media(max-width:520px){.lf-bt{grid-template-columns:1fr}.lf-bt-c{min-height:6rem}}
</style>
<div class="lf-bt-c"><b>Batik Tulis Kauman</b></div>
<div class="lf-bt-f"><div><strong>Nyanting</strong> · wax writing</div><div><strong>Nyolet</strong> · first dye</div><div><strong>Nglorod</strong> · boil off</div></div>
</div>`,
};
