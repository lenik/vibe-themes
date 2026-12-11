/** Lesbian (Light) — shared-balcony literary journal site (reference lookfeel). */
import { esc } from "./_types.mjs";

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "DM+Serif+Display:ital@0;1&family=Karla:ital,wght@0,400;0,500;1,400",
  fontVars: `--font-display:"DM Serif Display",Georgia,serif;--font-body:"Karla",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lb-site{min-height:100vh}
.lb-top{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1.1rem clamp(1.2rem,4vw,3.5rem);border-bottom:1px solid color-mix(in srgb,var(--vibe-border) 70%,transparent);background:color-mix(in srgb,var(--vibe-prompt-bg) 55%,var(--vibe-window-bg))}
.lb-mark{font:italic 400 1.35rem/1 var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:.02em}
.lb-mark small{display:block;margin-top:.35rem;font:500 .62rem/1 var(--font-body);letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-action-fg);font-style:normal}
.lb-nav{display:flex;flex-wrap:wrap;gap:.2rem 1.25rem;font-size:.78rem;letter-spacing:.08em;text-transform:uppercase}
.lb-nav a{color:var(--vibe-muted-fg);text-decoration:none}
.lb-nav a[aria-current="page"]{color:var(--vibe-action-fg)}
.lb-hero{display:grid;grid-template-columns:1.05fr .95fr;min-height:min(72vh,40rem)}
.lb-sky{position:relative;padding:clamp(2rem,6vw,4.5rem);display:flex;flex-direction:column;justify-content:flex-end;background:
  radial-gradient(circle at 72% 28%,var(--vibe-quote-glow),transparent 18%),
  linear-gradient(165deg,var(--vibe-prompt-bg),var(--vibe-interval-bg) 48%,var(--vibe-action-fg));
  color:var(--vibe-quote-text)}
.lb-sky time{font-size:.72rem;letter-spacing:.28em;text-transform:uppercase;opacity:.9}
.lb-sky h1{margin:.8rem 0 0;font:italic 400 clamp(2.8rem,7vw,5.2rem)/.92 var(--font-display);max-width:12ch}
.lb-sky p{margin:1.2rem 0 0;max-width:28rem;line-height:1.65;font-size:1.05rem}
.lb-rail{padding:clamp(2rem,5vw,4rem);background:var(--vibe-card-bg);display:flex;flex-direction:column;gap:1.6rem;justify-content:center;border-left:1px solid var(--vibe-border)}
.lb-kicker{font-size:.68rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lb-issue{font:italic 400 2rem/1.15 var(--font-display);color:var(--vibe-chart-highlight);margin:0}
.lb-issue span{display:block;margin-top:.55rem;font:400 .95rem/1.55 var(--font-body);color:var(--vibe-muted-fg);font-style:normal}
.lb-cta{display:inline-flex;align-items:center;gap:.6rem;align-self:flex-start;padding:.7rem 1.1rem;border-radius:999px;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);text-decoration:none;font-size:.78rem;letter-spacing:.06em}
.lb-strip{padding:clamp(2rem,5vw,3.5rem) clamp(1.2rem,4vw,3.5rem) 4rem;background:linear-gradient(180deg,var(--vibe-surface-bg),var(--vibe-window-bg))}
.lb-strip h2{margin:0 0 1.4rem;font:italic 400 1.6rem/1.2 var(--font-display);color:var(--vibe-chart-highlight)}
.lb-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem}
.lb-card{padding:1.25rem 1.3rem 1.4rem;background:var(--vibe-card-bg);border:1px solid color-mix(in srgb,var(--vibe-border) 80%,transparent);min-height:11rem;display:flex;flex-direction:column}
.lb-card em{font-size:.68rem;letter-spacing:.16em;text-transform:uppercase;color:var(--vibe-action-fg);font-style:normal}
.lb-card strong{display:block;margin:.7rem 0 .55rem;font:italic 400 1.35rem/1.2 var(--font-display);color:var(--vibe-window-fg)}
.lb-card p{margin:0;color:var(--vibe-muted-fg);line-height:1.55;font-size:.92rem;flex:1}
.lb-card a{margin-top:1rem;color:var(--vibe-action-fg);text-decoration:none;font-size:.78rem;letter-spacing:.04em}
.lb-foot{padding:1.2rem clamp(1.2rem,4vw,3.5rem) 2rem;display:flex;flex-wrap:wrap;gap:.8rem 1.5rem;justify-content:space-between;color:var(--vibe-muted-fg);font-size:.75rem;border-top:1px solid color-mix(in srgb,var(--vibe-border) 65%,transparent)}
@media(max-width:820px){
  .lb-hero{grid-template-columns:1fr}
  .lb-rail{border-left:0;border-top:1px solid var(--vibe-border)}
  .lb-grid{grid-template-columns:1fr}
  .lb-sky{min-height:22rem}
}
`,
  body: () => `
<main class="lb-site">
  <header class="lb-top">
    <div class="lb-mark">Balcony<small>letters after work</small></div>
    <nav class="lb-nav" aria-label="Primary">
      <a href="#issue" aria-current="page">Issue</a>
      <a href="#letters">Letters</a>
      <a href="#archive">Archive</a>
      <a href="#about">About</a>
    </nav>
  </header>
  <section class="lb-hero">
    <aside class="lb-sky">
      <time datetime="18:47">shared balcony · 18:47</time>
      <h1>Two chairs, one dusk</h1>
      <p>A soft peach sky holding sunset orange and blush glow — stories written close enough to share a railing.</p>
    </aside>
    <div class="lb-rail">
      <p class="lb-kicker">Issue 07 · late summer</p>
      <p class="lb-issue">Warmth with a spine<span>Rose-magenta carries the voice; peach keeps the room tender. Read slowly. Stay for the toast.</span></p>
      <a class="lb-cta" href="#letters">Open the letters →</a>
    </div>
  </section>
  <section class="lb-strip" id="letters">
    <h2>From the railing</h2>
    <div class="lb-grid">
      <article class="lb-card">
        <em>Letter</em>
        <strong>Peach hour</strong>
        <p>She texts from the kitchen: wine or tea. The sky answers first — orange interval, then blush.</p>
        <a href="#letters">Read</a>
      </article>
      <article class="lb-card">
        <em>Essay</em>
        <strong>Close, not fragile</strong>
        <p>Magenta for the sentence that holds. Soft shell for everything that leans against it.</p>
        <a href="#letters">Read</a>
      </article>
      <article class="lb-card">
        <em>Dispatch</em>
        <strong>After the heat breaks</strong>
        <p>Two mugs on the ledge. No cold gray furniture in this hour — only people near each other.</p>
        <a href="#letters">Read</a>
      </article>
    </div>
  </section>
  <footer class="lb-foot">
    <span>Balcony · a dusk journal for women who love women</span>
    <span>Subscribe · Archive · Colophon</span>
  </footer>
</main>`,
  div: () => `
<div class="lf-lb" data-lookfeel-div="light-lesbian">
<style>
.lf-lb{font-family:var(--font-body);color:var(--vibe-window-fg);background:var(--vibe-window-bg)}
.lf-lb-top{display:flex;justify-content:space-between;align-items:baseline;gap:1rem;padding:.85rem 1rem;border-bottom:1px solid color-mix(in srgb,var(--vibe-border) 70%,transparent);background:color-mix(in srgb,var(--vibe-prompt-bg) 50%,var(--vibe-window-bg))}
.lf-lb-top b{font:italic 400 1.15rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-lb-top span{font-size:.65rem;letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-lb-hero{display:grid;grid-template-columns:1fr 1fr;min-height:14rem}
.lf-lb-sky{padding:1.2rem;display:flex;flex-direction:column;justify-content:flex-end;background:radial-gradient(circle at 70% 25%,var(--vibe-quote-glow),transparent 18%),linear-gradient(165deg,var(--vibe-prompt-bg),var(--vibe-action-fg));color:var(--vibe-quote-text)}
.lf-lb-sky strong{font:italic 400 1.7rem/1 var(--font-display)}
.lf-lb-sky small{margin-top:.55rem;opacity:.9;letter-spacing:.16em;text-transform:uppercase;font-size:.62rem}
.lf-lb-rail{padding:1.15rem 1.2rem;background:var(--vibe-card-bg);display:flex;flex-direction:column;justify-content:center;gap:.55rem;border-left:1px solid var(--vibe-border)}
.lf-lb-rail em{font-style:normal;font-size:.62rem;letter-spacing:.16em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-lb-rail p{margin:0;font:italic 400 1.2rem/1.25 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-lb-rail p span{display:block;margin-top:.4rem;font:400 .78rem/1.45 var(--font-body);color:var(--vibe-muted-fg);font-style:normal}
.lf-lb-row{display:grid;grid-template-columns:repeat(3,1fr);gap:.55rem;padding:.85rem 1rem 1rem;background:var(--vibe-surface-bg)}
.lf-lb-row article{padding:.75rem;background:var(--vibe-card-bg);border:1px solid color-mix(in srgb,var(--vibe-border) 75%,transparent)}
.lf-lb-row b{display:block;font:italic 400 1rem/1.2 var(--font-display);margin:.25rem 0}
.lf-lb-row span{color:var(--vibe-muted-fg);font-size:.72rem;line-height:1.4}
@media(max-width:640px){.lf-lb-hero,.lf-lb-row{grid-template-columns:1fr}.lf-lb-rail{border-left:0;border-top:1px solid var(--vibe-border)}}
</style>
  <div class="lf-lb-top"><b>Balcony</b><span>letters after work</span></div>
  <div class="lf-lb-hero">
    <div class="lf-lb-sky"><small>shared balcony · 18:47</small><strong>Two chairs, one dusk</strong></div>
    <div class="lf-lb-rail"><em>Issue 07</em><p>Warmth with a spine<span>Rose-magenta carries the voice; peach keeps the room tender.</span></p></div>
  </div>
  <div class="lf-lb-row">
    <article><em style="font-size:.62rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-action-fg)">Letter</em><b>Peach hour</b><span>Wine or tea — the sky answers first.</span></article>
    <article><em style="font-size:.62rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-action-fg)">Essay</em><b>Close, not fragile</b><span>Soft shell, magenta spine.</span></article>
    <article><em style="font-size:.62rem;letter-spacing:.14em;text-transform:uppercase;color:var(--vibe-action-fg)">Dispatch</em><b>After the heat</b><span>Two mugs on the ledge.</span></article>
  </div>
</div>`,
};
