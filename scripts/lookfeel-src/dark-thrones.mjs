/** Game of Thrones (Dark) — Citadel raven office: houses, sigils and realm dispatches. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Cinzel:wght@400;600;700;900&family=EB+Garamond:ital,wght@0,400;0,500;1,400",
  fontVars: `--font-display:"Cinzel",Georgia,serif;--font-body:"EB Garamond",Georgia,serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:400 18px/1.6 var(--font-body)}
.rv{max-width:72rem;margin:0 auto;padding:0 clamp(1.2rem,4vw,2.5rem) 3rem}
.rv-top{display:flex;justify-content:space-between;align-items:center;padding:1.3rem 0;border-bottom:1px solid var(--vibe-border);gap:1rem;flex-wrap:wrap}
.rv-top b{font:700 1.2rem var(--font-display);letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.rv-top b small{display:block;font:italic 400 .85rem var(--font-body);letter-spacing:.04em;text-transform:none;color:var(--vibe-muted-fg);margin-top:.2rem}
.rv-top nav{display:flex;gap:1.6rem;font:600 .78rem var(--font-display);letter-spacing:.2em;text-transform:uppercase}
.rv-top a{color:var(--vibe-muted-fg);text-decoration:none}
.rv-top a:first-child{color:var(--vibe-action-fg)}
.rv-hero{padding:4rem 0 3rem;text-align:center;position:relative}
.rv-hero::before{content:"";position:absolute;left:50%;top:0;width:34rem;height:34rem;max-width:100%;transform:translateX(-50%);background:radial-gradient(circle,var(--vibe-quote-bg),transparent 65%);opacity:.9;z-index:-1}
.rv-hero small{font:600 .74rem var(--font-display);letter-spacing:.4em;text-transform:uppercase;color:var(--vibe-quote-glow)}
.rv-hero h1{margin:.8rem 0 1rem;font:900 clamp(2.6rem,8vw,5.6rem)/.98 var(--font-display);letter-spacing:.06em;text-transform:uppercase}
.rv-hero h1 em{display:block;font-style:normal;color:var(--vibe-action-fg)}
.rv-hero p{max-width:34rem;margin:0 auto 1.6rem;font-style:italic;color:var(--vibe-muted-fg)}
.rv-btn{display:inline-block;padding:.7rem 2rem;border:2px solid var(--vibe-quote-glow);color:var(--vibe-quote-glow);text-decoration:none;font:700 .8rem var(--font-display);letter-spacing:.28em;text-transform:uppercase}
.rv-houses{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}
.rv-banner{position:relative;padding:3.6rem 1rem 2.4rem;text-align:center;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);clip-path:polygon(0 0,100% 0,100% 88%,50% 100%,0 88%)}
.rv-banner::before{content:"";position:absolute;left:50%;top:1.2rem;width:3.4rem;height:3.4rem;transform:translateX(-50%) rotate(45deg);border:2px solid var(--vibe-action-fg);background:var(--vibe-surface-bg)}
.rv-banner:nth-child(2)::before{border-color:var(--vibe-quote-glow);border-radius:50%}
.rv-banner:nth-child(3)::before{border-color:var(--vibe-interval-fg);border-radius:50% 0 50% 0}
.rv-banner:nth-child(4)::before{border-color:var(--vibe-chart-highlight);transform:translateX(-50%)}
.rv-banner b{display:block;font:700 1.1rem var(--font-display);letter-spacing:.14em;text-transform:uppercase}
.rv-banner em{display:block;margin:.3rem 0 .5rem;font-size:.9rem;color:var(--vibe-quote-glow)}
.rv-banner span{font-size:.82rem;color:var(--vibe-muted-fg)}
.rv-post{display:grid;grid-template-columns:1.3fr 1fr;gap:1.4rem;margin-top:1.6rem}
.rv-scroll{padding:1.6rem 1.8rem;background:var(--vibe-quote-bg);border:1px solid var(--vibe-quote-glow);color:var(--vibe-quote-text);position:relative}
.rv-scroll small{font:600 .7rem var(--font-display);letter-spacing:.28em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.rv-scroll h2{margin:.3rem 0 .6rem;font:700 1.5rem var(--font-display)}
.rv-scroll p{margin:.5rem 0}
.rv-scroll .sig{margin-top:1rem;padding-top:.8rem;border-top:1px solid var(--vibe-border);font-style:italic;font-size:.92rem;color:var(--vibe-muted-fg)}
.rv-log{padding:1.4rem;background:var(--vibe-surface-bg);border:1px solid var(--vibe-border)}
.rv-log h3{margin:0 0 .8rem;font:700 .86rem var(--font-display);letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-interval-fg)}
.rv-log div{display:flex;justify-content:space-between;gap:.8rem;padding:.5rem 0;border-bottom:1px solid var(--vibe-border);font-size:.95rem}
.rv-log div span{color:var(--vibe-muted-fg);font-style:italic}
.rv-foot{margin-top:1.8rem;text-align:center;font:600 .72rem var(--font-display);letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-muted-fg)}
@media(max-width:860px){.rv-houses{grid-template-columns:1fr 1fr}.rv-post{grid-template-columns:1fr}}
`,
  body: () => `
<main class="rv">
  <header class="rv-top"><b>Raven Office<small>Citadel dispatch hall · by order of the Conclave</small></b><nav aria-label="Primary"><a href="#">Dispatches</a><a href="#houses">Houses</a><a href="#">Map</a><a href="#">Send a raven</a></nav></header>
  <section class="rv-hero">
    <small>Seven Kingdoms · autumn long</small>
    <h1>The realm is<em>watching the sky</em></h1>
    <p>Letters, warnings and oaths borne by black wings between castle and keep. Read what the maesters read; keep what they forget.</p>
    <a class="rv-btn" href="#houses">Browse the great houses</a>
  </section>
  <section class="rv-houses" id="houses">
    <article class="rv-banner"><b>House Valmont</b><em>"Hold the Line"</em><span>Seat: Ironhold · Sigil: a barred gate</span></article>
    <article class="rv-banner"><b>House Aurel</b><em>"Gold Remembers"</em><span>Seat: The Sunspire · Sigil: a coin</span></article>
    <article class="rv-banner"><b>House Marrow</b><em>"Winter Comes Early"</em><span>Seat: Greymere · Sigil: a leaf</span></article>
    <article class="rv-banner"><b>House Stranne</b><em>"What Is Owed"</em><span>Seat: Highwater · Sigil: a tower</span></article>
  </section>
  <section class="rv-post">
    <article class="rv-scroll">
      <small>Raven letter · sealed in red wax</small>
      <h2>To the Lord of Greymere, from the Hand</h2>
      <p>The long summer has ended, and the south forgets quickly. Send grain by the kingsroad before the first snow; send men, if you can spare them; send word, if you cannot.</p>
      <p>The King's table is full and his councillors hungry. Do not trust the honeyed words of the Sunspire.</p>
      <div class="sig">Written at King's Landing, under the third bell</div>
    </article>
    <aside class="rv-log">
      <h3>Rookery log</h3>
      <div>Ironhold → Greymere <span>delivered</span></div>
      <div>Sunspire → The Wall <span>lost at sea</span></div>
      <div>Highwater → Citadel <span>in flight</span></div>
      <div>Unknown → Winterfell <span>no seal</span></div>
    </aside>
  </section>
  <footer class="rv-foot">Ravens are fed at dawn · do not stroke the messengers</footer>
</main>`,
  div: () => `
<div class="lf-rv" data-lookfeel-div="dark-thrones">
<style>
.lf-rv{font:400 15px/1.5 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.9rem 1.1rem}
.lf-rv-t{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:.5rem;border-bottom:1px solid var(--vibe-border)}
.lf-rv-t b{font:700 1rem var(--font-display);letter-spacing:.26em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.lf-rv-t span{font:italic 400 .76rem var(--font-body);color:var(--vibe-muted-fg)}
.lf-rv-h{text-align:center;padding:1rem 0 .6rem}
.lf-rv-h h3{margin:0;font:900 1.7rem/1 var(--font-display);letter-spacing:.06em;text-transform:uppercase}
.lf-rv-h h3 em{display:block;font-style:normal;color:var(--vibe-action-fg);font-size:.8em}
.lf-rv-b{display:grid;grid-template-columns:repeat(4,1fr);gap:.5rem}
.lf-rv-b div{padding:1.4rem .3rem 1rem;text-align:center;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);clip-path:polygon(0 0,100% 0,100% 86%,50% 100%,0 86%);font:700 .64rem var(--font-display);letter-spacing:.1em;text-transform:uppercase;position:relative}
.lf-rv-b div::before{content:"";position:absolute;left:50%;top:.45rem;width:.9rem;height:.9rem;transform:translateX(-50%) rotate(45deg);border:2px solid var(--vibe-action-fg)}
.lf-rv-b div:nth-child(2)::before{border-color:var(--vibe-quote-glow)}.lf-rv-b div:nth-child(3)::before{border-color:var(--vibe-interval-fg)}.lf-rv-b div:nth-child(4)::before{border-color:var(--vibe-chart-highlight)}
.lf-rv-s{margin-top:.7rem;padding:.6rem .9rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border:1px solid var(--vibe-quote-glow);font-size:.88rem}
@media(max-width:560px){.lf-rv-b{grid-template-columns:1fr 1fr}}
</style>
  <div class="lf-rv-t"><b>Raven Office</b><span>Citadel dispatch hall</span></div>
  <div class="lf-rv-h"><h3>The realm is<em>watching the sky</em></h3></div>
  <div class="lf-rv-b"><div>Valmont</div><div>Aurel</div><div>Marrow</div><div>Stranne</div></div>
  <div class="lf-rv-s">To the Lord of Greymere: send grain before the first snow.</div>
</div>`,
};
