/** Windows 95 (Dark) — midnight desktop theme-pack showroom with Start menu. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Pixelify+Sans:wght@400;600&family=Source+Sans+3:wght@400;600",
  fontVars: `--font-display:"Pixelify Sans","Source Sans 3",sans-serif;--font-body:"Source Sans 3",Tahoma,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:14px/1.45 var(--font-body)}
.dk{min-height:100vh;display:grid;grid-template-rows:1fr auto;background:radial-gradient(circle at 20% 10%,var(--vibe-interval-bg),transparent 50%),var(--vibe-window-bg)}
.dk-desk{padding:1.4rem clamp(1rem,3vw,2.4rem);display:grid;grid-template-columns:5.5rem 1fr 16rem;gap:1.4rem;align-items:start}
.dk-icons{display:grid;gap:1.1rem}
.dk-ic{display:flex;flex-direction:column;align-items:center;gap:.3rem;text-align:center;font-size:.78rem;color:var(--vibe-window-fg);text-decoration:none}
.dk-ic i{width:2.6rem;height:2.6rem;display:flex;align-items:center;justify-content:center;font:600 1.2rem var(--font-display);font-style:normal;background:var(--vibe-card-bg);border:2px outset var(--vibe-muted-fg);color:var(--vibe-action-fg)}
.dk-win{background:var(--vibe-card-bg);border:2px solid var(--vibe-muted-fg);box-shadow:4px 4px 0 var(--vibe-window-shadow)}
.dk-bar{padding:.25rem .5rem;background:linear-gradient(90deg,var(--vibe-interval-bg),var(--vibe-action-fg));color:var(--vibe-window-bg);font:600 .85rem var(--font-display);display:flex;justify-content:space-between}
.dk-pad{padding:1.4rem 1.5rem}
.dk-pad h1{margin:0;font:600 clamp(1.8rem,4.6vw,3rem)/1.02 var(--font-display);color:var(--vibe-chart-highlight)}
.dk-pad p{margin:.8rem 0 0;max-width:34rem;color:var(--vibe-muted-fg)}
.dk-prev{display:grid;grid-template-columns:repeat(3,1fr);gap:.7rem;margin-top:1.2rem}
.dk-th{aspect-ratio:4/3;border:2px inset var(--vibe-muted-fg);display:flex;align-items:flex-end;padding:.35rem;font:600 .72rem var(--font-display);color:var(--vibe-window-fg)}
.dk-th.a{background:linear-gradient(135deg,var(--vibe-window-bg),var(--vibe-interval-bg) 60%,var(--vibe-action-fg))}
.dk-th.b{background:linear-gradient(135deg,var(--vibe-surface-bg),var(--vibe-quote-bg) 55%,var(--vibe-quote-glow))}
.dk-th.c{background:repeating-linear-gradient(0deg,var(--vibe-prompt-bg) 0 6px,var(--vibe-surface-bg) 6px 12px)}
.dk-btns{display:flex;gap:.6rem;margin-top:1.2rem}
.dk-btn{padding:.3rem 1.1rem;background:var(--vibe-prompt-bg);border:2px outset var(--vibe-muted-fg);color:var(--vibe-window-fg);text-decoration:none;font-weight:600}
.dk-btn.d{outline:1px dotted var(--vibe-action-fg);outline-offset:-5px}
.dk-dlg{background:var(--vibe-prompt-bg);border:2px solid var(--vibe-muted-fg);box-shadow:4px 4px 0 var(--vibe-window-shadow)}
.dk-dlg .dk-bar{background:var(--vibe-interval-bg);color:var(--vibe-interval-fg)}
.dk-dlg div.in{padding:1rem;display:flex;gap:.8rem;font-size:.9rem}
.dk-dlg div.in b{font:600 1.8rem var(--font-display);color:var(--vibe-quote-glow);line-height:1}
.dk-task{display:flex;gap:.4rem;align-items:center;padding:.25rem .4rem;background:var(--vibe-card-bg);border-top:2px solid var(--vibe-muted-fg);position:relative}
.dk-task a{padding:.2rem .8rem;border:2px outset var(--vibe-muted-fg);color:var(--vibe-window-fg);text-decoration:none;font:600 .8rem var(--font-display);background:var(--vibe-prompt-bg)}
.dk-task .clk{margin-left:auto;padding:.2rem .7rem;border:1px inset var(--vibe-muted-fg);font-size:.78rem}
.dk-start{position:absolute;left:.4rem;bottom:2.4rem;width:11rem;background:var(--vibe-prompt-bg);border:2px solid var(--vibe-muted-fg);display:grid;grid-template-columns:1.6rem 1fr;box-shadow:3px 3px 0 var(--vibe-window-shadow)}
.dk-start span{writing-mode:vertical-rl;transform:rotate(180deg);background:var(--vibe-action-fg);color:var(--vibe-window-bg);font:600 .9rem var(--font-display);text-align:center;padding:.4rem 0}
.dk-start ul{margin:0;padding:.25rem 0;list-style:none}
.dk-start li{padding:.3rem .7rem;font-size:.85rem}
.dk-start li:hover{background:var(--vibe-action-fg);color:var(--vibe-window-bg)}
@media(max-width:860px){.dk-desk{grid-template-columns:1fr}.dk-icons{grid-template-columns:repeat(4,1fr)}.dk-start{display:none}}
`,
  body: () => `
<main class="dk">
  <div class="dk-desk">
    <nav class="dk-icons" aria-label="Desktop">
      <a class="dk-ic" href="#"><i>PC</i>My Showroom</a>
      <a class="dk-ic" href="#"><i>♪</i>Sound Schemes</a>
      <a class="dk-ic" href="#"><i>▣</i>Wallpapers</a>
      <a class="dk-ic" href="#"><i>✉</i>Inbox</a>
    </nav>
    <section class="dk-win">
      <div class="dk-bar"><span>PLUS! Midnight Pack — Preview</span><span>_ □ ×</span></div>
      <div class="dk-pad">
        <h1>The Midnight Desktop Pack</h1>
        <p>Dark wallpapers, a deep-navy colour scheme, quiet system sounds and a cursor set that blinks like a sleeping server. Applies in one click — Display Properties will thank you.</p>
        <div class="dk-prev"><div class="dk-th a">Starfield.bmp</div><div class="dk-th b">Lamp post.bmp</div><div class="dk-th c">Scanlines.bmp</div></div>
        <div class="dk-btns"><a class="dk-btn d" href="#">Apply</a><a class="dk-btn" href="#">Preview</a><a class="dk-btn" href="#">Cancel</a></div>
      </div>
    </section>
    <aside class="dk-dlg">
      <div class="dk-bar"><span>Screen Saver</span><span>×</span></div>
      <div class="in"><b>i</b><span>Wait 4 minutes of idle time, then show <em>Mystify Your Mind</em>? Password protection is optional, naps are encouraged.</span></div>
    </aside>
  </div>
  <div class="dk-task">
    <div class="dk-start"><span>Plus!95</span><ul><li>Programs ▸</li><li>Themes ▸</li><li>Settings ▸</li><li>Run…</li><li>Shut Down…</li></ul></div>
    <a href="#">⊞ Start</a><a href="#">Midnight Pack</a><div class="clk">11:58 PM</div>
  </div>
</main>`,
  div: () => `
<div class="lf-dk" data-lookfeel-div="windows-95">
<style>
.lf-dk{font:13px/1.4 var(--font-body);background:radial-gradient(circle at 20% 10%,var(--vibe-interval-bg),transparent 55%),var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.8rem .8rem 0}
.lf-dk-w{background:var(--vibe-card-bg);border:2px solid var(--vibe-muted-fg);box-shadow:3px 3px 0 var(--vibe-window-shadow)}
.lf-dk-b{padding:.2rem .5rem;background:linear-gradient(90deg,var(--vibe-interval-bg),var(--vibe-action-fg));color:var(--vibe-window-bg);font:600 .8rem var(--font-display)}
.lf-dk-p{padding:.8rem}
.lf-dk-p h3{margin:0;font:600 1.4rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-dk-p p{margin:.4rem 0 .7rem;color:var(--vibe-muted-fg);font-size:.8rem}
.lf-dk-p button{padding:.2rem .9rem;background:var(--vibe-prompt-bg);color:var(--vibe-window-fg);border:2px outset var(--vibe-muted-fg);font:600 .8rem var(--font-body)}
.lf-dk-t{margin:.8rem -.8rem 0;padding:.25rem .5rem;background:var(--vibe-card-bg);border-top:2px solid var(--vibe-muted-fg);display:flex;justify-content:space-between;font-size:.75rem}
</style>
  <div class="lf-dk-w"><div class="lf-dk-b">PLUS! Midnight Pack — Preview</div>
    <div class="lf-dk-p"><h3>The Midnight Desktop Pack</h3><p>Deep-navy scheme, quiet sounds, a cursor like a sleeping server.</p><button>Apply</button> <button>Cancel</button></div></div>
  <div class="lf-dk-t"><span>⊞ Start</span><span>11:58 PM</span></div>
</div>`,
};
