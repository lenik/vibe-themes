/** Tycoon (Dark) — Suite 61: a penthouse members' club with a skyline hero, whisky flight and big-number board. */
export default {
  fonts: "Cinzel:wght@400;500;700&family=Montserrat:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@1,400",
  fontVars: `--font-display:"Cinzel",Georgia,serif;--font-body:"Montserrat",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-weight:300}
.s6-nav{display:flex;justify-content:space-between;align-items:center;padding:1.4rem clamp(1.2rem,5vw,4rem);position:absolute;left:0;right:0;z-index:5}
.s6-nav b{font:500 1.15rem var(--font-display);letter-spacing:.4em;color:var(--vibe-chart-highlight)}
.s6-nav nav{display:flex;gap:2rem;font-size:.68rem;letter-spacing:.28em;text-transform:uppercase;color:var(--vibe-weekday-header)}
.s6-nav nav a{color:inherit;text-decoration:none}
.s6-hero{position:relative;min-height:38rem;overflow:hidden;display:flex;align-items:center;padding:6rem clamp(1.2rem,5vw,4rem) 3rem;background:linear-gradient(180deg,var(--vibe-surface-bg),var(--vibe-window-bg) 70%)}
.s6-city{position:absolute;left:0;right:0;bottom:0;height:60%;background:
  linear-gradient(90deg,var(--vibe-panel-bg) 0 6%,transparent 6% 8%,var(--vibe-prompt-bg) 8% 15%,transparent 15% 17%,var(--vibe-panel-bg) 17% 22%,transparent 22% 24%,var(--vibe-card-bg) 24% 36%,transparent 36% 38%,var(--vibe-prompt-bg) 38% 44%,transparent 44% 46%,var(--vibe-panel-bg) 46% 58%,transparent 58% 60%,var(--vibe-card-bg) 60% 70%,transparent 70% 72%,var(--vibe-prompt-bg) 72% 80%,transparent 80% 82%,var(--vibe-panel-bg) 82% 100%);
  -webkit-mask:linear-gradient(180deg,transparent,#000 30%);mask:linear-gradient(180deg,transparent,#000 30%)}
.s6-city::before{content:"";position:absolute;inset:0;background:radial-gradient(circle,var(--vibe-quote-glow) 0 1px,transparent 1.5px) 0 0/22px 26px;opacity:.55}
.s6-copy{position:relative;max-width:36rem}
.s6-copy small{font-size:.7rem;letter-spacing:.36em;text-transform:uppercase;color:var(--vibe-action-fg)}
.s6-copy h1{margin:1rem 0;font:500 clamp(2.4rem,6vw,4.4rem)/1.08 var(--font-display);letter-spacing:.03em}
.s6-copy h1 em{font:italic 400 1.1em "Cormorant Garamond",serif;color:var(--vibe-chart-highlight);letter-spacing:0}
.s6-copy p{margin:0;line-height:1.8;color:var(--vibe-quote-text);max-width:28rem}
.s6-copy a{display:inline-block;margin-top:1.8rem;padding:.9rem 1.8rem;border:1px solid var(--vibe-action-fg);color:var(--vibe-action-fg);font-size:.68rem;letter-spacing:.3em;text-transform:uppercase;text-decoration:none}
.s6-board{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--vibe-border);border-bottom:1px solid var(--vibe-border);background:var(--vibe-panel-bg)}
.s6-num{padding:1.8rem 1.4rem;border-right:1px solid var(--vibe-border)}
.s6-num:last-child{border-right:0}
.s6-num b{display:block;font:500 2.6rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.s6-num span{display:block;margin-top:.5rem;font-size:.66rem;letter-spacing:.22em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.s6-flight{display:grid;grid-template-columns:1fr 1.2fr;gap:3rem;padding:3.4rem clamp(1.2rem,5vw,4rem)}
.s6-flight h2{margin:0 0 .8rem;font:500 1.6rem var(--font-display);letter-spacing:.08em;color:var(--vibe-action-fg)}
.s6-flight p{margin:0;line-height:1.8;color:var(--vibe-quote-text)}
.s6-glasses{display:flex;flex-direction:column}
.s6-glass{display:grid;grid-template-columns:3rem 1fr auto;gap:1rem;align-items:center;padding:1rem 0;border-bottom:1px solid var(--vibe-border)}
.s6-glass i{width:2.2rem;height:2.2rem;border-radius:0 0 50% 50%;background:linear-gradient(180deg,transparent 30%,var(--c) 30%);border:1px solid var(--vibe-action-fg)}
.s6-glass b{display:block;font:500 .96rem var(--font-display);letter-spacing:.06em}
.s6-glass span{font-size:.78rem;color:var(--vibe-muted-fg)}
.s6-glass em{font:italic 400 1.3rem "Cormorant Garamond",serif;color:var(--vibe-chart-highlight)}
.s6-foot{padding:1.4rem clamp(1.2rem,5vw,4rem) 2.4rem;border-top:1px solid var(--vibe-border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem;font-size:.66rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
@media(max-width:800px){.s6-board{grid-template-columns:1fr 1fr}.s6-flight{grid-template-columns:1fr}.s6-nav nav{display:none}}
`,
  body: () => `
<div class="s6">
  <header class="s6-nav"><b>SUITE 61</b><nav aria-label="Primary"><a href="#club">The club</a><a href="#flight">Cellar</a><a href="#members">Members</a><a href="#apply">Apply</a></nav></header>
  <section class="s6-hero" id="club">
    <div class="s6-city" aria-hidden="true"></div>
    <div class="s6-copy"><small>Private members · sixty-first floor</small><h1>Where the deal is done, <em>quietly</em></h1><p>Forty-one members, one terrace, a cellar older than the building. We keep the lights low and the phones lower.</p><a id="apply" href="#members">Request an introduction</a></div>
  </section>
  <section class="s6-board" id="members">
    <div class="s6-num"><b>41</b><span>members, no more</span></div>
    <div class="s6-num"><b>61F</b><span>above the harbour</span></div>
    <div class="s6-num"><b>1,904</b><span>bottles in the cellar</span></div>
    <div class="s6-num"><b>00:00</b><span>no closing hour</span></div>
  </section>
  <section class="s6-flight" id="flight">
    <div><h2>The evening flight</h2><p>Three pours, chosen by the sommelier to follow the weather and the mood of the table. Served neat, with a square of dark chocolate and no explanation.</p></div>
    <div class="s6-glasses">
      <div class="s6-glass" style="--c:var(--vibe-action-fg)"><i></i><div><b>Highland Reserve 21</b><span>amber, smoke, dried apricot</span></div><em>I</em></div>
      <div class="s6-glass" style="--c:var(--vibe-interval-fg)"><i></i><div><b>Speyside Cask 1998</b><span>honey, walnut, long finish</span></div><em>II</em></div>
      <div class="s6-glass" style="--c:var(--vibe-chart-highlight)"><i></i><div><b>Islay Midnight</b><span>peat, brine, a trace of cigar</span></div><em>III</em></div>
    </div>
  </section>
  <footer class="s6-foot"><span>Suite 61 · members' club · no photography</span><span>Dress code · Guests · Privacy</span></footer>
</div>`,
  div: () => `
<div class="lf-s6" data-lookfeel-div="dark-tycoon">
<style>
.lf-s6{font-family:var(--font-body);font-weight:300;background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-s6-t{display:flex;justify-content:space-between;padding:.9rem 1.2rem;font:500 .95rem var(--font-display);letter-spacing:.4em;color:var(--vibe-chart-highlight)}
.lf-s6-t span{font:400 .55rem var(--font-body);letter-spacing:.26em;text-transform:uppercase;color:var(--vibe-weekday-header);align-self:center}
.lf-s6-g{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--vibe-border);background:var(--vibe-panel-bg)}
.lf-s6-g div{padding:1rem 1rem;border-right:1px solid var(--vibe-border)}.lf-s6-g div:last-child{border:0}
.lf-s6-g b{display:block;font:500 1.6rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-s6-g span{font-size:.55rem;letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-muted-fg)}
</style>
  <div class="lf-s6-t">SUITE 61<span>Private members · 61st floor</span></div>
  <div class="lf-s6-g"><div><b>41</b><span>members</span></div><div><b>1,904</b><span>bottles</span></div><div><b>00:00</b><span>no closing hour</span></div></div>
</div>`,
};
