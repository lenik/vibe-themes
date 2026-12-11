/** USA (Dark) — The Late Set: basement jazz-club listings, poster-stack layout. */
export default {
  fonts: "Abril+Fatface&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&family=Special+Elite",
  fontVars: `--font-display:"Abril Fatface",Georgia,serif;--font-body:"DM Sans",system-ui,sans-serif;--font-type:"Special Elite",ui-monospace,monospace;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.ls-wrap{max-width:62rem;margin:0 auto;padding:2.5rem 1.2rem 3rem}
.ls-mast{display:flex;align-items:flex-end;justify-content:space-between;gap:1rem;border-bottom:1px solid var(--vibe-border);padding-bottom:1.4rem}
.ls-mast h1{margin:0;font:400 clamp(3.4rem,12vw,8rem)/.8 var(--font-display);color:var(--vibe-chart-highlight);transform:rotate(-2deg);transform-origin:left bottom}
.ls-mast p{margin:0;max-width:15rem;font:400 .82rem/1.6 var(--font-type);color:var(--vibe-muted-fg);text-align:right}
.ls-bill{display:grid;grid-template-columns:repeat(6,1fr);gap:1rem;margin-top:2rem}
.ls-poster{padding:1.4rem 1.2rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);position:relative}
.ls-poster:nth-child(1){grid-column:span 3;background:var(--vibe-action-fg);color:var(--vibe-window-bg)}
.ls-poster:nth-child(2){grid-column:span 3;transform:translateY(1.4rem)}
.ls-poster:nth-child(3),.ls-poster:nth-child(4),.ls-poster:nth-child(5){grid-column:span 2}
.ls-poster:nth-child(3){background:var(--vibe-quote-bg);color:var(--vibe-quote-text)}
.ls-poster:nth-child(4){margin-top:1.4rem}
.ls-poster small{font:400 .72rem var(--font-type);letter-spacing:.2em;text-transform:uppercase;opacity:.85}
.ls-poster h2{margin:.5rem 0 .3rem;font:400 clamp(1.6rem,3.5vw,2.6rem)/1 var(--font-display)}
.ls-poster:nth-child(n+4) h2{font-size:1.6rem}
.ls-poster p{margin:.4rem 0 0;font-size:.85rem;line-height:1.6;opacity:.85}
.ls-poster b{position:absolute;right:1rem;top:1rem;font:400 1.4rem var(--font-type);color:var(--vibe-chart-highlight)}
.ls-poster:nth-child(1) b{color:var(--vibe-window-bg)}
.ls-door{margin-top:3.6rem;padding:1.2rem 1.4rem;border:1px dashed var(--vibe-action-fg);display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;font:400 .85rem var(--font-type);color:var(--vibe-muted-fg)}
.ls-door b{color:var(--vibe-chart-highlight)}
@media(max-width:720px){.ls-bill{grid-template-columns:1fr}.ls-poster{grid-column:auto!important;transform:none!important;margin-top:0!important}.ls-mast{flex-direction:column;align-items:flex-start}.ls-mast p{text-align:left}}
`,
  body: () => `
<main class="ls-wrap">
  <header class="ls-mast"><h1>The Late Set</h1><p>Minetta Lane, basement. Two shows nightly, one drink minimum, no phones past the doorman.</p></header>
  <section class="ls-bill">
    <article class="ls-poster"><b>FRI</b><small>11:30 pm · sold out most weeks</small><h2>Odessa Rowe Quartet</h2><p>Hard-bop piano and a standard played slower than it was ever meant to be.</p></article>
    <article class="ls-poster"><b>SAT</b><small>10:00 pm</small><h2>Marcus Tillery &amp; the Midnight Ten</h2><p>Big-band horns in a room built for a trio. Bring earplugs and a date.</p></article>
    <article class="ls-poster"><b>SUN</b><small>9:00 pm</small><h2>Open Mic Blues</h2><p>Anyone with a guitar and a story gets three songs.</p></article>
    <article class="ls-poster"><b>MON</b><small>8:30 pm</small><h2>Vinyl Night</h2><p>A regular brings a crate of Blue Note pressings.</p></article>
    <article class="ls-poster"><b>TUE</b><small>10:30 pm</small><h2>Jam, after hours</h2><p>The house band plays until the last cat leaves.</p></article>
  </section>
  <div class="ls-door"><span><b>Doors</b> 8:30 pm</span><span><b>Cover</b> $20 · students $10</span><span><b>Dress</b> whatever, but listen</span></div>
</main>`,
  div: () => `
<div class="lf-ls2" data-lookfeel-div="dark-country-usa">
<style>
.lf-ls2{padding:1.1rem 1rem;background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-ls2 h4{margin:0 0 .8rem;font:400 2.8rem/.85 var(--font-display);color:var(--vibe-chart-highlight);transform:rotate(-2deg);transform-origin:left bottom}
.lf-ls2-b{display:grid;grid-template-columns:1.2fr 1fr;gap:.5rem}
.lf-ls2-b div{padding:.8rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);font-size:.74rem;color:var(--vibe-muted-fg)}
.lf-ls2-b div:first-child{background:var(--vibe-action-fg);color:var(--vibe-window-bg)}
.lf-ls2-b b{display:block;font:400 1.15rem/1.05 var(--font-display)}
</style>
<h4>The Late Set</h4>
<div class="lf-ls2-b"><div><b>Odessa Rowe Quartet</b>Fri 11:30 pm</div><div><b>Midnight Ten</b>Sat 10:00 pm</div></div>
</div>`,
};
