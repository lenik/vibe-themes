/** OSX (Dark) — darkroom photo-library app in a three-pane Finder-style window. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Manrope:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;700",
  fontVars: `--font-display:"Manrope","DM Sans",system-ui,sans-serif;--font-body:"DM Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:14px/1.5 var(--font-body)}
.ld{padding:clamp(.6rem,2vw,1.6rem);min-height:100vh;display:grid;align-content:center;gap:1.6rem}
.ld-intro{max-width:64rem;margin:0 auto;width:100%;display:flex;justify-content:space-between;align-items:flex-end;gap:2rem;flex-wrap:wrap}
.ld-intro h1{margin:0;font:800 clamp(2.2rem,5vw,3.8rem)/1 var(--font-display);letter-spacing:-.03em}
.ld-intro h1 em{font-style:normal;color:var(--vibe-action-fg)}
.ld-intro p{margin:0;max-width:24rem;color:var(--vibe-muted-fg)}
.ld-win{max-width:64rem;margin:0 auto;width:100%;border-radius:12px;border:1px solid var(--vibe-border);background:var(--vibe-surface-bg);box-shadow:0 30px 80px -30px var(--vibe-window-shadow);overflow:hidden}
.ld-tb{display:flex;align-items:center;gap:.5rem;padding:.6rem .9rem;background:var(--vibe-prompt-bg);border-bottom:1px solid var(--vibe-border)}
.ld-tb i{width:.75rem;height:.75rem;border-radius:50%;background:var(--vibe-border)}
.ld-tb i:first-child{background:var(--vibe-chart-highlight)}.ld-tb i:nth-child(2){background:var(--vibe-interval-fg)}.ld-tb i:nth-child(3){background:var(--vibe-quote-glow)}
.ld-tb span{margin:0 auto;font-size:.8rem;color:var(--vibe-muted-fg);font-weight:600}
.ld-cols{display:grid;grid-template-columns:11rem 1fr 14rem;min-height:22rem}
.ld-sb{padding:.9rem .7rem;background:var(--vibe-card-bg);border-right:1px solid var(--vibe-border);font-size:.82rem}
.ld-sb h4{margin:.4rem .5rem;font-size:.66rem;letter-spacing:.1em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.ld-sb div{padding:.3rem .6rem;border-radius:6px;color:var(--vibe-window-fg)}
.ld-sb .on{background:var(--vibe-selected-bg)}
.ld-grid{padding:.8rem;display:grid;grid-template-columns:repeat(4,1fr);gap:.5rem;align-content:start}
.ld-p{aspect-ratio:1;border-radius:4px;position:relative;overflow:hidden;border:1px solid var(--vibe-border)}
.ld-p:nth-child(5n+1){background:linear-gradient(160deg,var(--vibe-quote-bg),var(--vibe-quote-glow))}
.ld-p:nth-child(5n+2){background:linear-gradient(200deg,var(--vibe-interval-bg),var(--vibe-interval-fg))}
.ld-p:nth-child(5n+3){background:radial-gradient(circle at 70% 30%,var(--vibe-action-fg),var(--vibe-window-bg) 70%)}
.ld-p:nth-child(5n+4){background:linear-gradient(120deg,var(--vibe-prompt-bg),var(--vibe-chart-highlight))}
.ld-p:nth-child(5n){background:linear-gradient(0deg,var(--vibe-today-bg),var(--vibe-card-bg))}
.ld-p.sel{outline:3px solid var(--vibe-action-fg);outline-offset:-3px}
.ld-in{padding:.9rem;border-left:1px solid var(--vibe-border);background:var(--vibe-card-bg);font-size:.8rem}
.ld-in h3{margin:0 0 .6rem;font:700 1rem var(--font-display)}
.ld-in dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:.35rem .8rem}
.ld-in dt{color:var(--vibe-muted-fg)}.ld-in dd{margin:0;text-align:right}
.ld-hist{display:flex;align-items:flex-end;gap:2px;height:3rem;margin:1rem 0 .4rem}
.ld-hist i{flex:1;background:var(--vibe-action-fg);opacity:.85;border-radius:1px 1px 0 0}
.ld-row{max-width:64rem;margin:0 auto;width:100%;display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}
.ld-row div{padding:1.1rem 1.2rem;border:1px solid var(--vibe-border);border-radius:12px;background:var(--vibe-card-bg)}
.ld-row b{display:block;margin-bottom:.3rem;font:700 1rem var(--font-display);color:var(--vibe-chart-highlight)}
.ld-row span{color:var(--vibe-muted-fg);font-size:.88rem}
@media(max-width:820px){.ld-cols{grid-template-columns:1fr}.ld-sb,.ld-in{display:none}.ld-row{grid-template-columns:1fr}}
`,
  body: () => `
<main class="ld">
  <header class="ld-intro">
    <h1>Lumen <em>Darkroom</em></h1>
    <p>A photo library for the Mac that edits in a dark room, so your highlights are honest. RAW in, finished frames out.</p>
  </header>
  <section class="ld-win">
    <div class="ld-tb"><i></i><i></i><i></i><span>Library — Harbour Nights</span></div>
    <div class="ld-cols">
      <aside class="ld-sb"><h4>Library</h4><div class="on">All photos</div><div>Flagged</div><div>People</div><h4>Albums</h4><div>Harbour Nights</div><div>Rain, Osaka</div><div>Studio tests</div></aside>
      <div class="ld-grid" aria-label="Thumbnails"><div class="ld-p"></div><div class="ld-p"></div><div class="ld-p sel"></div><div class="ld-p"></div><div class="ld-p"></div><div class="ld-p"></div><div class="ld-p"></div><div class="ld-p"></div><div class="ld-p"></div><div class="ld-p"></div><div class="ld-p"></div><div class="ld-p"></div></div>
      <aside class="ld-in"><h3>IMG_4418.RAF</h3>
        <dl><dt>Lens</dt><dd>35mm f/1.4</dd><dt>ISO</dt><dd>1600</dd><dt>Shutter</dt><dd>1/60</dd><dt>Profile</dt><dd>Nocturne</dd></dl>
        <div class="ld-hist" aria-hidden="true"><i style="height:20%"></i><i style="height:45%"></i><i style="height:80%"></i><i style="height:60%"></i><i style="height:35%"></i><i style="height:55%"></i><i style="height:25%"></i><i style="height:10%"></i></div>
      </aside>
    </div>
  </section>
  <section class="ld-row">
    <div><b>Honest highlights</b><span>Dark UI, calibrated neutrals — nothing glows louder than your photograph.</span></div>
    <div><b>Non-destructive</b><span>Every edit is a sidecar. Undo goes back to the day you shot it.</span></div>
    <div><b>Share sheets</b><span>Export to Print, Mail, or a private web gallery with one keystroke.</span></div>
  </section>
</main>`,
  div: () => `
<div class="lf-ld" data-lookfeel-div="dark-osx">
<style>
.lf-ld{font:13px/1.45 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.8rem}
.lf-ld-w{border:1px solid var(--vibe-border);border-radius:10px;overflow:hidden;background:var(--vibe-surface-bg)}
.lf-ld-t{padding:.4rem .7rem;background:var(--vibe-prompt-bg);border-bottom:1px solid var(--vibe-border);text-align:center;font-size:.74rem;color:var(--vibe-muted-fg);font-weight:600}
.lf-ld-c{display:grid;grid-template-columns:7rem 1fr;min-height:9rem}
.lf-ld-s{padding:.6rem;background:var(--vibe-card-bg);border-right:1px solid var(--vibe-border);font-size:.74rem}
.lf-ld-s div{padding:.2rem .5rem;border-radius:5px}.lf-ld-s .on{background:var(--vibe-selected-bg)}
.lf-ld-g{padding:.6rem;display:grid;grid-template-columns:repeat(4,1fr);gap:.4rem;align-content:start}
.lf-ld-g i{aspect-ratio:1;border-radius:3px;background:linear-gradient(160deg,var(--vibe-quote-bg),var(--vibe-quote-glow));border:1px solid var(--vibe-border)}
.lf-ld-g i:nth-child(even){background:linear-gradient(200deg,var(--vibe-interval-bg),var(--vibe-interval-fg))}
.lf-ld-g i:nth-child(3){outline:2px solid var(--vibe-action-fg);outline-offset:-2px}
.lf-ld h3{margin:.7rem 0 0;font:800 1.2rem var(--font-display)}.lf-ld h3 em{font-style:normal;color:var(--vibe-action-fg)}
</style>
  <div class="lf-ld-w"><div class="lf-ld-t">Library — Harbour Nights</div>
    <div class="lf-ld-c"><div class="lf-ld-s"><div class="on">All photos</div><div>Flagged</div><div>Rain, Osaka</div></div>
    <div class="lf-ld-g"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div>
  <h3>Lumen <em>Darkroom</em> — honest highlights</h3>
</div>`,
};
