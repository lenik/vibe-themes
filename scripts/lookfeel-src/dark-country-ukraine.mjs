/** Ukraine (Dark) — Hutsul Hearth: Carpathian winter-evening storytelling journal. */
export default {
  fonts: "Lora:ital,wght@0,400;0,700;1,400&family=Pacifico&family=Manrope:wght@300;400;600",
  fontVars: `--font-display:"Lora",Georgia,serif;--font-body:"Manrope",system-ui,sans-serif;--font-hand:"Pacifico",cursive;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-weight:300}
.hh{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);min-height:100vh}
.hh-fire{position:relative;display:flex;flex-direction:column;justify-content:flex-end;padding:3rem 2.2rem;background:radial-gradient(ellipse at 50% 100%,var(--vibe-action-fg),transparent 55%),var(--vibe-panel-bg);overflow:hidden}
.hh-fire::before{content:"";position:absolute;left:50%;bottom:0;width:11rem;height:9rem;margin-left:-5.5rem;background:radial-gradient(ellipse at 50% 100%,var(--vibe-chart-highlight) 0,var(--vibe-action-fg) 35%,transparent 70%);filter:blur(12px);opacity:.75;border-radius:50% 50% 0 0}
.hh-fire>*{position:relative}
.hh-fire small{font-size:.68rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.hh-fire h1{margin:.6rem 0 1rem;font:400 clamp(2.2rem,5vw,3.6rem)/1.05 var(--font-hand);color:var(--vibe-chart-highlight)}
.hh-fire p{margin:0 0 9rem;max-width:22rem;line-height:1.75;color:var(--vibe-muted-fg)}
.hh-log{padding:3rem clamp(1.4rem,5vw,4rem);border-left:6px double var(--vibe-border)}
.hh-log h2{margin:0 0 1.6rem;font:700 .75rem var(--font-body);letter-spacing:.35em;text-transform:uppercase;color:var(--vibe-action-fg)}
.hh-tale{padding:1.3rem 0;border-bottom:1px solid var(--vibe-border);display:grid;grid-template-columns:4rem 1fr;gap:1.2rem}
.hh-tale time{font:italic 700 1.3rem var(--font-display);color:var(--vibe-chart-highlight);line-height:1}
.hh-tale time small{display:block;margin-top:.3rem;font:400 .62rem var(--font-body);letter-spacing:.2em;color:var(--vibe-muted-fg);font-style:normal;text-transform:uppercase}
.hh-tale b{display:block;font:700 1.25rem var(--font-display);margin-bottom:.3rem}
.hh-tale p{margin:0;line-height:1.75;font-size:.92rem;color:var(--vibe-muted-fg)}
.hh-carol{margin-top:2rem;padding:1.4rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:italic 400 1.15rem/1.7 var(--font-display);border-left:4px solid var(--vibe-quote-glow)}
@media(max-width:760px){.hh{grid-template-columns:1fr}.hh-fire p{margin-bottom:5rem}.hh-log{border-left:0}}
`,
  body: () => `
<div class="hh">
  <header class="hh-fire"><small>Верховина · Карпати · грудень</small><h1>Вогонь у печі, казка на лаві</h1><p>One room, one hearth, and an old woman's voice. The snow blocks the road; the stories keep the village awake.</p></header>
  <main class="hh-log">
    <h2>Вечірній журнал</h2>
    <article class="hh-tale"><time>17<small>грудня</small></time><div><b>Banitsa and borshch</b><p>Baba Hanna bakes cornmeal bread on the stove-top and feeds six grandchildren before the first tale begins.</p></div></article>
    <article class="hh-tale"><time>20<small>грудня</small></time><div><b>The wool-carder's riddle</b><p>Whoever solves it gets the warmest seat by the stove. No one has, in thirty winters.</p></div></article>
    <article class="hh-tale"><time>24<small>грудня</small></time><div><b>Святий вечір</b><p>Twelve dishes, no meat, an empty chair for the one who is far away, and a first star watched from the window.</p></div></article>
    <div class="hh-carol">Нова радість стала — Where the star stands over the barn, we sing it low so the baby does not wake.</div>
  </main>
</div>`,
  div: () => `
<div class="lf-hh" data-lookfeel-div="dark-country-ukraine">
<style>
.lf-hh{display:grid;grid-template-columns:1fr 1.4fr;background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-hh-f{position:relative;padding:1.2rem;min-height:9rem;background:radial-gradient(ellipse at 50% 100%,var(--vibe-action-fg),transparent 60%),var(--vibe-panel-bg);display:flex;align-items:flex-start;overflow:hidden}
.lf-hh-f b{font:400 1.3rem/1.1 var(--font-hand);color:var(--vibe-chart-highlight)}
.lf-hh-l{padding:1.1rem 1.2rem;border-left:5px double var(--vibe-border)}
.lf-hh-l div{padding:.45rem 0;border-bottom:1px solid var(--vibe-border);font-size:.78rem;color:var(--vibe-muted-fg)}
.lf-hh-l strong{font:italic 700 1rem var(--font-display);color:var(--vibe-chart-highlight);margin-right:.5rem}
@media(max-width:520px){.lf-hh{grid-template-columns:1fr}}
</style>
<div class="lf-hh-f"><b>Вогонь у печі, казка на лаві</b></div>
<div class="lf-hh-l"><div><strong>17</strong>Banitsa and borshch</div><div><strong>20</strong>The wool-carder's riddle</div><div><strong>24</strong>Святий вечір</div></div>
</div>`,
};
