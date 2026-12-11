/** Canada (Light) — Cedar & Cairn: canoe-route outfitters with sticky trail index. */
export default {
  fonts: "Newsreader:ital,wght@0,400;0,600;1,400&family=IBM+Plex+Mono:wght@400;500",
  fontVars: `--font-display:"Newsreader",Georgia,serif;--font-body:"IBM Plex Mono",ui-monospace,monospace;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-size:14px}
.cc{display:grid;grid-template-columns:15rem 1fr;min-height:100vh}
.cc-side{position:sticky;top:0;height:100vh;padding:2rem 1.4rem;border-right:1px solid var(--vibe-border);background:var(--vibe-panel-bg);display:flex;flex-direction:column;gap:1.6rem}
.cc-logo{font:600 1.7rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.cc-logo small{display:block;margin-top:.4rem;font:400 .62rem var(--font-body);letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-action-fg)}
.cc-side ol{list-style:none;margin:0;padding:0;font-size:.78rem}
.cc-side li{padding:.55rem 0;border-bottom:1px dotted var(--vibe-border);display:flex;justify-content:space-between;color:var(--vibe-muted-fg)}
.cc-side li:first-child{color:var(--vibe-action-fg)}
.cc-topo{margin-top:auto;height:7rem;border:1px solid var(--vibe-border);background:repeating-radial-gradient(ellipse at 30% 60%,transparent 0 .6rem,var(--vibe-border) .6rem calc(.6rem + 1px))}
.cc-main{padding:3rem clamp(1.2rem,5vw,4rem)}
.cc-main h1{margin:0;font:400 clamp(2.4rem,6vw,4.4rem)/1 var(--font-display);max-width:14ch;color:var(--vibe-chart-highlight)}
.cc-main h1 em{color:var(--vibe-action-fg)}
.cc-lede{max-width:34rem;margin:1.2rem 0 2.4rem;line-height:1.8;color:var(--vibe-muted-fg)}
.cc-route{display:grid;grid-template-columns:5rem 1fr;gap:0 1.5rem;position:relative}
.cc-route::before{content:"";position:absolute;left:5.5rem;top:.5rem;bottom:.5rem;border-left:2px dashed var(--vibe-border)}
.cc-route dt{font:600 1rem var(--font-display);text-align:right;padding-top:.15rem;color:var(--vibe-action-fg)}
.cc-route dd{margin:0 0 1.8rem 1.5rem;padding:1rem 1.2rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.cc-route dd b{display:block;font:600 1.25rem var(--font-display);margin-bottom:.35rem;color:var(--vibe-window-fg)}
.cc-route dd span{line-height:1.65;color:var(--vibe-muted-fg);font-size:.82rem}
.cc-gear{margin-top:1rem;padding:1.2rem 1.4rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:italic 400 1.2rem/1.5 var(--font-display)}
@media(max-width:760px){.cc{grid-template-columns:1fr}.cc-side{position:static;height:auto;border-right:0;border-bottom:1px solid var(--vibe-border)}.cc-topo{display:none}}
`,
  body: () => `
<div class="cc">
  <aside class="cc-side">
    <div class="cc-logo">Cedar &amp; Cairn<small>canoe outfitters · Algonquin</small></div>
    <ol><li><span>01 Put-in</span><span>km 0</span></li><li><span>02 Burnt Island</span><span>km 6</span></li><li><span>03 Long portage</span><span>km 11</span></li><li><span>04 Loon Bay camp</span><span>km 17</span></li></ol>
    <div class="cc-topo"></div>
  </aside>
  <main class="cc-main">
    <h1>Four days, one <em>paddle</em>, no signal.</h1>
    <p class="cc-lede">We rent cedar-strip canoes, pack barley and bannock mix, and mark every portage by hand on waterproof maps. You bring the stillness; the lake lends the rest.</p>
    <dl class="cc-route">
      <dt>Day 1</dt><dd><b>Put-in at Canoe Lake</b><span>Fog lifts around nine. Loon calls are included. Pack one dry bag per paddler.</span></dd>
      <dt>Day 2</dt><dd><b>Burnt Island & the red pines</b><span>Windbound mornings are for tea on flat granite. Beavers keep their own hours.</span></dd>
      <dt>Day 3</dt><dd><b>The 1,400 m portage</b><span>Canoe on shoulders, cairns every hundred paces. Maple syrup in the thermos.</span></dd>
      <dt>Day 4</dt><dd><b>Loon Bay, last fire</b><span>Stars first, then the northern lights if the sky is generous.</span></dd>
    </dl>
    <div class="cc-gear">“Leave the site better than the map said.” — field rule no. 1</div>
  </main>
</div>`,
  div: () => `
<div class="lf-cc" data-lookfeel-div="country-canada">
<style>
.lf-cc{display:grid;grid-template-columns:9rem 1fr;font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-size:12px}
.lf-cc aside{padding:1rem;background:var(--vibe-panel-bg);border-right:1px solid var(--vibe-border)}
.lf-cc aside b{font:600 1.2rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-cc aside small{display:block;margin-top:.4rem;font-size:.58rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-cc div{padding:1rem 1.2rem}
.lf-cc h4{margin:0 0 .4rem;font:400 1.5rem/1.05 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-cc p{margin:0;color:var(--vibe-muted-fg);line-height:1.6}
.lf-cc p+p{margin-top:.5rem;padding-left:.7rem;border-left:2px dashed var(--vibe-action-fg)}
@media(max-width:520px){.lf-cc{grid-template-columns:1fr}}
</style>
<aside><b>Cedar &amp; Cairn</b><small>canoe outfitters</small></aside>
<div><h4>Four days, one paddle</h4><p>Cedar-strip canoes, hand-marked portages, no signal.</p><p>Day 3 · the 1,400 m portage</p></div>
</div>`,
};
