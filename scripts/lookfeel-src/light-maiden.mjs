/** Maiden (Light) — Rosewater & Co. Stationers: pen-pal letter paper with gilt rule and a stamp sidebar. */
export default {
  fonts: "Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=Pinyon+Script&family=Lato:wght@400;700",
  fontVars: `--font-display:"Cormorant Garamond",Georgia,serif;--font-body:"Lato",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.rw{max-width:68rem;margin:0 auto;padding:0 1.4rem 3rem}
.rw-masthead{padding:2.2rem 0 1.2rem;text-align:center;border-bottom:3px double var(--vibe-quote-glow)}
.rw-masthead h1{margin:0;font:italic 400 clamp(2.4rem,6vw,3.8rem)/1 "Pinyon Script",var(--font-display);color:var(--vibe-chart-highlight)}
.rw-masthead p{margin:.6rem 0 0;font:italic 400 1rem var(--font-display);color:var(--vibe-weekday-header);letter-spacing:.06em}
.rw-nav{display:flex;justify-content:center;gap:2rem;padding:.9rem 0;font-size:.7rem;font-weight:700;letter-spacing:.24em;text-transform:uppercase;border-bottom:1px solid var(--vibe-border)}
.rw-nav a{color:var(--vibe-action-fg);text-decoration:none}
.rw-main{display:grid;grid-template-columns:minmax(0,1fr) 17rem;gap:2.4rem;margin-top:2.2rem}
.rw-letter{position:relative;padding:2.4rem clamp(1.4rem,4vw,3.2rem);background:repeating-linear-gradient(180deg,transparent 0 1.9rem,color-mix(in srgb,var(--vibe-border) 55%,transparent) 1.9rem 2rem),var(--vibe-card-bg);border:1px solid var(--vibe-border);box-shadow:.4rem .5rem 0 var(--vibe-selected-bg)}
.rw-letter::before{content:"";position:absolute;left:3rem;top:0;bottom:0;width:1px;background:color-mix(in srgb,var(--vibe-action-fg) 45%,transparent)}
.rw-date{font:italic 400 1rem var(--font-display);color:var(--vibe-weekday-header);text-align:right}
.rw-letter h2{margin:1.4rem 0 .4rem 1.6rem;font:italic 600 2rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.rw-letter p{margin:.7rem 0 0 1.6rem;font:400 1.18rem/1.9rem var(--font-display);color:var(--vibe-window-fg)}
.rw-letter p:first-of-type::first-letter{float:left;font:italic 600 3.6rem/.8 var(--font-display);padding:.3rem .5rem 0 0;color:var(--vibe-quote-glow)}
.rw-sign{margin:1.4rem 0 0 1.6rem;font:italic 400 1.6rem "Pinyon Script",var(--font-display);color:var(--vibe-action-fg)}
.rw-side{display:flex;flex-direction:column;gap:1.2rem}
.rw-stamp{padding:1rem;background:var(--vibe-quote-bg);border:2px dashed var(--vibe-quote-glow);text-align:center}
.rw-stamp b{display:block;font:italic 600 1.2rem var(--font-display);color:var(--vibe-chart-highlight)}
.rw-stamp span{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.rw-box{padding:1.1rem 1.2rem;background:var(--vibe-panel-bg);border:1px solid var(--vibe-border)}
.rw-box h3{margin:0 0 .6rem;font:italic 600 1.15rem var(--font-display);color:var(--vibe-chart-highlight)}
.rw-box li{font-size:.86rem;line-height:1.5;margin:.35rem 0;color:var(--vibe-muted-fg)}
.rw-box ul{margin:0;padding-left:1.1rem}
.rw-foot{margin-top:2.6rem;padding-top:1rem;border-top:3px double var(--vibe-quote-glow);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem;font-size:.76rem;color:var(--vibe-muted-fg)}
@media(max-width:820px){.rw-main{grid-template-columns:1fr}.rw-letter::before{left:1.4rem}.rw-letter h2,.rw-letter p,.rw-sign{margin-left:1.2rem}}
`,
  body: () => `
<main class="rw">
  <header class="rw-masthead">
    <h1>Rosewater &amp; Co.</h1>
    <p>letters, nibs &amp; pressed things since the second spring</p>
  </header>
  <nav class="rw-nav"><a href="#letter">Letter of the week</a><a href="#paper">Papers</a><a href="#penpals">Pen-pals</a><a href="#shop">Shop</a></nav>
  <div class="rw-main">
    <article class="rw-letter" id="letter">
      <div class="rw-date">the ninth of May, a little after tea</div>
      <h2>Dearest Margaret,</h2>
      <p>The lilac has come into the back garden and I have pressed the first sprig between the pages of your last letter, where it will keep until you visit and can be told it was meant for you.</p>
      <p>I write on the pale paper now, the kind that takes ink gently. Mother says a lady should never rush a sentence, and I have begun to believe her, though I shall not tell her so.</p>
      <p>Send me the name of the book you spoke of. I will read it by the window with the gilt-edged lamp, and answer by Thursday, and enclose a ribbon.</p>
      <div class="rw-sign">Ever yours, Eleanor</div>
    </article>
    <aside class="rw-side" id="paper">
      <div class="rw-stamp"><span>No. 14 · rose wove</span><b>Rosewater Vellum</b><span>25 sheets · gilt deckle</span></div>
      <div class="rw-box" id="penpals"><h3>Pen-pals wanted</h3><ul><li>Lisbon — loves botany &amp; sealing wax</li><li>Kyoto — collects postmarks</li><li>Leeds — writes only on Sundays</li></ul></div>
      <div class="rw-box" id="shop"><h3>On the writing desk</h3><ul><li>Golden-nib dip pen</li><li>Olive-green ink, one ounce</li><li>Envelope liners in rose</li></ul></div>
    </aside>
  </div>
  <footer class="rw-foot"><span>Rosewater &amp; Co. Stationers · by post, by hand, by heart</span><span>Colophon · Wholesale · Write to us</span></footer>
</main>`,
  div: () => `
<div class="lf-rw" data-lookfeel-div="light-maiden">
<style>
.lf-rw{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1rem}
.lf-rw-h{text-align:center;padding-bottom:.6rem;border-bottom:3px double var(--vibe-quote-glow)}
.lf-rw-h b{display:block;font:italic 400 1.9rem/1 "Pinyon Script",var(--font-display);color:var(--vibe-chart-highlight)}
.lf-rw-h span{font:italic 400 .8rem var(--font-display);color:var(--vibe-weekday-header)}
.lf-rw-g{display:grid;grid-template-columns:1fr 8.5rem;gap:.8rem;margin-top:.8rem}
.lf-rw-l{padding:.8rem .9rem;background:repeating-linear-gradient(180deg,transparent 0 1.35rem,color-mix(in srgb,var(--vibe-border) 55%,transparent) 1.35rem 1.4rem),var(--vibe-card-bg);border:1px solid var(--vibe-border);font:400 .95rem/1.4rem var(--font-display)}
.lf-rw-l em{display:block;font:italic 600 1.15rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-rw-s{padding:.7rem;background:var(--vibe-quote-bg);border:2px dashed var(--vibe-quote-glow);text-align:center;font:italic 600 .95rem/1.2 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-rw-s small{display:block;margin-top:.3rem;font:400 .6rem var(--font-body);letter-spacing:.12em;text-transform:uppercase;color:var(--vibe-weekday-header)}
@media(max-width:560px){.lf-rw-g{grid-template-columns:1fr}}
</style>
  <div class="lf-rw-h"><b>Rosewater &amp; Co.</b><span>letters, nibs &amp; pressed things</span></div>
  <div class="lf-rw-g">
    <div class="lf-rw-l"><em>Dearest Margaret,</em>The lilac has come into the back garden and I have pressed the first sprig between your last letter.</div>
    <div class="lf-rw-s">Rosewater Vellum<small>25 sheets · gilt deckle</small></div>
  </div>
</div>`,
};
