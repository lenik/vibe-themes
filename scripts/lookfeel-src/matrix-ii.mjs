/** Matrix II — hovercraft operator terminal portal (signal relay). */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Share+Tech+Mono&family=Rajdhani:wght@500;600;700",
  fontVars: `--font-display:"Rajdhani","Share Tech Mono",sans-serif;--font-body:"Share Tech Mono",ui-monospace,monospace;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:14px/1.6 var(--font-body);overflow-x:hidden}
.mx{position:relative;min-height:100vh;padding:1.2rem clamp(1rem,3vw,2.4rem) 2.4rem}
.mx-rain{position:absolute;inset:0;pointer-events:none;opacity:.28;background:repeating-linear-gradient(90deg,transparent 0 22px,var(--vibe-border) 22px 23px),linear-gradient(180deg,transparent,var(--vibe-window-bg) 85%);mask-image:repeating-linear-gradient(180deg,var(--vibe-window-fg) 0 8px,transparent 8px 14px)}
.mx>*{position:relative}
.mx-top{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding-bottom:.8rem;border-bottom:1px solid var(--vibe-border)}
.mx-logo{font:700 1.6rem/1 var(--font-display);letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg);text-shadow:0 0 12px var(--vibe-quote-glow)}
.mx-logo small{display:block;margin-top:.3rem;font:400 .66rem/1 var(--font-body);letter-spacing:.24em;color:var(--vibe-muted-fg)}
.mx-nav{display:flex;gap:1.3rem;flex-wrap:wrap;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase}
.mx-nav a{color:var(--vibe-muted-fg);text-decoration:none}
.mx-nav a:first-child{color:var(--vibe-action-fg)}
.mx-hero{display:grid;grid-template-columns:1.2fr .8fr;gap:2rem;padding:3rem 0 2rem;align-items:center}
.mx-hero h1{margin:0;font:700 clamp(2.6rem,7vw,5.2rem)/.95 var(--font-display);letter-spacing:.04em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.mx-hero h1 em{font-style:normal;color:var(--vibe-action-fg)}
.mx-hero p{margin:1rem 0 0;max-width:30rem;color:var(--vibe-muted-fg)}
.mx-pills{display:grid;gap:.8rem}
.mx-pill{display:block;padding:1.1rem 1.2rem;border:1px solid var(--vibe-border);background:var(--vibe-card-bg);text-decoration:none;color:var(--vibe-window-fg);border-radius:2px}
.mx-pill strong{display:block;font:700 1.2rem/1 var(--font-display);letter-spacing:.2em;text-transform:uppercase}
.mx-pill span{display:block;margin-top:.4rem;font-size:.8rem;color:var(--vibe-muted-fg)}
.mx-pill.go{border-color:var(--vibe-action-fg);box-shadow:0 0 18px var(--vibe-quote-glow) inset}
.mx-pill.go strong{color:var(--vibe-action-fg)}
.mx-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-top:1rem}
.mx-chan{padding:1rem 1.1rem;background:var(--vibe-quote-bg);border:1px solid var(--vibe-border)}
.mx-chan h3{margin:0 0 .5rem;font:700 .9rem/1 var(--font-display);letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-action-fg)}
.mx-chan code{display:block;color:var(--vibe-quote-text);font-size:.78rem;word-break:break-all;opacity:.92}
.mx-chan p{margin:.6rem 0 0;font-size:.82rem;color:var(--vibe-muted-fg)}
.mx-tick{margin-top:1.6rem;padding:.55rem .9rem;border:1px solid var(--vibe-border);background:var(--vibe-prompt-bg);display:flex;gap:2rem;overflow:hidden;white-space:nowrap;font-size:.78rem;color:var(--vibe-interval-fg)}
.mx-tick b{color:var(--vibe-action-fg)}
@media(max-width:780px){.mx-hero,.mx-grid{grid-template-columns:1fr}}
`,
  body: () => `
<main class="mx">
  <div class="mx-rain" aria-hidden="true"></div>
  <header class="mx-top">
    <div class="mx-logo">Zion Relay<small>operator uplink · hovercraft net</small></div>
    <nav class="mx-nav" aria-label="Primary"><a href="#">Uplink</a><a href="#channels">Channels</a><a href="#crew">Crew</a><a href="#exit">Exits</a></nav>
  </header>
  <section class="mx-hero">
    <div>
      <h1>Wake up.<br><em>The line</em> is open.</h1>
      <p>Public relay for ship operators: exit schedules, safe hardlines, and a live board of who is jacked in tonight. No handles stored. No traces kept — mostly.</p>
    </div>
    <div class="mx-pills">
      <a class="mx-pill go" href="#channels"><strong>Take the signal</strong><span>Open the operator board and see tonight's exits.</span></a>
      <a class="mx-pill" href="#crew"><strong>Stay on deck</strong><span>Read crew notices; nothing will be asked of you.</span></a>
    </div>
  </section>
  <section class="mx-grid" id="channels">
    <article class="mx-chan"><h3>Hardline 07</h3><code>0x4E65 · 0x6F63 · 0x6C6F</code><p>Payphone, Wells &amp; 5th. Exit window opens 03:12. Bring no mirrors.</p></article>
    <article class="mx-chan"><h3>Crew Notice</h3><code>NEB//BRIDGE//LOG</code><p>Loading dock recalibrated. Two new residents need their first meal — noodles, not nutrient paste.</p></article>
    <article class="mx-chan"><h3>Oracle Desk</h3><code>kitchen.open = true</code><p>Cookies by appointment. She already knows what you'll ask, and what you'll do about it.</p></article>
  </section>
  <div class="mx-tick" id="crew"><span><b>ONLINE</b> 14 operators</span><span><b>SENTINEL</b> 2 sectors, quiet</span><span><b>EMP</b> charged</span><span><b>NEXT EXIT</b> 03:12</span></div>
</main>`,
  div: () => `
<div class="lf-mx" data-lookfeel-div="matrix-ii">
<style>
.lf-mx{font:13px/1.55 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.9rem 1rem}
.lf-mx-top{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid var(--vibe-border);padding-bottom:.5rem}
.lf-mx-top b{font:700 1.2rem/1 var(--font-display);letter-spacing:.28em;text-transform:uppercase;color:var(--vibe-action-fg);text-shadow:0 0 10px var(--vibe-quote-glow)}
.lf-mx-top span{font-size:.64rem;letter-spacing:.2em;color:var(--vibe-muted-fg)}
.lf-mx-row{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin-top:.7rem}
.lf-mx-p{border:1px solid var(--vibe-border);background:var(--vibe-card-bg);padding:.65rem .75rem}
.lf-mx-p.go{border-color:var(--vibe-action-fg)}
.lf-mx-p strong{display:block;font:700 .95rem/1 var(--font-display);letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-mx-p span{font-size:.72rem;color:var(--vibe-muted-fg)}
.lf-mx-t{margin-top:.7rem;padding:.35rem .6rem;background:var(--vibe-prompt-bg);border:1px solid var(--vibe-border);color:var(--vibe-interval-fg);font-size:.7rem}
@media(max-width:520px){.lf-mx-row{grid-template-columns:1fr}}
</style>
  <div class="lf-mx-top"><b>Zion Relay</b><span>operator uplink</span></div>
  <div class="lf-mx-row">
    <div class="lf-mx-p go"><strong>Take the signal</strong><span>Tonight's exits · Hardline 07 at 03:12</span></div>
    <div class="lf-mx-p"><strong>Stay on deck</strong><span>Crew notices, no questions asked</span></div>
  </div>
  <div class="lf-mx-t">ONLINE 14 · SENTINEL quiet · NEXT EXIT 03:12</div>
</div>`,
};
