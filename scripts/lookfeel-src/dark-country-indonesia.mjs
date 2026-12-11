/** Indonesia (Dark) — Wayang Kulit Semalam: all-night shadow-puppet theatre, stage-and-screen layout. */
export default {
  fonts: "Marcellus&family=Hind+Madurai:wght@300;400;500;600",
  fontVars: `--font-display:"Marcellus",Georgia,serif;--font-body:"Hind Madurai",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.wk-screen{position:relative;height:30rem;display:grid;place-items:center;text-align:center;overflow:hidden;background:radial-gradient(ellipse at 50% 20%,var(--vibe-chart-highlight),var(--vibe-action-fg) 35%,var(--vibe-panel-bg) 80%);border-bottom:10px solid var(--vibe-border)}
.wk-screen::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 3px,color-mix(in srgb,var(--vibe-surface-bg) 8%,transparent) 3px 4px)}
.wk-lamp{position:absolute;top:-1rem;left:50%;width:2.2rem;height:2.2rem;margin-left:-1.1rem;border-radius:50%;background:var(--vibe-chart-highlight);box-shadow:0 0 70px 30px var(--vibe-chart-highlight);opacity:.8}
.wk-shadow{position:absolute;bottom:0;width:7rem;background:var(--vibe-surface-bg)}
.wk-shadow.a{left:14%;height:15rem;clip-path:polygon(50% 0,62% 10%,58% 22%,80% 34%,100% 70%,70% 66%,76% 100%,24% 100%,30% 66%,0 70%,20% 34%,42% 22%,38% 10%)}
.wk-shadow.b{right:14%;height:12rem;transform:scaleX(-1);clip-path:polygon(50% 0,62% 10%,58% 22%,80% 34%,100% 70%,70% 66%,76% 100%,24% 100%,30% 66%,0 70%,20% 34%,42% 22%,38% 10%)}
.wk-tree{position:absolute;bottom:0;left:50%;width:6rem;height:12rem;margin-left:-3rem;background:var(--vibe-surface-bg);clip-path:polygon(50% 0,70% 25%,60% 28%,86% 52%,64% 55%,95% 85%,60% 84%,60% 100%,40% 100%,40% 84%,5% 85%,36% 55%,14% 52%,40% 28%,30% 25%)}
.wk-title{position:relative;z-index:2;padding-bottom:12rem;color:var(--vibe-surface-bg)}
.wk-title small{font-size:.72rem;letter-spacing:.4em;text-transform:uppercase;font-weight:600}
.wk-title h1{margin:.4rem 0 0;font:400 clamp(2.6rem,8vw,5rem)/1;letter-spacing:.04em}
.wk-prog{max-width:52rem;margin:0 auto;padding:2.5rem 1.2rem}
.wk-prog h2{margin:0 0 1.6rem;font:400 1.1rem var(--font-display);letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg);text-align:center}
.wk-act{display:grid;grid-template-columns:7rem 1fr;gap:1.4rem;padding:1.3rem 0;border-bottom:1px solid var(--vibe-border)}
.wk-act time{font:400 1.5rem var(--font-display);color:var(--vibe-chart-highlight);text-align:right;line-height:1.1}
.wk-act time small{display:block;font:400 .66rem var(--font-body);letter-spacing:.2em;color:var(--vibe-muted-fg);text-transform:uppercase;margin-top:.3rem}
.wk-act b{display:block;font:400 1.4rem var(--font-display);margin-bottom:.3rem}
.wk-act p{margin:0;font-size:.9rem;line-height:1.8;color:var(--vibe-muted-fg);font-weight:300}
.wk-dalang{margin:2rem 0 3rem;padding:1.2rem 1.5rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:400 1.2rem/1.75 var(--font-display);text-align:center}
@media(max-width:600px){.wk-act{grid-template-columns:4.6rem 1fr}.wk-shadow.a,.wk-shadow.b{width:4rem;height:9rem}}
`,
  body: () => `
<header class="wk-screen">
  <div class="wk-lamp"></div><i class="wk-shadow a"></i><i class="wk-shadow b"></i><i class="wk-tree"></i>
  <div class="wk-title"><small>Alun-alun · Yogyakarta · malam Jumat</small><h1>Wayang Kulit<br>Semalam Suntuk</h1></div>
</header>
<main class="wk-prog">
  <h2>Tiga babak, satu malam</h2>
  <article class="wk-act"><time>21:00<small>Pathet nem</small></time><div><b>Jejer · the court scene</b><p>The gamelan gathers softly, the kayon tree sways, and a king explains the trouble of the kingdom.</p></div></article>
  <article class="wk-act"><time>00:30<small>Pathet sanga</small></time><div><b>Goro-goro · the clowns</b><p>Semar and his sons mock everyone, including the audience. Laughter is the doorway to wisdom.</p></div></article>
  <article class="wk-act"><time>04:00<small>Pathet manyura</small></time><div><b>Perang kembang · the flower battle</b><p>Arjuna wins as the sky turns pale. The lamp is blown out and the puppets rest in their chest.</p></div></article>
  <div class="wk-dalang">“Dalang hanya menggerakkan; bayangan itu sendiri yang bercerita.”</div>
</main>`,
  div: () => `
<div class="lf-wk" data-lookfeel-div="dark-country-indonesia">
<style>
.lf-wk{position:relative;height:11rem;overflow:hidden;display:grid;place-items:start center;padding-top:1.3rem;text-align:center;background:radial-gradient(ellipse at 50% 0,var(--vibe-chart-highlight),var(--vibe-action-fg) 40%,var(--vibe-panel-bg) 90%);border-bottom:6px solid var(--vibe-border);font-family:var(--font-body)}
.lf-wk b{font:400 1.8rem/1.05 var(--font-display);color:var(--vibe-surface-bg)}
.lf-wk small{display:block;margin-top:.3rem;font-size:.62rem;letter-spacing:.3em;font-weight:600;color:var(--vibe-surface-bg);text-transform:uppercase}
.lf-wk i{position:absolute;bottom:0;background:var(--vibe-surface-bg);width:3rem;height:5rem;clip-path:polygon(50% 0,62% 10%,58% 22%,80% 34%,100% 70%,70% 66%,76% 100%,24% 100%,30% 66%,0 70%,20% 34%,42% 22%,38% 10%)}
.lf-wk i:nth-of-type(1){left:14%}.lf-wk i:nth-of-type(2){right:14%;height:4rem;transform:scaleX(-1)}
</style>
<i></i><i></i><div><b>Wayang Kulit<br>Semalam Suntuk</b><small>Yogyakarta</small></div>
</div>`,
};
