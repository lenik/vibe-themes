/** Femboy (Dark) — Nightroom: a bedroom-hours playlist zine with a chat-thread layout and screen-glow rail. */
export default {
  fonts: "Nunito+Sans:wght@300;400;600;700&family=Fraunces:ital,wght@0,400;1,400&family=IBM+Plex+Mono:wght@400",
  fontVars: `--font-display:"Fraunces",Georgia,serif;--font-body:"Nunito Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.nr{max-width:44rem;margin:0 auto;min-height:100vh;background:var(--vibe-window-bg);border-left:1px solid var(--vibe-border);border-right:1px solid var(--vibe-border);position:relative}
.nr::before{content:"";position:absolute;left:0;right:0;top:0;height:14rem;background:radial-gradient(ellipse at 50% 0,color-mix(in srgb,var(--vibe-quote-glow) 30%,transparent),transparent 70%);pointer-events:none}
.nr-bar{position:relative;display:flex;justify-content:space-between;align-items:center;padding:1.1rem 1.4rem;border-bottom:1px solid var(--vibe-border)}
.nr-bar b{font:italic 400 1.4rem var(--font-display);color:var(--vibe-chart-highlight)}
.nr-bar span{font:400 .72rem "IBM Plex Mono",monospace;color:var(--vibe-weekday-header)}
.nr-intro{position:relative;padding:2.4rem 1.4rem 1.4rem}
.nr-intro small{font:400 .72rem "IBM Plex Mono",monospace;letter-spacing:.1em;color:var(--vibe-action-fg)}
.nr-intro h1{margin:.5rem 0 .6rem;font:italic 400 clamp(2.2rem,7vw,3.2rem)/1.05 var(--font-display);color:var(--vibe-chart-highlight)}
.nr-intro p{margin:0;max-width:30rem;line-height:1.65;color:var(--vibe-quote-text)}
.nr-chat{position:relative;display:flex;flex-direction:column;gap:.7rem;padding:1rem 1.4rem 2rem}
.nr-time{align-self:center;font:400 .68rem "IBM Plex Mono",monospace;color:var(--vibe-muted-fg)}
.nr-b{max-width:80%;padding:.7rem 1rem;border-radius:1.2rem;font-size:.95rem;line-height:1.5}
.nr-b.in{align-self:flex-start;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-bottom-left-radius:.3rem;color:var(--vibe-quote-text)}
.nr-b.out{align-self:flex-end;background:var(--vibe-selected-bg);border:1px solid color-mix(in srgb,var(--vibe-action-fg) 40%,transparent);border-bottom-right-radius:.3rem;color:var(--vibe-window-fg)}
.nr-b b{display:block;margin-bottom:.1rem;font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:var(--vibe-action-fg)}
.nr-list{margin:0 1.4rem;padding:.4rem 0;border:1px solid var(--vibe-border);border-radius:1rem;background:var(--vibe-panel-bg);position:relative}
.nr-track{display:grid;grid-template-columns:2rem 1fr auto;gap:.8rem;align-items:center;padding:.7rem 1rem;border-bottom:1px solid var(--vibe-border)}
.nr-track:last-child{border:0}
.nr-track i{font:400 .78rem "IBM Plex Mono",monospace;font-style:normal;color:var(--vibe-muted-fg)}
.nr-track b{display:block;font-weight:600;font-size:.94rem}
.nr-track span{font-size:.78rem;color:var(--vibe-muted-fg)}
.nr-track em{font:400 .74rem "IBM Plex Mono",monospace;font-style:normal;color:var(--vibe-chart-highlight)}
.nr-track.on{background:var(--vibe-quote-bg)}
.nr-track.on i{color:var(--vibe-action-fg)}
.nr-foot{position:relative;margin-top:2rem;padding:1.2rem 1.4rem 2rem;border-top:1px solid var(--vibe-border);font:400 .72rem "IBM Plex Mono",monospace;color:var(--vibe-muted-fg);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem}
`,
  body: () => `
<main class="nr">
  <header class="nr-bar"><b>Nightroom</b><span>vol. 9 · 01:12 am · lamp on low</span></header>
  <section class="nr-intro">
    <small>a playlist zine for the hours after midnight</small>
    <h1>Come sit on the bed, the screen is warm</h1>
    <p>Soft songs, long texts, a knitted blanket. Nine tracks for people who are awake because they want to be.</p>
  </section>
  <div class="nr-chat" aria-label="Thread">
    <div class="nr-time">tonight · 12:48</div>
    <div class="nr-b in"><b>Kit</b>are you still up? i made you a list</div>
    <div class="nr-b out"><b>You</b>always. play the slow one first</div>
    <div class="nr-b in"><b>Kit</b>the one with the music-box intro. it sounds like pink socks</div>
    <div class="nr-b out"><b>You</b>perfect. then the one from the rain video</div>
  </div>
  <section class="nr-list" id="list">
    <div class="nr-track on"><i>01</i><div><b>Pillow Talk</b><span>Mauve Hours</span></div><em>3:42</em></div>
    <div class="nr-track"><i>02</i><div><b>White Socks, Tile Floor</b><span>Kit &amp; the Lamps</span></div><em>2:58</em></div>
    <div class="nr-track"><i>03</i><div><b>Oversized Sweater</b><span>Hush Machine</span></div><em>4:10</em></div>
    <div class="nr-track"><i>04</i><div><b>Screen Glow</b><span>Late Bloomer</span></div><em>3:21</em></div>
  </section>
  <footer class="nr-foot"><span>Nightroom zine · made on a phone, under a duvet</span><span>submit a track · archive · quiet hours</span></footer>
</main>`,
  div: () => `
<div class="lf-nr" data-lookfeel-div="dark-femboy">
<style>
.lf-nr{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:1rem 1.1rem;background-image:radial-gradient(ellipse at 50% 0,color-mix(in srgb,var(--vibe-quote-glow) 28%,transparent),transparent 70%)}
.lf-nr-h{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:.6rem;border-bottom:1px solid var(--vibe-border)}
.lf-nr-h b{font:italic 400 1.2rem var(--font-display);color:var(--vibe-chart-highlight)}.lf-nr-h span{font:400 .62rem "IBM Plex Mono",monospace;color:var(--vibe-weekday-header)}
.lf-nr-c{display:flex;flex-direction:column;gap:.45rem;margin-top:.8rem}
.lf-nr-c div{max-width:78%;padding:.5rem .8rem;border-radius:1rem;font-size:.82rem}
.lf-nr-c .i{background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-bottom-left-radius:.25rem;color:var(--vibe-quote-text)}
.lf-nr-c .o{align-self:flex-end;background:var(--vibe-selected-bg);border:1px solid color-mix(in srgb,var(--vibe-action-fg) 40%,transparent);border-bottom-right-radius:.25rem}
</style>
  <div class="lf-nr-h"><b>Nightroom</b><span>01:12 am · lamp on low</span></div>
  <div class="lf-nr-c"><div class="i">are you still up? i made you a list</div><div class="o">always. play the slow one first</div><div class="i">the one with the music-box intro</div></div>
</div>`,
};
