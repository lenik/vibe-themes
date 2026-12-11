/** Liaozhai (Dark) — ghost-and-fox romance zine, lantern-lit, with vertical story scrolls. */

/** @type {import("./_types.mjs").LookfeelDesign} */
export default {
  fonts: "Ma+Shan+Zheng&family=Noto+Serif+SC:wght@300;400;600;700",
  fontVars: `--font-display:"Ma Shan Zheng","Noto Serif SC",serif;--font-body:"Noto Serif SC","Songti SC",serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font:300 15px/1.9 var(--font-body)}
.lz{max-width:68rem;margin:0 auto;padding:0 clamp(1.2rem,4vw,2.5rem) 3rem}
.lz-top{display:flex;justify-content:space-between;align-items:center;padding:1.4rem 0;gap:1rem;flex-wrap:wrap}
.lz-seal{display:flex;align-items:center;gap:.9rem}
.lz-seal i{display:flex;align-items:center;justify-content:center;width:3rem;height:3rem;border:2px solid var(--vibe-action-fg);color:var(--vibe-action-fg);font:400 1.7rem var(--font-display);font-style:normal;transform:rotate(-4deg)}
.lz-seal b{font:400 1.9rem/1 var(--font-display);letter-spacing:.2em}
.lz-seal small{display:block;font:300 .64rem var(--font-body);letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-muted-fg);margin-top:.3rem}
.lz-top nav{display:flex;gap:1.6rem;font-size:.82rem;letter-spacing:.2em}
.lz-top a{color:var(--vibe-muted-fg);text-decoration:none}
.lz-hero{position:relative;display:grid;grid-template-columns:1fr auto;gap:2rem;padding:2.5rem 0 3rem;border-top:1px solid var(--vibe-border);border-bottom:1px solid var(--vibe-border);overflow:hidden}
.lz-moon{position:absolute;right:22%;top:12%;width:7rem;height:7rem;border-radius:50%;background:radial-gradient(circle at 40% 40%,var(--vibe-chart-highlight),var(--vibe-quote-glow) 70%);opacity:.18;filter:blur(1px)}
.lz-copy{position:relative}
.lz-copy small{font-size:.74rem;letter-spacing:.3em;color:var(--vibe-interval-fg)}
.lz-copy h1{margin:.6rem 0 1rem;font:400 clamp(3rem,8vw,5.8rem)/1.05 var(--font-display);color:var(--vibe-chart-highlight)}
.lz-copy h1 em{display:block;font:300 1.05rem var(--font-body);font-style:normal;letter-spacing:.34em;color:var(--vibe-window-fg);margin-top:.8rem}
.lz-copy p{margin:0 0 1.3rem;max-width:30rem;color:var(--vibe-muted-fg)}
.lz-copy a{display:inline-block;padding:.6rem 1.5rem;border:1px solid var(--vibe-action-fg);color:var(--vibe-action-fg);text-decoration:none;letter-spacing:.2em;font-size:.82rem}
.lz-vert{writing-mode:vertical-rl;font:400 2rem/1.7 var(--font-display);letter-spacing:.3em;color:var(--vibe-interval-fg);height:20rem;border-left:1px solid var(--vibe-border);padding-left:1.2rem;position:relative}
.lz-tales{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;padding-top:2rem}
.lz-tale{position:relative;padding:1.6rem 1.4rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);display:grid;grid-template-columns:auto 1fr;gap:1.1rem}
.lz-tale::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--vibe-interval-fg)}
.lz-tale:nth-child(2)::before{background:var(--vibe-action-fg)}
.lz-tale:nth-child(3)::before{background:var(--vibe-quote-glow)}
.lz-tale .v{writing-mode:vertical-rl;font:400 1.6rem/1.2 var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:.2em}
.lz-tale h3{margin:0 0 .3rem;font:600 1.05rem var(--font-body);letter-spacing:.06em}
.lz-tale span{font-size:.72rem;letter-spacing:.18em;color:var(--vibe-interval-fg)}
.lz-tale p{margin:.5rem 0 0;font-size:.86rem;color:var(--vibe-muted-fg);line-height:1.8}
.lz-note{margin-top:2rem;padding:1.4rem 1.8rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border:1px solid var(--vibe-border);display:grid;grid-template-columns:auto 1fr;gap:1.4rem;align-items:center}
.lz-note b{font:400 2.4rem var(--font-display);color:var(--vibe-quote-glow)}
.lz-foot{margin-top:1.4rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem;font-size:.76rem;letter-spacing:.14em;color:var(--vibe-muted-fg)}
@media(max-width:820px){.lz-hero,.lz-tales{grid-template-columns:1fr}.lz-vert{display:none}}
`,
  body: () => `
<main class="lz">
  <header class="lz-top">
    <div class="lz-seal"><i>狐</i><div><b>夜 · 雨 · 狐</b><small>a ghost-romance zine in the Liaozhai tradition</small></div></div>
    <nav aria-label="Primary"><a href="#">本期 Issue</a><a href="#tales">故事 Tales</a><a href="#">过期 Back</a><a href="#">投稿 Submit</a></nav>
  </header>
  <section class="lz-hero">
    <div class="lz-moon" aria-hidden="true"></div>
    <div class="lz-copy">
      <small>Issue 09 · the seventh month</small>
      <h1>夜雨寄狐<em>RAIN, A FOX, AND A LAMP LEFT ON</em></h1>
      <p>Scholars who lose their way, fox-maidens who borrow a face for one winter, and the temple bells that ring when no one is pulling the rope. We reprint, retell, and sometimes forgive.</p>
      <a href="#tales">Read this issue</a>
    </div>
    <div class="lz-vert" aria-hidden="true">灯火阑珊处<br>有人等你</div>
  </section>
  <section class="lz-tales" id="tales">
    <article class="lz-tale"><div class="v">画皮</div><div><span>TALE 01 · 12 MIN</span><h3>The Painted Skin</h3><p>A scholar brings home a pale beauty who is, by the second page, not quite what she seems. Retold with a kinder ending.</p></div></article>
    <article class="lz-tale"><div class="v">聂小倩</div><div><span>TALE 02 · 18 MIN</span><h3>Nie Xiaoqian</h3><p>A ghost girl in an abandoned temple, an honest traveller, and a sword that stays in its sheath.</p></div></article>
    <article class="lz-tale"><div class="v">婴宁</div><div><span>TALE 03 · 9 MIN</span><h3>Ying Ning, laughing</h3><p>She never stops laughing, and the garden never stops blooming. What does it cost to learn to cry?</p></div></article>
  </section>
  <aside class="lz-note"><b>Ⅸ</b><span>Editor's note: please leave a lamp lit near the window when you read. We don't promise anything will arrive — only that, if it does, it will be polite.</span></aside>
  <footer class="lz-foot"><span>夜雨寄狐 · printed in small runs, mailed in grey envelopes</span><span>Subscribe · 订阅 · Submit a tale</span></footer>
</main>`,
  div: () => `
<div class="lf-lz" data-lookfeel-div="dark-liaozhai">
<style>
.lf-lz{font:300 13.5px/1.8 var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg);padding:.9rem 1.1rem}
.lf-lz-t{display:flex;align-items:center;gap:.7rem}
.lf-lz-t i{display:flex;align-items:center;justify-content:center;width:2.2rem;height:2.2rem;border:2px solid var(--vibe-action-fg);color:var(--vibe-action-fg);font:400 1.2rem var(--font-display);font-style:normal;transform:rotate(-4deg)}
.lf-lz-t b{font:400 1.35rem var(--font-display);letter-spacing:.2em}
.lf-lz-t span{margin-left:auto;font-size:.62rem;letter-spacing:.24em;color:var(--vibe-muted-fg)}
.lf-lz-h{margin-top:.7rem;padding:.8rem 0;border-top:1px solid var(--vibe-border);border-bottom:1px solid var(--vibe-border);display:flex;justify-content:space-between;gap:1rem}
.lf-lz-h h3{margin:0;font:400 2.4rem/1.05 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-lz-h p{margin:.3rem 0 0;font-size:.76rem;color:var(--vibe-muted-fg)}
.lf-lz-h i{writing-mode:vertical-rl;font:400 1.2rem/1.5 var(--font-display);font-style:normal;letter-spacing:.3em;color:var(--vibe-interval-fg)}
.lf-lz-r{display:flex;gap:.5rem;margin-top:.7rem}
.lf-lz-r div{flex:1;padding:.4rem .6rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-left:3px solid var(--vibe-interval-fg);font-size:.72rem;color:var(--vibe-muted-fg)}
.lf-lz-r b{font:400 1.1rem var(--font-display);color:var(--vibe-chart-highlight);display:block}
@media(max-width:560px){.lf-lz-r{flex-direction:column}}
</style>
  <div class="lf-lz-t"><i>狐</i><b>夜雨寄狐</b><span>ISSUE 09</span></div>
  <div class="lf-lz-h"><div><h3>夜雨寄狐</h3><p>Rain, a fox, and a lamp left on.</p></div><i>灯火阑珊处<br>有人等你</i></div>
  <div class="lf-lz-r"><div><b>画皮</b>The Painted Skin</div><div><b>聂小倩</b>Nie Xiaoqian</div><div><b>婴宁</b>Ying Ning, laughing</div></div>
</div>`,
};
