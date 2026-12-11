/** Heir (Light) — Whitcombe Estate Library: a country-house catalogue with crest, shelf-mark index and family ledger. */
export default {
  fonts: "Cormorant+SC:wght@400;600&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Lato:wght@400;700",
  fontVars: `--font-display:"Cormorant SC","EB Garamond",Georgia,serif;--font-body:"EB Garamond",Georgia,serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-size:1.08rem}
.wl{max-width:62rem;margin:0 auto;padding:1.6rem clamp(1rem,4vw,2.4rem) 3rem}
.wl-frame{border:1px solid var(--vibe-action-fg);padding:.5rem}
.wl-in{border:3px double var(--vibe-action-fg);padding:clamp(1.2rem,4vw,2.8rem);background:var(--vibe-card-bg)}
.wl-head{display:grid;grid-template-columns:5rem 1fr 5rem;align-items:center;gap:1rem;text-align:center;padding-bottom:1.4rem;border-bottom:1px solid var(--vibe-border)}
.wl-crest{width:4.4rem;height:5.2rem;margin:auto;display:grid;place-items:center;clip-path:polygon(0 0,100% 0,100% 62%,50% 100%,0 62%);background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font:600 1.8rem var(--font-display)}
.wl-crest.g{background:var(--vibe-interval-fg)}
.wl-head h1{margin:0;font:600 clamp(1.8rem,4.6vw,3rem)/1.05 var(--font-display);letter-spacing:.08em;color:var(--vibe-chart-highlight)}
.wl-head p{margin:.4rem 0 0;font-style:italic;color:var(--vibe-muted-fg)}
.wl-nav{display:flex;justify-content:center;gap:2rem;padding:.9rem 0;border-bottom:1px solid var(--vibe-border);font:600 .84rem var(--font-display);letter-spacing:.2em;text-transform:uppercase}
.wl-nav a{color:var(--vibe-interval-fg);text-decoration:none}
.wl-nav a[aria-current]{color:var(--vibe-action-fg)}
.wl-feature{display:grid;grid-template-columns:1fr 1fr;gap:2rem;padding:2rem 0}
.wl-spine{display:flex;align-items:flex-end;gap:.25rem;height:15rem;padding:0 1rem;border-bottom:.8rem solid var(--vibe-chart-highlight);background:var(--vibe-panel-bg)}
.wl-spine i{flex:1;height:var(--h);background:var(--c);border:1px solid color-mix(in srgb,var(--vibe-prompt-bg) 30%,transparent);position:relative}
.wl-spine i::after{content:"";position:absolute;left:12%;right:12%;top:14%;height:.35rem;background:var(--vibe-quote-glow);opacity:.8}
.wl-text h2{margin:0 0 .5rem;font:600 1.5rem var(--font-display);letter-spacing:.06em;color:var(--vibe-action-fg)}
.wl-text p{margin:0 0 1rem;line-height:1.7;color:var(--vibe-quote-text)}
.wl-text p:first-of-type::first-letter{float:left;font:600 3.4rem/.8 var(--font-display);padding:.25rem .5rem 0 0;color:var(--vibe-action-fg)}
.wl-idx{margin-top:.6rem;border-top:3px double var(--vibe-border)}
.wl-idx h3{margin:1.2rem 0 .6rem;font:600 1.1rem var(--font-display);letter-spacing:.16em;text-transform:uppercase;color:var(--vibe-interval-fg)}
.wl-row{display:grid;grid-template-columns:6rem 1fr auto;gap:1rem;padding:.55rem 0;border-bottom:1px dotted var(--vibe-border);font-size:1rem}
.wl-row code{font:700 .78rem "Lato",sans-serif;letter-spacing:.1em;color:var(--vibe-action-fg)}
.wl-row em{font-style:italic;color:var(--vibe-muted-fg)}
.wl-foot{margin-top:1.6rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;font-size:.86rem;font-style:italic;color:var(--vibe-muted-fg)}
@media(max-width:760px){.wl-head{grid-template-columns:1fr}.wl-crest{display:none}.wl-feature{grid-template-columns:1fr}.wl-row{grid-template-columns:5rem 1fr}.wl-row em{display:none}}
`,
  body: () => `
<div class="wl"><div class="wl-frame"><div class="wl-in">
  <header class="wl-head"><div class="wl-crest">W</div><div><h1>The Whitcombe Library</h1><p>Wynfield Hall · catalogued for the family, 1788 to the present</p></div><div class="wl-crest g">W</div></header>
  <nav class="wl-nav" aria-label="Primary"><a href="#shelves" aria-current="page">The shelves</a><a href="#index">Index</a><a href="#ledger">Ledger</a><a href="#visit">Visiting</a></nav>
  <section class="wl-feature" id="shelves">
    <div class="wl-spine" aria-hidden="true"><i style="--h:80%;--c:var(--vibe-action-fg)"></i><i style="--h:94%;--c:var(--vibe-interval-fg)"></i><i style="--h:70%;--c:var(--vibe-chart-highlight)"></i><i style="--h:88%;--c:var(--vibe-action-fg)"></i><i style="--h:76%;--c:var(--vibe-interval-fg)"></i><i style="--h:98%;--c:var(--vibe-chart-highlight)"></i><i style="--h:84%;--c:var(--vibe-action-fg)"></i></div>
    <div class="wl-text"><h2>The Walnut Gallery</h2><p>On the first floor of the east wing, behind a door that sticks in damp weather, stand eleven hundred volumes bound in oxblood calf and bottle-green cloth, collected by five generations who agreed on nothing but books.</p><p>Visitors are asked to remove their gloves and to put things back exactly where they found them, which is to say, in the wrong place.</p></div>
  </section>
  <section class="wl-idx" id="index">
    <h3>Shelf-mark index</h3>
    <div class="wl-row"><code>W.I.14</code><span>Plans of the Park &amp; Gardens, 1791</span><em>folio, morocco</em></div>
    <div class="wl-row"><code>W.II.03</code><span>Letters from Sir Edmund, Naples</span><em>bound in vellum</em></div>
    <div class="wl-row"><code>W.IV.22</code><span>The Whitcombe Hunt Book</span><em>oxblood calf</em></div>
    <div class="wl-row"><code>W.VII.09</code><span>Household Ledger, 1846–1871</span><em>green cloth</em></div>
  </section>
  <footer class="wl-foot" id="ledger"><span>Wynfield Hall · open Thursdays by letter of introduction</span><span id="visit">Trustees · Conservation fund · Enquiries</span></footer>
</div></div></div>`,
  div: () => `
<div class="lf-wl" data-lookfeel-div="light-heir">
<style>
.lf-wl{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.8rem}
.lf-wl-f{border:1px solid var(--vibe-action-fg);padding:.3rem}
.lf-wl-i{border:3px double var(--vibe-action-fg);padding:.9rem 1rem;background:var(--vibe-card-bg)}
.lf-wl-h{text-align:center;padding-bottom:.6rem;border-bottom:1px solid var(--vibe-border)}
.lf-wl-h b{display:block;font:600 1.4rem var(--font-display);letter-spacing:.08em;color:var(--vibe-chart-highlight)}
.lf-wl-h span{font-size:.82rem;font-style:italic;color:var(--vibe-muted-fg)}
.lf-wl-r{display:grid;grid-template-columns:4.6rem 1fr;gap:.7rem;padding:.4rem 0;border-bottom:1px dotted var(--vibe-border);font-size:.9rem}
.lf-wl-r code{font:700 .68rem "Lato",sans-serif;letter-spacing:.1em;color:var(--vibe-action-fg);align-self:center}
</style>
  <div class="lf-wl-f"><div class="lf-wl-i">
    <div class="lf-wl-h"><b>The Whitcombe Library</b><span>Wynfield Hall · catalogued 1788 to the present</span></div>
    <div class="lf-wl-r"><code>W.I.14</code><span>Plans of the Park &amp; Gardens, 1791</span></div>
    <div class="lf-wl-r"><code>W.IV.22</code><span>The Whitcombe Hunt Book</span></div>
    <div class="lf-wl-r"><code>W.VII.09</code><span>Household Ledger, 1846–1871</span></div>
  </div></div>
</div>`,
};
