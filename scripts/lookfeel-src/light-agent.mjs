/** Agent (Light) — Halden & Pryce Advisory: a discreet advisory firm's dossier site with file index, case summary and clearance bar. */
export default {
  fonts: "IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Serif:wght@400;600&family=IBM+Plex+Mono:wght@400;500",
  fontVars: `--font-display:"IBM Plex Serif",Georgia,serif;--font-body:"IBM Plex Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.hp{display:grid;grid-template-columns:14rem minmax(0,1fr);min-height:100vh}
.hp-side{background:var(--vibe-panel-bg);border-right:1px solid var(--vibe-border);padding:1.6rem 1.2rem;display:flex;flex-direction:column;gap:1.6rem}
.hp-side b{font:600 1.15rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.hp-side b small{display:block;margin-top:.4rem;font:400 .64rem "IBM Plex Mono",monospace;letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.hp-side nav{display:flex;flex-direction:column}
.hp-side nav a{padding:.55rem 0;border-bottom:1px solid var(--vibe-border);font-size:.86rem;color:var(--vibe-interval-fg);text-decoration:none}
.hp-side nav a[aria-current]{font-weight:600;color:var(--vibe-chart-highlight)}
.hp-clear{margin-top:auto;padding:.7rem;border:1px solid var(--vibe-border);background:var(--vibe-card-bg);font:400 .7rem "IBM Plex Mono",monospace;color:var(--vibe-muted-fg)}
.hp-clear i{display:block;height:.3rem;margin-top:.5rem;background:linear-gradient(90deg,var(--vibe-action-fg) 70%,var(--vibe-border) 0)}
.hp-main{padding:2rem clamp(1.2rem,4vw,3.2rem)}
.hp-bar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.6rem;font:400 .72rem "IBM Plex Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--vibe-weekday-header);padding-bottom:.9rem;border-bottom:1px solid var(--vibe-chart-highlight)}
.hp-stamp{padding:.2rem .7rem;border:2px solid var(--vibe-action-fg);color:var(--vibe-action-fg);font-weight:500;transform:rotate(-2deg)}
.hp-main h1{margin:1.6rem 0 .6rem;max-width:20ch;font:600 clamp(2rem,4.6vw,3.2rem)/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.hp-lede{max-width:40rem;margin:0;font-size:1.05rem;line-height:1.7;color:var(--vibe-quote-text)}
.hp-sum{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;margin:2rem 0;background:var(--vibe-border);border:1px solid var(--vibe-border)}
.hp-sum div{padding:1rem 1.2rem;background:var(--vibe-card-bg)}
.hp-sum small{font:400 .66rem "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.hp-sum b{display:block;margin-top:.3rem;font:600 1.15rem var(--font-body);color:var(--vibe-chart-highlight)}
.hp-files h2{margin:0 0 .8rem;font:600 1.1rem var(--font-display)}
.hp-files table{width:100%;border-collapse:collapse;font-size:.88rem}
.hp-files th{padding:.5rem .6rem;text-align:left;font:500 .66rem "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-muted-fg);background:var(--vibe-quote-bg);border-bottom:2px solid var(--vibe-border)}
.hp-files td{padding:.7rem .6rem;border-bottom:1px solid var(--vibe-border)}
.hp-files td:first-child{font:500 .8rem "IBM Plex Mono",monospace;color:var(--vibe-action-fg)}
.hp-lvl{display:inline-block;padding:.05rem .5rem;border:1px solid var(--vibe-quote-glow);font:500 .68rem "IBM Plex Mono",monospace;color:var(--vibe-interval-fg);background:var(--vibe-interval-bg)}
.hp-foot{margin-top:2.4rem;padding-top:1rem;border-top:1px solid var(--vibe-border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;font:400 .72rem "IBM Plex Mono",monospace;color:var(--vibe-muted-fg)}
@media(max-width:820px){.hp{grid-template-columns:1fr}.hp-side{border-right:0;border-bottom:1px solid var(--vibe-border)}.hp-sum{grid-template-columns:1fr}}
`,
  body: () => `
<div class="hp">
  <aside class="hp-side">
    <b>Halden &amp; Pryce<small>Advisory · est. 1998</small></b>
    <nav aria-label="Primary"><a href="#brief" aria-current="page">Briefing</a><a href="#index">File index</a><a href="#practice">Practice areas</a><a href="#people">Principals</a><a href="#contact">Secure contact</a></nav>
    <div class="hp-clear">CLEARANCE · LEVEL B<i></i></div>
  </aside>
  <main class="hp-main" id="brief">
    <div class="hp-bar"><span>Dossier 26-0417 · Distribution: named recipients</span><span class="hp-stamp">Reviewed</span></div>
    <h1>Know the room before you walk into it</h1>
    <p class="hp-lede">We advise boards and ministries on counterparty risk, quiet due diligence and crisis posture. Our reports are short, sourced, and written to be acted on before the end of the day.</p>
    <div class="hp-sum"><div><small>Engagement</small><b>Cross-border acquisition</b></div><div><small>Window</small><b>11 days</b></div><div><small>Status</small><b>Cleared to proceed</b></div></div>
    <section class="hp-files" id="index">
      <h2>Recent file index</h2>
      <table><thead><tr><th>Ref</th><th>Matter</th><th>Region</th><th>Handling</th></tr></thead><tbody>
        <tr><td>HP-2204</td><td>Supplier integrity review</td><td>Nordics</td><td><span class="hp-lvl">RESTRICTED</span></td></tr>
        <tr><td>HP-2217</td><td>Board continuity plan</td><td>Gulf</td><td><span class="hp-lvl">CONFIDENTIAL</span></td></tr>
        <tr><td>HP-2231</td><td>Executive travel posture</td><td>Southeast Asia</td><td><span class="hp-lvl">RESTRICTED</span></td></tr>
      </tbody></table>
    </section>
    <footer class="hp-foot" id="contact"><span>Halden &amp; Pryce Advisory · Geneva · London · Singapore</span><span>PGP key · Legal · Careers</span></footer>
  </main>
</div>`,
  div: () => `
<div class="lf-hp" data-lookfeel-div="light-agent">
<style>
.lf-hp{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1rem 1.2rem}
.lf-hp-b{display:flex;justify-content:space-between;align-items:center;padding-bottom:.6rem;border-bottom:1px solid var(--vibe-chart-highlight);font:400 .64rem "IBM Plex Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.lf-hp-b span:last-child{padding:.1rem .5rem;border:2px solid var(--vibe-action-fg);color:var(--vibe-action-fg);transform:rotate(-2deg)}
.lf-hp h4{margin:.8rem 0 .5rem;font:600 1.35rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-hp-s{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--vibe-border);border:1px solid var(--vibe-border)}
.lf-hp-s div{padding:.6rem .7rem;background:var(--vibe-card-bg);font:400 .56rem "IBM Plex Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.lf-hp-s b{display:block;font:600 .8rem var(--font-body);letter-spacing:0;text-transform:none;color:var(--vibe-chart-highlight)}
</style>
  <div class="lf-hp-b"><span>Halden &amp; Pryce · Dossier 26-0417</span><span>Reviewed</span></div>
  <h4>Know the room before you walk into it</h4>
  <div class="lf-hp-s"><div>Engagement<b>Cross-border acquisition</b></div><div>Window<b>11 days</b></div><div>Status<b>Cleared</b></div></div>
</div>`,
};
