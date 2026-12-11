/** MS-DOS (Dark) — blue-screen dial-up BBS with door games and file areas. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "VT323&family=Fira+Code:wght@400;500",
  fontVars: `--font-display:"VT323","Courier New",monospace;--font-body:"Fira Code",ui-monospace,monospace;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:15px/1.5 var(--font-body)}
a{color:var(--vibe-interval-fg);text-decoration:none}
.bb{max-width:62rem;margin:0 auto;padding:1.5rem 1rem 3rem}
.bb-banner{font:clamp(1rem,3.4vw,1.9rem)/1 var(--font-display);white-space:pre;color:var(--vibe-action-fg);overflow:hidden;letter-spacing:.02em}
.bb-sub{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.5rem;margin:.6rem 0 1rem;padding:.3rem .6rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font-weight:500;font-size:.82rem}
.bb-main{display:grid;grid-template-columns:15rem 1fr;gap:1rem}
.bb-menu{border:2px solid var(--vibe-border);background:var(--vibe-surface-bg);padding:.8rem}
.bb-menu h2{margin:0 0 .6rem;font:1.4rem/1 var(--font-display);color:var(--vibe-interval-fg);text-transform:uppercase;letter-spacing:.1em;border-bottom:1px solid var(--vibe-border);padding-bottom:.4rem}
.bb-menu li{list-style:none;margin:.3rem 0}
.bb-menu ul{margin:0;padding:0}
.bb-menu b{display:inline-block;width:1.8rem;color:var(--vibe-action-fg)}
.bb-menu li:hover{background:var(--vibe-interval-bg)}
.bb-panel{border:2px double var(--vibe-border);background:var(--vibe-card-bg);padding:1rem 1.2rem}
.bb-panel h1{margin:0 0 .7rem;font:400 2.2rem/1 var(--font-display);color:var(--vibe-action-fg);letter-spacing:.04em}
.bb-motd{color:var(--vibe-quote-text);background:var(--vibe-quote-bg);border-left:4px solid var(--vibe-quote-glow);padding:.7rem .9rem;margin:.8rem 0}
.bb-tbl{width:100%;border-collapse:collapse;font-size:.84rem;margin-top:.8rem}
.bb-tbl th{text-align:left;color:var(--vibe-interval-fg);border-bottom:1px solid var(--vibe-border);padding:.3rem .4rem;font-weight:500}
.bb-tbl td{padding:.35rem .4rem;border-bottom:1px dotted var(--vibe-border);color:var(--vibe-window-fg)}
.bb-tbl td:last-child{text-align:right;color:var(--vibe-muted-fg)}
.bb-tbl .hot{color:var(--vibe-action-fg)}
.bb-who{margin-top:1rem;display:grid;grid-template-columns:repeat(3,1fr);gap:.6rem}
.bb-who div{padding:.6rem .7rem;border:1px solid var(--vibe-border);background:var(--vibe-prompt-bg);font-size:.8rem}
.bb-who strong{display:block;font:1.3rem/1 var(--font-display);color:var(--vibe-interval-fg)}
.bb-prompt{margin-top:1.2rem;font-size:.9rem}
.bb-prompt::after{content:"█";margin-left:.2rem;color:var(--vibe-action-fg);animation:bb-b 1s steps(1) infinite}
@keyframes bb-b{50%{opacity:0}}
@media(max-width:760px){.bb-main{grid-template-columns:1fr}.bb-who{grid-template-columns:1fr}}
`,
  body: () => `
<main class="bb">
  <div class="bb-banner" aria-label="Blue Harbor BBS">╔═╗ BLUE HARBOR BBS ╔═╗
╚═╝ node 1 of 2 ╚═╝</div>
  <div class="bb-sub"><span>2400 baud · 8N1 · ANSI</span><span>Sysop: Marguerite · 14 callers today</span><span>Time left: 58 min</span></div>
  <div class="bb-main">
    <nav class="bb-menu" aria-label="Main menu">
      <h2>Main Menu</h2>
      <ul>
        <li><b>[M]</b><a href="#msgs">Message bases</a></li>
        <li><b>[F]</b><a href="#files">File areas</a></li>
        <li><b>[D]</b><a href="#doors">Door games</a></li>
        <li><b>[C]</b><a href="#chat">Page the sysop</a></li>
        <li><b>[B]</b><a href="#bulletins">Bulletins</a></li>
        <li><b>[G]</b><a href="#bye">Goodbye</a></li>
      </ul>
    </nav>
    <section class="bb-panel">
      <h1>Welcome back, caller #4021</h1>
      <div class="bb-motd">Tonight: Trade Wars 2002 resets at midnight. Echomail from the Harbor Net hub arrives at 03:30. Please upload at least one file per week — the library is thin on .MOD tracker music.</div>
      <table class="bb-tbl" id="files">
        <thead><tr><th>File area</th><th>Files</th><th>New today</th></tr></thead>
        <tbody>
          <tr><td class="hot">Utilities &amp; archivers</td><td>212</td><td>3</td></tr>
          <tr><td>Tracker music (.MOD .S3M)</td><td>96</td><td>11</td></tr>
          <tr><td>ANSI art packs</td><td>58</td><td>2</td></tr>
          <tr><td>Shareware games</td><td>141</td><td>0</td></tr>
        </tbody>
      </table>
      <div class="bb-who" id="doors">
        <div><strong>Legend of the Red Dragon</strong>Turns left: 12</div>
        <div><strong>Usurper</strong>Ranked: #7 of 31</div>
        <div><strong>BRE Trading Post</strong>Open · 4 listings</div>
      </div>
      <p class="bb-prompt">Your choice, [M]essages [F]iles [D]oors [G]oodbye: </p>
    </section>
  </div>
</main>`,
  div: () => `
<div class="lf-bb" data-lookfeel-div="ms-dos">
<style>
.lf-bb{font:13px/1.5 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.8rem}
.lf-bb-h{font:1.5rem/1 var(--font-display);color:var(--vibe-action-fg);letter-spacing:.06em}
.lf-bb-s{margin:.5rem 0;padding:.25rem .55rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);display:flex;justify-content:space-between;font-size:.74rem}
.lf-bb-g{display:grid;grid-template-columns:9rem 1fr;gap:.6rem}
.lf-bb-m{border:2px solid var(--vibe-border);padding:.5rem .6rem;background:var(--vibe-surface-bg);font-size:.78rem}
.lf-bb-m b{color:var(--vibe-action-fg)}
.lf-bb-p{border:2px double var(--vibe-border);padding:.5rem .7rem;background:var(--vibe-card-bg);font-size:.78rem}
.lf-bb-p em{display:block;margin:.4rem 0;font-style:normal;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border-left:3px solid var(--vibe-quote-glow);padding:.3rem .5rem}
.lf-bb-p i{font-style:normal;color:var(--vibe-interval-fg)}
@media(max-width:560px){.lf-bb-g{grid-template-columns:1fr}}
</style>
  <div class="lf-bb-h">BLUE HARBOR BBS</div>
  <div class="lf-bb-s"><span>node 1 · 2400 baud</span><span>14 callers</span></div>
  <div class="lf-bb-g">
    <div class="lf-bb-m"><b>[M]</b> Messages<br><b>[F]</b> Files<br><b>[D]</b> Doors<br><b>[G]</b> Goodbye</div>
    <div class="lf-bb-p">Welcome back, caller #4021
      <em>Trade Wars resets at midnight. Please upload one .MOD this week.</em>
      <i>Tracker music</i> 96 files · <i>ANSI art</i> 58 files
    </div>
  </div>
</div>`,
};
