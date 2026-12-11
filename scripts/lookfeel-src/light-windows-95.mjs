/** Windows 95 (Light) — shareware download hub on a teal desktop. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Silkscreen:wght@400;700&family=Public+Sans:wght@400;500;600",
  fontVars: `--font-display:"Silkscreen","Public Sans",sans-serif;--font-body:"Public Sans",Tahoma,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:13px/1.45 var(--font-body)}
.sw{min-height:100vh;padding:1rem clamp(.6rem,3vw,2rem) 3.4rem}
.sw-win{max-width:62rem;margin:0 auto;background:var(--vibe-surface-bg);border:2px solid var(--vibe-prompt-bg);box-shadow:inset -1px -1px 0 var(--vibe-border),inset 1px 1px 0 var(--vibe-prompt-bg),3px 3px 0 var(--vibe-window-shadow)}
.sw-title{display:flex;justify-content:space-between;align-items:center;margin:2px;padding:3px 5px;background:var(--vibe-interval-fg);color:var(--vibe-prompt-bg);font:700 .78rem/1.2 var(--font-display);letter-spacing:.04em}
.sw-title i{display:inline-flex;gap:2px}
.sw-title i b{width:16px;height:14px;background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font:700 .7rem/14px var(--font-body);text-align:center;border:1px solid var(--vibe-border)}
.sw-menu{display:flex;gap:1rem;padding:.25rem .7rem;border-bottom:1px solid var(--vibe-border)}
.sw-menu a{color:var(--vibe-window-fg);text-decoration:none}
.sw-menu a u{text-decoration:underline}
.sw-head{display:grid;grid-template-columns:auto 1fr;gap:1.2rem;padding:1.2rem;align-items:center;background:var(--vibe-prompt-bg);border-bottom:2px solid var(--vibe-border);margin:0 2px}
.sw-logo{width:5rem;height:5rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);display:flex;align-items:center;justify-content:center;font:700 1.7rem var(--font-display);border:2px outset var(--vibe-surface-bg)}
.sw-head h1{margin:0;font:700 clamp(1.4rem,4vw,2.2rem)/1.05 var(--font-display);color:var(--vibe-interval-fg)}
.sw-head p{margin:.4rem 0 0;color:var(--vibe-muted-fg);max-width:34rem}
.sw-body{display:grid;grid-template-columns:13rem 1fr;gap:.7rem;padding:.7rem}
.sw-side{background:var(--vibe-card-bg);border:2px inset var(--vibe-surface-bg);padding:.5rem .6rem}
.sw-side h2{margin:.1rem 0 .4rem;font:700 .72rem var(--font-display);color:var(--vibe-interval-fg)}
.sw-side ul{list-style:none;margin:0;padding:0}
.sw-side li{padding:.15rem 0}
.sw-side li::before{content:"📁 "}
.sw-side a{color:var(--vibe-window-fg);text-decoration:none}
.sw-side a:hover{background:var(--vibe-interval-fg);color:var(--vibe-prompt-bg)}
.sw-list{background:var(--vibe-prompt-bg);border:2px inset var(--vibe-surface-bg)}
.sw-list table{width:100%;border-collapse:collapse}
.sw-list th{background:var(--vibe-surface-bg);text-align:left;padding:.3rem .5rem;border:1px solid var(--vibe-border);font-weight:600}
.sw-list td{padding:.4rem .5rem;border-bottom:1px solid var(--vibe-interval-bg)}
.sw-list tr:nth-child(2) td{background:var(--vibe-interval-fg);color:var(--vibe-prompt-bg)}
.sw-list td b{color:inherit}
.sw-btn{display:inline-block;padding:.2rem .9rem;background:var(--vibe-surface-bg);color:var(--vibe-window-fg);border:2px outset var(--vibe-prompt-bg);text-decoration:none;font-weight:500}
.sw-note{margin:0 .7rem .8rem;padding:.7rem .9rem;background:var(--vibe-quote-bg);border:1px solid var(--vibe-quote-glow);color:var(--vibe-quote-text);display:flex;gap:.8rem;align-items:flex-start}
.sw-note b{font:700 1.4rem var(--font-display);line-height:1}
.sw-status{display:flex;gap:2px;padding:2px;margin:0 2px 2px}
.sw-status span{flex:1;padding:2px 6px;border:1px solid var(--vibe-border);font-size:.75rem;color:var(--vibe-muted-fg)}
.sw-task{position:fixed;left:0;right:0;bottom:0;height:2rem;background:var(--vibe-surface-bg);border-top:2px solid var(--vibe-prompt-bg);display:flex;align-items:center;gap:.4rem;padding:0 .3rem}
.sw-task b{padding:.15rem .7rem;border:2px outset var(--vibe-prompt-bg);background:var(--vibe-surface-bg);font:700 .72rem var(--font-display)}
.sw-task span{margin-left:auto;padding:.15rem .6rem;border:1px inset var(--vibe-border);font-size:.75rem}
@media(max-width:700px){.sw-body{grid-template-columns:1fr}.sw-head{grid-template-columns:1fr}}
`,
  body: () => `
<main class="sw">
  <div class="sw-win">
    <div class="sw-title"><span>Shareware Depot - Netscape-ish Browser</span><i><b>_</b><b>□</b><b>×</b></i></div>
    <div class="sw-menu"><a href="#"><u>F</u>ile</a><a href="#"><u>E</u>dit</a><a href="#cats"><u>V</u>iew</a><a href="#"><u>G</u>o</a><a href="#"><u>H</u>elp</a></div>
    <header class="sw-head">
      <div class="sw-logo">SD</div>
      <div><h1>Shareware Depot</h1><p>Over 3,000 programs for your 486: screen savers, paint tools, text editors and one very serious clock. Try before you register — honour system, mostly.</p></div>
    </header>
    <div class="sw-body">
      <aside class="sw-side" id="cats"><h2>CATEGORIES</h2>
        <ul><li><a href="#">Games</a></li><li><a href="#">Utilities</a></li><li><a href="#">Screen savers</a></li><li><a href="#">Fonts &amp; clip art</a></li><li><a href="#">Internet</a></li></ul>
      </aside>
      <section class="sw-list">
        <table>
          <thead><tr><th>Program</th><th>Size</th><th>Reg.</th><th></th></tr></thead>
          <tbody>
            <tr><td><b>WinZip 6.0</b> — archive manager</td><td>412 KB</td><td>$29</td><td><a class="sw-btn" href="#">Download</a></td></tr>
            <tr><td><b>Doom95 Demo</b> — shareware episode</td><td>2.4 MB</td><td>Free</td><td><a class="sw-btn" href="#">Download</a></td></tr>
            <tr><td><b>FlyingToasters</b> — screen saver</td><td>188 KB</td><td>$12</td><td><a class="sw-btn" href="#">Download</a></td></tr>
            <tr><td><b>Paint Shop</b> — image editor</td><td>1.1 MB</td><td>$69</td><td><a class="sw-btn" href="#">Download</a></td></tr>
          </tbody>
        </table>
      </section>
    </div>
    <div class="sw-note"><b>!</b><div>Installing from a 3.5" floppy? Split archives are available — look for the .Z01 files in each listing.<br>Please do not redistribute registered copies. Our webmaster is watching. (He is a nice guy, though.)</div></div>
    <div class="sw-status"><span>Done</span><span>3,082 files online</span><span>Visitors: 004,217</span></div>
  </div>
  <div class="sw-task"><b>Start</b><b>Shareware Depot</b><span>11:42 AM</span></div>
</main>`,
  div: () => `
<div class="lf-sw" data-lookfeel-div="light-windows-95">
<style>
.lf-sw{font:12px/1.4 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.7rem}
.lf-sw-w{background:var(--vibe-surface-bg);border:2px solid var(--vibe-prompt-bg);box-shadow:inset -1px -1px 0 var(--vibe-border),2px 2px 0 var(--vibe-window-shadow)}
.lf-sw-t{margin:2px;padding:2px 5px;background:var(--vibe-interval-fg);color:var(--vibe-prompt-bg);font:700 .7rem var(--font-display);display:flex;justify-content:space-between}
.lf-sw-h{display:flex;gap:.7rem;align-items:center;padding:.7rem;background:var(--vibe-prompt-bg);margin:0 2px}
.lf-sw-h i{width:2.6rem;height:2.6rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);display:flex;align-items:center;justify-content:center;font:700 .95rem var(--font-display);font-style:normal;border:2px outset var(--vibe-surface-bg)}
.lf-sw-h b{display:block;font:700 1rem var(--font-display);color:var(--vibe-interval-fg)}
.lf-sw-l{margin:.5rem;background:var(--vibe-prompt-bg);border:2px inset var(--vibe-surface-bg)}
.lf-sw-l div{display:flex;justify-content:space-between;padding:.25rem .5rem;border-bottom:1px solid var(--vibe-interval-bg)}
.lf-sw-l div:first-child{background:var(--vibe-interval-fg);color:var(--vibe-prompt-bg)}
</style>
  <div class="lf-sw-w">
    <div class="lf-sw-t"><span>Shareware Depot</span><span>_ □ ×</span></div>
    <div class="lf-sw-h"><i>SD</i><div><b>Shareware Depot</b>3,000+ programs · try before you register</div></div>
    <div class="lf-sw-l"><div><span>WinZip 6.0</span><span>412 KB</span></div><div><span>Doom95 Demo</span><span>2.4 MB</span></div><div><span>FlyingToasters</span><span>188 KB</span></div></div>
  </div>
</div>`,
};
