/** Tomboy (Light) — Field Day Supply: a rec-league equipment catalog with hi-vis tape, tag labels and a sign-up sheet. */
export default {
  fonts: "Barlow+Condensed:wght@500;600;700;800&family=Barlow:wght@400;500;600&family=Special+Elite",
  fontVars: `--font-display:"Barlow Condensed",Impact,sans-serif;--font-body:"Barlow",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.fd-tape{height:.9rem;background:repeating-linear-gradient(-45deg,var(--vibe-quote-glow) 0 .9rem,var(--vibe-quote-text) .9rem 1.8rem)}
.fd-head{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;padding:1rem clamp(1rem,4vw,3rem);background:var(--vibe-panel-bg);border-bottom:2px solid var(--vibe-quote-text)}
.fd-head b{font:800 1.9rem/1 var(--font-display);text-transform:uppercase;letter-spacing:.02em;color:var(--vibe-action-fg)}
.fd-head b small{display:inline-block;margin-left:.6rem;padding:.15rem .5rem;font:600 .72rem var(--font-body);letter-spacing:.1em;background:var(--vibe-quote-glow);color:var(--vibe-quote-text);vertical-align:middle}
.fd-head nav{display:flex;gap:1.4rem;font:700 1rem var(--font-display);letter-spacing:.1em;text-transform:uppercase}
.fd-head nav a{color:var(--vibe-quote-text);text-decoration:none;border-bottom:3px solid transparent}
.fd-head nav a:first-child{border-color:var(--vibe-action-fg)}
.fd-hero{display:grid;grid-template-columns:1.4fr 1fr;gap:0;border-bottom:2px solid var(--vibe-quote-text)}
.fd-h1{padding:clamp(1.6rem,5vw,4rem);background:var(--vibe-selected-bg)}
.fd-h1 small{font:600 .85rem var(--font-display);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-chart-highlight)}
.fd-h1 h1{margin:.4rem 0 .8rem;font:800 clamp(3rem,9vw,6.4rem)/.86 var(--font-display);text-transform:uppercase;color:var(--vibe-quote-text);letter-spacing:-.01em}
.fd-h1 h1 em{font-style:normal;background:var(--vibe-quote-glow);padding:0 .15em}
.fd-h1 p{margin:0;max-width:30rem;font-size:1.05rem;line-height:1.55;color:var(--vibe-chart-highlight)}
.fd-sheet{padding:1.6rem;background:var(--vibe-card-bg);border-left:2px solid var(--vibe-quote-text);font-family:"Special Elite",monospace}
.fd-sheet h2{margin:0 0 .8rem;font:700 1.3rem var(--font-display);text-transform:uppercase;letter-spacing:.06em}
.fd-sheet li{display:flex;justify-content:space-between;gap:.6rem;padding:.4rem 0;border-bottom:1px dashed var(--vibe-border);font-size:.86rem;list-style:none}
.fd-sheet ul{margin:0;padding:0}
.fd-sheet li i{font-style:normal;padding:0 .4rem;border:1.5px solid var(--vibe-action-fg);color:var(--vibe-action-fg);font-size:.7rem;align-self:center}
.fd-cat{padding:2.4rem clamp(1rem,4vw,3rem)}
.fd-cat h2{margin:0 0 1.2rem;font:800 2rem var(--font-display);text-transform:uppercase;color:var(--vibe-quote-text)}
.fd-items{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}
.fd-item{position:relative;padding:1.4rem 1rem 1rem;background:var(--vibe-card-bg);border:2px solid var(--vibe-quote-text);box-shadow:.35rem .35rem 0 var(--vibe-border)}
.fd-item::before{content:"";position:absolute;top:.6rem;left:.6rem;width:.55rem;height:.55rem;border-radius:50%;border:2px solid var(--vibe-quote-text)}
.fd-item b{display:block;margin:.6rem 0 .3rem;font:700 1.35rem/1 var(--font-display);text-transform:uppercase}
.fd-item span{font-size:.85rem;color:var(--vibe-muted-fg)}
.fd-item em{display:inline-block;margin-top:.8rem;padding:.15rem .5rem;background:var(--vibe-action-fg);color:var(--vibe-prompt-bg);font:700 .9rem var(--font-display);font-style:normal;letter-spacing:.06em}
.fd-item:nth-child(2) em{background:var(--vibe-interval-fg)}
.fd-item:nth-child(3) em{background:var(--vibe-chart-highlight)}
.fd-item:nth-child(4) em{background:var(--vibe-quote-glow);color:var(--vibe-quote-text)}
.fd-foot{padding:1rem clamp(1rem,4vw,3rem) 1.6rem;background:var(--vibe-quote-text);color:var(--vibe-prompt-bg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;font:600 .9rem var(--font-display);letter-spacing:.08em;text-transform:uppercase}
@media(max-width:820px){.fd-hero{grid-template-columns:1fr}.fd-sheet{border-left:0;border-top:2px solid var(--vibe-quote-text)}.fd-items{grid-template-columns:1fr 1fr}}
`,
  body: () => `
<div class="fd">
  <div class="fd-tape"></div>
  <header class="fd-head"><b>Field Day Supply <small>EST. 2009</small></b><nav aria-label="Primary"><a href="#gear">Gear</a><a href="#league">League</a><a href="#fields">Fields</a><a href="#sheet">Sign up</a></nav></header>
  <section class="fd-hero">
    <div class="fd-h1"><small>Spring season · open registration</small><h1>Play like<br>nobody's <em>watching</em></h1><p>Pickup soccer, rec softball, Sunday ultimate. Worn canvas, good cleats, and a bench with room for everyone who showed up.</p></div>
    <aside class="fd-sheet" id="sheet"><h2>Sign-up sheet</h2><ul><li>R. Okafor — striker <i>IN</i></li><li>J. "Tank" Moreno — keeper <i>IN</i></li><li>Dee &amp; Sam — midfield <i>IN</i></li><li>Priya — flexible <i>IN</i></li><li>You — ______ <i>?</i></li></ul></aside>
  </section>
  <section class="fd-cat" id="gear">
    <h2>This season's kit</h2>
    <div class="fd-items">
      <article class="fd-item"><b>Canvas bib set</b><span>Washed cotton, numbered, stays put through a tackle.</span><br><em>$28</em></article>
      <article class="fd-item"><b>Indigo track jacket</b><span>Reflective piping for the walk home after practice.</span><br><em>$64</em></article>
      <article class="fd-item"><b>Hi-vis shin tape</b><span>Orange, loud, and 40 yards of it per roll.</span><br><em>$6</em></article>
      <article class="fd-item"><b>Locker kit duffel</b><span>Fits two pairs of boots and a day-old sandwich.</span><br><em>$42</em></article>
    </div>
  </section>
  <footer class="fd-foot" id="league"><span>Field Day Supply · rec league outfitters</span><span>Fields map · Returns · Coaches' portal</span></footer>
</div>`,
  div: () => `
<div class="lf-fd" data-lookfeel-div="light-tomboy">
<style>
.lf-fd{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-fd-tape{height:.6rem;background:repeating-linear-gradient(-45deg,var(--vibe-quote-glow) 0 .6rem,var(--vibe-quote-text) .6rem 1.2rem)}
.lf-fd-t{display:flex;justify-content:space-between;padding:.6rem 1rem;background:var(--vibe-panel-bg);border-bottom:2px solid var(--vibe-quote-text);font:800 1.3rem var(--font-display);text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-fd-t span{font:600 .75rem var(--font-display);letter-spacing:.1em;color:var(--vibe-quote-text);align-self:center}
.lf-fd-g{display:grid;grid-template-columns:repeat(3,1fr);gap:.6rem;padding:.9rem 1rem}
.lf-fd-g div{padding:.7rem;background:var(--vibe-card-bg);border:2px solid var(--vibe-quote-text);box-shadow:.2rem .2rem 0 var(--vibe-border);font:700 1rem/1 var(--font-display);text-transform:uppercase}
.lf-fd-g div em{display:block;margin-top:.4rem;font:600 .8rem var(--font-body);color:var(--vibe-action-fg);font-style:normal}
</style>
  <div class="lf-fd-tape"></div>
  <div class="lf-fd-t">Field Day Supply<span>SPRING KIT</span></div>
  <div class="lf-fd-g"><div>Canvas bib set<em>$28</em></div><div>Indigo track jacket<em>$64</em></div><div>Hi-vis shin tape<em>$6</em></div></div>
</div>`,
};
