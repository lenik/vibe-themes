/** MS-DOS (Light) — daylight museum of the command line (visitor site). */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "VT323&family=IBM+Plex+Mono:wght@400;500;600",
  fontVars: `--font-display:"VT323","Courier New",monospace;--font-body:"IBM Plex Mono",ui-monospace,monospace;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);font-size:15px;line-height:1.55}
a{color:var(--vibe-action-fg)}
.mu-site{max-width:68rem;margin:0 auto;padding:1.2rem clamp(1rem,3vw,2rem) 2rem}
.mu-bar{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.35rem .8rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font:1.25rem/1 var(--font-display);letter-spacing:.04em}
.mu-bar nav{display:flex;gap:1.4rem;flex-wrap:wrap}
.mu-bar a{color:var(--vibe-window-bg);text-decoration:none}
.mu-bar a:hover,.mu-bar a[aria-current]{background:var(--vibe-window-bg);color:var(--vibe-action-fg);padding:0 .35rem;margin:0 -.35rem}
.mu-hall{display:grid;grid-template-columns:1.4fr 1fr;gap:1.4rem;margin-top:1.4rem}
.mu-frame{border:3px double var(--vibe-action-fg);background:var(--vibe-surface-bg);padding:1.6rem 1.8rem;position:relative}
.mu-frame::before{content:"EXHIBIT 001";position:absolute;top:-.75rem;left:1rem;background:var(--vibe-window-bg);padding:0 .5rem;font:1.1rem/1.2 var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:.12em}
.mu-frame h1{margin:.2rem 0 .6rem;font:400 clamp(3rem,8vw,5.4rem)/.85 var(--font-display);color:var(--vibe-action-fg);letter-spacing:.02em}
.mu-frame h1 span{color:var(--vibe-chart-highlight)}
.mu-frame p{margin:.6rem 0;max-width:34rem}
.mu-cmd{display:inline-block;margin-top:.6rem;padding:.35rem .8rem;background:var(--vibe-prompt-bg);border:1px solid var(--vibe-border);font-weight:500}
.mu-cmd::after{content:"_";animation:mu-blink 1s steps(1) infinite}
@keyframes mu-blink{50%{opacity:0}}
.mu-plaque{background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border:1px solid var(--vibe-quote-glow);padding:1.2rem 1.3rem;align-self:start}
.mu-plaque h2{margin:0 0 .5rem;font:1.6rem/1 var(--font-display);letter-spacing:.06em}
.mu-plaque dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:.25rem .9rem;font-size:.86rem}
.mu-plaque dt{font-weight:600}.mu-plaque dd{margin:0}
.mu-dir{margin-top:1.6rem;border:1px solid var(--vibe-border);background:var(--vibe-surface-bg)}
.mu-dir header{padding:.35rem .9rem;background:var(--vibe-interval-bg);color:var(--vibe-interval-fg);font-weight:600;font-size:.85rem;letter-spacing:.06em}
.mu-row{display:grid;grid-template-columns:7rem 5rem 1fr 7rem;gap:1rem;padding:.7rem .9rem;border-top:1px dashed var(--vibe-border);align-items:baseline}
.mu-row b{font:1.35rem/1 var(--font-display);color:var(--vibe-action-fg)}
.mu-row span{color:var(--vibe-muted-fg)}
.mu-row em{font-style:normal;text-align:right;color:var(--vibe-chart-highlight);font-weight:600}
.mu-wings{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-top:1.6rem}
.mu-card{padding:1.1rem 1.2rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-top:6px solid var(--vibe-action-fg)}
.mu-card h3{margin:0 0 .4rem;font:1.6rem/1 var(--font-display);color:var(--vibe-action-fg)}
.mu-card p{margin:0;font-size:.86rem;color:var(--vibe-muted-fg)}
.mu-foot{margin-top:1.8rem;padding-top:.8rem;border-top:3px double var(--vibe-border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;font-size:.78rem;color:var(--vibe-muted-fg)}
@media(max-width:760px){.mu-hall,.mu-wings{grid-template-columns:1fr}.mu-row{grid-template-columns:1fr 1fr}.mu-row span{grid-column:1/-1}}
`,
  body: () => `
<main class="mu-site">
  <div class="mu-bar"><span>C:\\MUSEUM&gt;</span>
    <nav aria-label="Primary"><a href="#hall" aria-current="page">HALL</a><a href="#dir">DIR /W</a><a href="#wings">WINGS</a><a href="#visit">VISIT</a></nav>
  </div>
  <section class="mu-hall" id="hall">
    <div class="mu-frame">
      <h1>The Prompt <span>Museum</span></h1>
      <p>Walk the corridors of the command line: 5¼-inch floppies under glass, a beige 386 you may actually type on, and a gift shop that sells only blinking cursors.</p>
      <p>Open Tuesday to Sunday. Please do not press the reset button on Exhibit 12.</p>
      <span class="mu-cmd">C:\\VISIT&gt; BOOK TICKETS</span>
    </div>
    <aside class="mu-plaque">
      <h2>VISITOR INFO</h2>
      <dl>
        <dt>Hours</dt><dd>10:00 – 17:30</dd>
        <dt>Adult</dt><dd>$6.40 (640K joke)</dd>
        <dt>Child</dt><dd>$3.20</dd>
        <dt>Café</dt><dd>Coffee.COM, toast.EXE</dd>
        <dt>Today</dt><dd>Guided tour: AUTOEXEC.BAT, 14:00</dd>
      </dl>
    </aside>
  </section>
  <section class="mu-dir" id="dir">
    <header>Directory of C:\\MUSEUM\\EXHIBITS</header>
    <div class="mu-row"><b>HIMEM.SYS</b><span>&lt;DIR&gt;</span><span>Extended memory, explained with a very long hallway.</span><em>Room 1</em></div>
    <div class="mu-row"><b>CONFIG.SYS</b><span>&lt;DIR&gt;</span><span>The famous editing desk. Bring your own IRQ.</span><em>Room 2</em></div>
    <div class="mu-row"><b>GORILLA.BAS</b><span>&lt;PLAY&gt;</span><span>Two terminals, one banana. Wind speed unknown.</span><em>Room 3</em></div>
    <div class="mu-row"><b>FORMAT.COM</b><span>&lt;WARN&gt;</span><span>Behind rope. Are you sure? (Y/N)</span><em>Room 4</em></div>
  </section>
  <section class="mu-wings" id="wings">
    <article class="mu-card"><h3>East Wing</h3><p>Floppy conservation lab. Watch a technician rescue a disk labeled "TAXES 91".</p></article>
    <article class="mu-card"><h3>Sound Hall</h3><p>The PC speaker orchestra plays hourly. Earplugs optional, nostalgia compulsory.</p></article>
    <article class="mu-card"><h3>School Trips</h3><p>Worksheets in plain ASCII. Teachers receive a free copy of DOSSHELL.</p></article>
  </section>
  <footer class="mu-foot" id="visit"><span>The Prompt Museum · 640 Kilobyte Lane</span><span>Press any key to continue</span></footer>
</main>`,
  div: () => `
<div class="lf-mu" data-lookfeel-div="light-ms-dos">
<style>
.lf-mu{font:13px/1.5 var(--font-body);color:var(--vibe-window-fg);background:var(--vibe-window-bg);padding:.8rem}
.lf-mu-bar{display:flex;justify-content:space-between;padding:.25rem .7rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font:1.15rem/1.2 var(--font-display);letter-spacing:.05em}
.lf-mu-hero{display:grid;grid-template-columns:1.3fr 1fr;gap:.8rem;margin-top:.8rem}
.lf-mu-box{border:3px double var(--vibe-action-fg);background:var(--vibe-surface-bg);padding:.9rem 1rem}
.lf-mu-box b{display:block;font:2.4rem/.9 var(--font-display);color:var(--vibe-action-fg)}
.lf-mu-box span{display:block;margin-top:.4rem;color:var(--vibe-muted-fg);font-size:.78rem}
.lf-mu-pl{background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border:1px solid var(--vibe-quote-glow);padding:.8rem 1rem;font-size:.76rem}
.lf-mu-pl b{font:1.2rem/1 var(--font-display)}
.lf-mu-dir{margin-top:.8rem;border:1px solid var(--vibe-border);background:var(--vibe-surface-bg)}
.lf-mu-dir div{display:flex;justify-content:space-between;gap:.6rem;padding:.35rem .7rem;border-top:1px dashed var(--vibe-border);font-size:.76rem}
.lf-mu-dir div:first-child{border:0;background:var(--vibe-interval-bg);color:var(--vibe-interval-fg);font-weight:600}
.lf-mu-dir b{font:1.1rem/1 var(--font-display);color:var(--vibe-action-fg)}
@media(max-width:600px){.lf-mu-hero{grid-template-columns:1fr}}
</style>
  <div class="lf-mu-bar"><span>C:\\MUSEUM&gt;</span><span>HALL · DIR · WINGS</span></div>
  <div class="lf-mu-hero">
    <div class="lf-mu-box"><b>The Prompt Museum</b><span>Floppies under glass, a beige 386 you may type on.</span></div>
    <div class="lf-mu-pl"><b>VISITOR INFO</b><br>10:00 – 17:30 · Adult $6.40<br>Tour: AUTOEXEC.BAT, 14:00</div>
  </div>
  <div class="lf-mu-dir">
    <div><span>Directory of C:\\MUSEUM\\EXHIBITS</span><span>4 rooms</span></div>
    <div><b>HIMEM.SYS</b><span>Room 1</span></div>
    <div><b>GORILLA.BAS</b><span>Room 3 · playable</span></div>
    <div><b>FORMAT.COM</b><span>Behind rope · (Y/N)</span></div>
  </div>
</div>`,
};
