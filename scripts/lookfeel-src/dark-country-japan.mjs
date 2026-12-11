/** Japan (Dark) — Yokochō Akari: izakaya alley with a row of hanging lanterns. */
export default {
  fonts: "Dela+Gothic+One&family=Zen+Maru+Gothic:wght@400;500;700",
  fontVars: `--font-display:"Dela Gothic One","Hiragino Sans",sans-serif;--font-body:"Zen Maru Gothic","Hiragino Maru Gothic ProN",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.yk-rail{display:flex;justify-content:space-around;padding:1.2rem 1rem 0;border-top:6px solid var(--vibe-border);position:relative}
.yk-rail::before{content:"";position:absolute;left:0;right:0;top:1.2rem;border-top:2px solid var(--vibe-border)}
.yk-lamp{position:relative;width:clamp(4.5rem,13vw,8rem);padding:1.6rem .4rem;margin-top:.6rem;text-align:center;border-radius:.9rem;background:linear-gradient(180deg,var(--vibe-action-fg),color-mix(in srgb,var(--vibe-action-fg) 55%,var(--vibe-surface-bg)));color:var(--vibe-window-bg);font:400 clamp(1.1rem,3vw,1.8rem)/1.2 var(--font-display);writing-mode:vertical-rl;margin-inline:auto;box-shadow:0 0 40px color-mix(in srgb,var(--vibe-action-fg) 45%,transparent);animation:yk 4s ease-in-out infinite alternate}
.yk-lamp:nth-child(even){animation-delay:-2s;background:linear-gradient(180deg,var(--vibe-chart-highlight),color-mix(in srgb,var(--vibe-chart-highlight) 50%,var(--vibe-surface-bg)));box-shadow:0 0 40px color-mix(in srgb,var(--vibe-chart-highlight) 30%,transparent)}
@keyframes yk{from{transform:rotate(-1.2deg)}to{transform:rotate(1.2deg)}}
.yk-main{max-width:52rem;margin:3rem auto;padding:0 1.2rem}
.yk-main h1{margin:0;font:400 clamp(2.2rem,6vw,3.6rem)/1.15 var(--font-display);color:var(--vibe-chart-highlight)}
.yk-main h1 small{display:block;margin-bottom:.6rem;font:700 .75rem var(--font-body);letter-spacing:.35em;color:var(--vibe-action-fg)}
.yk-main p{max-width:34rem;line-height:1.9;color:var(--vibe-muted-fg);margin:1rem 0 2rem}
.yk-menu{display:grid;grid-template-columns:repeat(2,1fr);gap:0 3rem}
.yk-menu div{display:flex;justify-content:space-between;align-items:baseline;gap:1rem;padding:.9rem 0;border-bottom:1px solid var(--vibe-border)}
.yk-menu b{font:700 1.05rem var(--font-body)}.yk-menu small{display:block;font-weight:400;color:var(--vibe-muted-fg);font-size:.78rem;margin-top:.2rem}
.yk-menu span{font:400 1.1rem var(--font-display);color:var(--vibe-action-fg)}
.yk-tag{margin-top:2.4rem;padding:1.2rem 1.4rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;font-size:.9rem}
.yk-tag b{font-family:var(--font-display);font-weight:400;color:var(--vibe-chart-highlight)}
@media(max-width:620px){.yk-menu{grid-template-columns:1fr}}
`,
  body: () => `
<header class="yk-rail"><div class="yk-lamp">居酒屋</div><div class="yk-lamp">焼き鳥</div><div class="yk-lamp">日本酒</div><div class="yk-lamp">おでん</div><div class="yk-lamp">ハイボール</div></header>
<main class="yk-main">
  <h1><small>新宿 思い出横丁 · 18:00 – 24:00</small>灯りの路地、六席の店</h1>
  <p>Shoulder-width alley, charcoal smoke, and a master who remembers your first order. Six counter seats; the seventh is for whoever walks in last.</p>
  <div class="yk-menu">
    <div><b>つくね<small>Chicken meatball, tare glaze</small></b><span>420</span></div>
    <div><b>おでん盛り<small>Daikon, egg, konnyaku</small></b><span>680</span></div>
    <div><b>出汁巻き玉子<small>Rolled omelette, grated radish</small></b><span>550</span></div>
    <div><b>燗酒 一合<small>Warm sake, seasonal brew</small></b><span>700</span></div>
  </div>
  <div class="yk-tag"><span>カウンター六席 · 予約は受けません</span><b>のれんが出たら開店</b></div>
</main>`,
  div: () => `
<div class="lf-yk" data-lookfeel-div="dark-country-japan">
<style>
.lf-yk{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body);padding:.8rem 1rem 1.1rem;border-top:5px solid var(--vibe-border)}
.lf-yk-r{display:flex;gap:.8rem;justify-content:center;margin-bottom:.8rem}
.lf-yk-r span{padding:.9rem .4rem;border-radius:.5rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);writing-mode:vertical-rl;font:400 1rem var(--font-display);box-shadow:0 0 20px color-mix(in srgb,var(--vibe-action-fg) 45%,transparent)}
.lf-yk-r span:nth-child(even){background:var(--vibe-chart-highlight)}
.lf-yk p{margin:0;text-align:center;font:400 1.1rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-yk small{display:block;margin-top:.3rem;text-align:center;font-size:.72rem;color:var(--vibe-muted-fg)}
</style>
<div class="lf-yk-r"><span>居酒屋</span><span>焼き鳥</span><span>日本酒</span></div>
<p>灯りの路地、六席の店</p><small>Omoide Yokochō · 18:00 – 24:00</small>
</div>`,
};
