/** March (Light) — Holi splash gallery: powder-burst hero, photographer's wall, gulaal swatch shop. */
export default {
  fonts: "Yatra+One&family=Poppins:wght@400;500;600",
  fontVars: `--font-display:"Yatra One","Noto Serif Devanagari",serif;--font-body:"Poppins",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.hl-top{position:sticky;top:0;z-index:5;display:flex;justify-content:space-between;align-items:center;padding:.8rem clamp(1rem,4vw,3rem);background:color-mix(in srgb,var(--vibe-window-bg) 82%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--vibe-border)}
.hl-top b{font:400 1.6rem/1 var(--font-display);color:var(--vibe-action-fg)}
.hl-top nav{display:flex;gap:1.1rem;font-size:.8rem;font-weight:500}
.hl-top a{color:var(--vibe-muted-fg);text-decoration:none}
.hl-burst{position:relative;overflow:hidden;min-height:min(78vh,38rem);display:flex;align-items:center;padding:3rem clamp(1.2rem,6vw,5rem);background:var(--vibe-surface-bg)}
.hl-burst::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 18% 30%,var(--vibe-action-fg) 0 9%,transparent 24%),radial-gradient(circle at 82% 22%,var(--vibe-chart-highlight) 0 10%,transparent 26%),radial-gradient(circle at 68% 78%,var(--vibe-interval-bg) 0 12%,transparent 30%),radial-gradient(circle at 30% 85%,var(--vibe-quote-glow) 0 10%,transparent 28%),radial-gradient(circle at 50% 50%,var(--vibe-prompt-bg) 0 8%,transparent 30%);opacity:.9}
.hl-burst>div{position:relative;max-width:34rem;padding:1.6rem 1.8rem;background:color-mix(in srgb,var(--vibe-card-bg) 88%,transparent);backdrop-filter:blur(6px);border:2px solid var(--vibe-window-fg);box-shadow:.6rem .6rem 0 var(--vibe-action-fg)}
.hl-burst small{font-size:.68rem;letter-spacing:.24em;text-transform:uppercase;font-weight:600;color:var(--vibe-action-fg)}
.hl-burst h1{margin:.5rem 0 .7rem;font:400 clamp(3rem,9vw,6.4rem)/.95 var(--font-display)}
.hl-burst p{margin:0;font-size:.98rem;line-height:1.7;color:var(--vibe-muted-fg)}
.hl-wall{padding:2.6rem clamp(1rem,4vw,3rem)}
.hl-wall h2,.hl-shop h2{margin:0 0 1.2rem;font:400 1.9rem var(--font-display)}
.hl-mason{columns:4 13rem;column-gap:.9rem}
.hl-pic{position:relative;break-inside:avoid;margin:0 0 .9rem;overflow:hidden;border:2px solid var(--vibe-window-fg)}
.hl-pic i{display:block}
.hl-pic figcaption{position:absolute;left:0;bottom:0;right:0;padding:.5rem .7rem;font-size:.7rem;font-weight:500;background:var(--vibe-card-bg);border-top:2px solid var(--vibe-window-fg)}
.hl-pic.a i{height:14rem;background:radial-gradient(circle at 30% 30%,var(--vibe-action-fg) 0 22%,transparent 23%),radial-gradient(circle at 72% 62%,var(--vibe-chart-highlight) 0 26%,transparent 27%),var(--vibe-prompt-bg)}
.hl-pic.b i{height:9rem;background:conic-gradient(from 20deg at 40% 55%,var(--vibe-quote-glow),var(--vibe-action-fg),var(--vibe-interval-bg),var(--vibe-quote-glow))}
.hl-pic.c i{height:17rem;background:radial-gradient(circle at 50% 22%,var(--vibe-interval-bg) 0 18%,transparent 19%),radial-gradient(circle at 20% 70%,var(--vibe-chart-highlight) 0 20%,transparent 21%),radial-gradient(circle at 80% 78%,var(--vibe-action-fg) 0 22%,transparent 23%),var(--vibe-surface-bg)}
.hl-pic.d i{height:11rem;background:linear-gradient(135deg,var(--vibe-chart-highlight),var(--vibe-quote-glow) 55%,var(--vibe-prompt-bg))}
.hl-shop{padding:0 clamp(1rem,4vw,3rem) 3rem}
.hl-sw{display:grid;grid-template-columns:repeat(5,1fr);gap:.7rem}
.hl-sw div{padding:.8rem;background:var(--vibe-card-bg);border:2px solid var(--vibe-window-fg);text-align:center}
.hl-sw i{display:block;height:3.4rem;border-radius:50%;margin-bottom:.6rem}
.hl-sw div:nth-child(1) i{background:var(--vibe-action-fg)}.hl-sw div:nth-child(2) i{background:var(--vibe-chart-highlight)}.hl-sw div:nth-child(3) i{background:var(--vibe-interval-bg)}.hl-sw div:nth-child(4) i{background:var(--vibe-quote-glow)}.hl-sw div:nth-child(5) i{background:var(--vibe-prompt-bg)}
.hl-sw b{display:block;font-size:.8rem}.hl-sw span{font-size:.68rem;color:var(--vibe-muted-fg)}
.hl-foot{padding:1rem clamp(1rem,4vw,3rem);font-size:.72rem;color:var(--vibe-muted-fg);border-top:1px solid var(--vibe-border)}
@media(max-width:700px){.hl-sw{grid-template-columns:repeat(2,1fr)}}
`,
  body: () => `
<main>
  <header class="hl-top"><b>होली</b><nav aria-label="Primary"><a href="#wall">Gallery</a><a href="#shop">Gulaal</a><a href="#wall">Where to play</a></nav></header>
  <section class="hl-burst">
    <div><small>Mathura · Vrindavan · Jaipur</small><h1>Holi<br>Hai!</h1><p>Colour first, questions later. Eight fields, nine photographers, one afternoon where nobody stays clean — see the faces behind the powder.</p></div>
  </section>
  <section class="hl-wall" id="wall">
    <h2>Splash gallery</h2>
    <div class="hl-mason">
      <figure class="hl-pic a"><i></i><figcaption>Lathmar lane · Barsana</figcaption></figure>
      <figure class="hl-pic b"><i></i><figcaption>Rooftop volley</figcaption></figure>
      <figure class="hl-pic c"><i></i><figcaption>Widows' Holi · Vrindavan</figcaption></figure>
      <figure class="hl-pic d"><i></i><figcaption>Thandai break</figcaption></figure>
      <figure class="hl-pic c"><i></i><figcaption>Children's turn · Jaipur</figcaption></figure>
      <figure class="hl-pic a"><i></i><figcaption>Dhol corner</figcaption></figure>
      <figure class="hl-pic d"><i></i><figcaption>After the wash</figcaption></figure>
      <figure class="hl-pic b"><i></i><figcaption>Gujiya trays</figcaption></figure>
    </div>
  </section>
  <section class="hl-shop" id="shop">
    <h2>Gulaal shelf — herbal only</h2>
    <div class="hl-sw">
      <div><i></i><b>Gulabi</b><span>rose petal · ₹120</span></div>
      <div><i></i><b>Haldi</b><span>turmeric · ₹90</span></div>
      <div><i></i><b>Neela</b><span>indigo · ₹140</span></div>
      <div><i></i><b>Hara</b><span>neem leaf · ₹110</span></div>
      <div><i></i><b>Narangi</b><span>palash · ₹100</span></div>
    </div>
  </section>
  <footer class="hl-foot">Oil your hair · wear old whites · keep phones in zip bags · Holi ki shubhkamnayein</footer>
</main>`,
  div: () => `
<div class="lf-hl" data-lookfeel-div="light-march">
<style>
.lf-hl{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-hl-b{position:relative;overflow:hidden;padding:1.3rem 1rem;background:var(--vibe-surface-bg)}
.lf-hl-b::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 15% 40%,var(--vibe-action-fg) 0 10%,transparent 26%),radial-gradient(circle at 85% 30%,var(--vibe-chart-highlight) 0 12%,transparent 28%),radial-gradient(circle at 60% 90%,var(--vibe-interval-bg) 0 12%,transparent 30%)}
.lf-hl-b div{position:relative;display:inline-block;padding:.8rem 1.1rem;background:var(--vibe-card-bg);border:2px solid var(--vibe-window-fg);box-shadow:.35rem .35rem 0 var(--vibe-action-fg)}
.lf-hl-b b{display:block;font:400 2.2rem/1 var(--font-display)}.lf-hl-b span{font-size:.68rem;color:var(--vibe-muted-fg)}
.lf-hl-r{display:grid;grid-template-columns:repeat(5,1fr);gap:.4rem;padding:.7rem 1rem 1rem}
.lf-hl-r i{height:2.4rem;border-radius:50%;border:2px solid var(--vibe-window-fg)}
.lf-hl-r i:nth-child(1){background:var(--vibe-action-fg)}.lf-hl-r i:nth-child(2){background:var(--vibe-chart-highlight)}.lf-hl-r i:nth-child(3){background:var(--vibe-interval-bg)}.lf-hl-r i:nth-child(4){background:var(--vibe-quote-glow)}.lf-hl-r i:nth-child(5){background:var(--vibe-prompt-bg)}
</style>
  <div class="lf-hl-b"><div><b>Holi Hai!</b><span>Splash gallery · Mathura to Jaipur</span></div></div>
  <div class="lf-hl-r"><i></i><i></i><i></i><i></i><i></i></div>
</div>`,
};
