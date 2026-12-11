/** OSX (Light) — indie Mac app storefront with menu bar, window shot and Dock. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Inter:wght@400;500;600;700&family=Inter+Tight:wght@600;700;800",
  fontVars: `--font-display:"Inter Tight","Inter",system-ui,sans-serif;--font-body:"Inter",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:15px/1.55 var(--font-body)}
.ox-menu{display:flex;align-items:center;gap:1.2rem;padding:.3rem 1rem;background:color-mix(in srgb,var(--vibe-surface-bg) 82%,transparent);border-bottom:1px solid var(--vibe-border);font-size:.8rem;position:sticky;top:0;backdrop-filter:blur(14px)}
.ox-menu b{font-weight:700}
.ox-menu span:last-child{margin-left:auto;color:var(--vibe-muted-fg)}
.ox-hero{text-align:center;padding:clamp(3rem,8vw,6rem) 1rem 2rem;background:radial-gradient(ellipse at 50% 0,var(--vibe-quote-bg),transparent 70%)}
.ox-hero .tag{display:inline-block;padding:.25rem .8rem;border-radius:999px;background:var(--vibe-interval-bg);color:var(--vibe-interval-fg);font-size:.75rem;font-weight:600;letter-spacing:.04em}
.ox-hero h1{margin:1rem auto .2rem;max-width:14ch;font:800 clamp(2.6rem,7vw,5rem)/.98 var(--font-display);letter-spacing:-.03em}
.ox-hero p{margin:.8rem auto 0;max-width:34rem;color:var(--vibe-muted-fg);font-size:1.1rem}
.ox-cta{display:flex;gap:.8rem;justify-content:center;margin-top:1.5rem}
.ox-cta a{padding:.65rem 1.3rem;border-radius:999px;text-decoration:none;font-weight:600;font-size:.9rem}
.ox-cta a.p{background:var(--vibe-action-fg);color:var(--vibe-prompt-bg)}
.ox-cta a.s{color:var(--vibe-action-fg)}
.ox-shot{max-width:52rem;margin:2.4rem auto 0;background:var(--vibe-surface-bg);border:1px solid var(--vibe-border);border-radius:12px;box-shadow:0 24px 60px -20px var(--vibe-window-shadow);overflow:hidden;text-align:left}
.ox-tl{display:flex;gap:.45rem;padding:.7rem .9rem;border-bottom:1px solid var(--vibe-border);background:var(--vibe-prompt-bg)}
.ox-tl i{width:.8rem;height:.8rem;border-radius:50%;background:var(--vibe-border)}
.ox-tl i:first-child{background:var(--vibe-chart-highlight)}.ox-tl i:nth-child(2){background:var(--vibe-quote-glow)}.ox-tl i:nth-child(3){background:var(--vibe-interval-fg)}
.ox-app{display:grid;grid-template-columns:11rem 1fr;min-height:15rem}
.ox-side{padding:1rem;background:var(--vibe-window-bg);border-right:1px solid var(--vibe-border);font-size:.82rem;color:var(--vibe-muted-fg)}
.ox-side div{padding:.3rem .6rem;border-radius:6px}
.ox-side .on{background:var(--vibe-selected-bg);color:var(--vibe-window-fg);font-weight:600}
.ox-doc{padding:1.3rem 1.6rem}
.ox-doc h3{margin:0 0 .5rem;font:700 1.3rem var(--font-display)}
.ox-doc p{margin:.3rem 0;color:var(--vibe-muted-fg);font-size:.9rem}
.ox-doc mark{background:var(--vibe-today-bg);color:inherit;padding:0 .2rem;border-radius:3px}
.ox-feat{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;max-width:62rem;margin:3rem auto 0;padding:0 1.2rem}
.ox-feat div{padding:1.3rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-radius:14px}
.ox-feat b{display:block;margin-bottom:.35rem;font:700 1.1rem var(--font-display)}
.ox-feat span{color:var(--vibe-muted-fg);font-size:.9rem}
.ox-dock{display:flex;gap:.6rem;justify-content:center;width:max-content;max-width:94%;margin:3rem auto 2rem;padding:.5rem .8rem;border-radius:18px;background:color-mix(in srgb,var(--vibe-surface-bg) 75%,transparent);border:1px solid var(--vibe-border);box-shadow:0 8px 28px -10px var(--vibe-window-shadow)}
.ox-dock i{width:2.8rem;height:2.8rem;border-radius:12px;background:linear-gradient(160deg,var(--vibe-quote-glow),var(--vibe-action-fg))}
.ox-dock i:nth-child(2){background:linear-gradient(160deg,var(--vibe-interval-bg),var(--vibe-interval-fg))}
.ox-dock i:nth-child(3){background:linear-gradient(160deg,var(--vibe-today-bg),var(--vibe-chart-highlight))}
.ox-dock i:nth-child(4){background:linear-gradient(160deg,var(--vibe-prompt-bg),var(--vibe-border))}
@media(max-width:760px){.ox-feat{grid-template-columns:1fr}.ox-app{grid-template-columns:1fr}.ox-side{display:none}}
`,
  body: () => `
<main>
  <div class="ox-menu"><b>Quartz Notes</b><span>File</span><span>Edit</span><span>View</span><span>Window</span><span>Fri 9:41</span></div>
  <section class="ox-hero">
    <span class="tag">Now for macOS Sequoia &amp; later</span>
    <h1>Notes that stay out of your way.</h1>
    <p>Quartz is a small, fast notes app for the Mac. Plain text underneath, native feel on top, and sync that you never have to think about.</p>
    <div class="ox-cta"><a class="p" href="#">Download · Free trial</a><a class="s" href="#">Watch the tour ›</a></div>
    <div class="ox-shot">
      <div class="ox-tl"><i></i><i></i><i></i></div>
      <div class="ox-app">
        <div class="ox-side"><div class="on">All notes</div><div>Journal</div><div>Recipes</div><div>Trips</div><div>Archive</div></div>
        <div class="ox-doc"><h3>Weekend in Lisbon</h3><p>Ferry at <mark>09:20</mark>, then the tram along the river.</p><p>— pasteis de nata, take two</p><p>— book the bookshop before it closes</p></div>
      </div>
    </div>
  </section>
  <section class="ox-feat">
    <div><b>Quick Capture</b><span>Press ⌥⌘N anywhere. Your thought is saved before you finish the sentence.</span></div>
    <div><b>Plain text, always</b><span>Notes are Markdown files in a folder. Open them with anything, forever.</span></div>
    <div><b>Handoff</b><span>Start on your Mac, finish on iPhone. No spinner, no account wall.</span></div>
  </section>
  <div class="ox-dock" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
</main>`,
  div: () => `
<div class="lf-ox" data-lookfeel-div="osx">
<style>
.lf-ox{font:13px/1.5 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-ox-m{display:flex;gap:.9rem;padding:.25rem .8rem;border-bottom:1px solid var(--vibe-border);background:var(--vibe-surface-bg);font-size:.72rem}
.lf-ox-m b{font-weight:700}.lf-ox-m span:last-child{margin-left:auto;color:var(--vibe-muted-fg)}
.lf-ox-h{text-align:center;padding:1.4rem 1rem 1rem;background:radial-gradient(ellipse at 50% 0,var(--vibe-quote-bg),transparent 70%)}
.lf-ox-h h3{margin:0;font:800 1.9rem/1 var(--font-display);letter-spacing:-.02em}
.lf-ox-h p{margin:.4rem 0 .7rem;color:var(--vibe-muted-fg);font-size:.82rem}
.lf-ox-h a{display:inline-block;padding:.4rem 1rem;border-radius:999px;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font-weight:600;font-size:.76rem;text-decoration:none}
.lf-ox-d{display:flex;gap:.45rem;justify-content:center;width:max-content;margin:.6rem auto .9rem;padding:.35rem .6rem;border-radius:14px;border:1px solid var(--vibe-border);background:var(--vibe-surface-bg)}
.lf-ox-d i{width:1.8rem;height:1.8rem;border-radius:8px;background:linear-gradient(160deg,var(--vibe-quote-glow),var(--vibe-action-fg))}
.lf-ox-d i:nth-child(even){background:linear-gradient(160deg,var(--vibe-interval-bg),var(--vibe-interval-fg))}
</style>
  <div class="lf-ox-m"><b>Quartz Notes</b><span>File</span><span>Edit</span><span>Fri 9:41</span></div>
  <div class="lf-ox-h"><h3>Notes that stay out of your way.</h3><p>Plain text underneath, native feel on top.</p><a href="#">Download · Free trial</a></div>
  <div class="lf-ox-d"><i></i><i></i><i></i><i></i></div>
</div>`,
};
