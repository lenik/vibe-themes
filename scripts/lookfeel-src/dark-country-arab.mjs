/** Arab (Dark) — Majlis al-Layl: desert-camp night coffee gathering, concentric rug layout. */
export default {
  fonts: "Reem+Kufi:wght@400;600&family=Cairo:wght@300;400;600&family=Aref+Ruqaa:wght@400;700",
  fontVars: `--font-display:"Aref Ruqaa","Amiri",serif;--font-body:"Cairo",system-ui,sans-serif;--font-kufi:"Reem Kufi",sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.ml-sky{position:relative;padding:2.4rem 1rem 0;text-align:center;overflow:hidden;background:var(--vibe-surface-bg)}
.ml-sky::before{content:"";position:absolute;inset:0;background:radial-gradient(circle,var(--vibe-chart-highlight) 0 1px,transparent 1.5px) 0 0/3.6rem 3rem,radial-gradient(circle,var(--vibe-muted-fg) 0 1px,transparent 1.5px) 1.5rem 1rem/4.4rem 3.7rem;opacity:.45}
.ml-moon{position:relative;display:inline-block;width:4rem;height:4rem;border-radius:50%;background:var(--vibe-chart-highlight);box-shadow:inset -1.1rem .2rem 0 0 var(--vibe-surface-bg),0 0 40px var(--vibe-quote-glow)}
.ml-sky h1{position:relative;margin:1rem 0 0;font:700 clamp(2.8rem,9vw,5.4rem)/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.ml-sky p{position:relative;max-width:30rem;margin:.8rem auto 0;line-height:1.9;font-weight:300;color:var(--vibe-muted-fg)}
.ml-dunes{position:relative;height:6rem;margin-top:1.4rem;background:var(--vibe-panel-bg);clip-path:ellipse(70% 100% at 30% 100%)}
.ml-rug{max-width:46rem;margin:-1rem auto 0;position:relative;padding:.6rem;background:var(--vibe-action-fg)}
.ml-rug>div{padding:.6rem;background:var(--vibe-card-bg)}
.ml-rug>div>div{padding:.6rem;background:var(--vibe-interval-fg)}
.ml-rug>div>div>div{padding:2rem clamp(1rem,4vw,2.4rem);background:var(--vibe-panel-bg)}
.ml-rug h2{margin:0 0 1.4rem;font:600 1.1rem var(--font-kufi);letter-spacing:.2em;text-align:center;text-transform:uppercase;color:var(--vibe-action-fg)}
.ml-step{display:grid;grid-template-columns:3rem 1fr;gap:1rem;padding:.9rem 0;border-bottom:1px solid var(--vibe-border)}
.ml-step:last-of-type{border:0}
.ml-step i{display:grid;place-items:center;width:2.6rem;height:2.6rem;transform:rotate(45deg);background:var(--vibe-action-fg);color:var(--vibe-window-bg);font:600 1rem var(--font-kufi);font-style:normal}
.ml-step i span{transform:rotate(-45deg)}
.ml-step b{font:700 1.4rem var(--font-display);color:var(--vibe-chart-highlight)}
.ml-step p{margin:.2rem 0 0;font-size:.88rem;line-height:1.75;font-weight:300;color:var(--vibe-muted-fg)}
.ml-end{max-width:46rem;margin:2rem auto 3rem;padding:1.2rem 1.5rem;text-align:center;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:400 1.35rem/1.7 var(--font-display)}
`,
  body: () => `
<header class="ml-sky">
  <span class="ml-moon" aria-hidden="true"></span>
  <h1>مجلس الليل</h1>
  <p>Wadi Rum, after the last jeep leaves. A circle of cushions around a coal fire, and a host who pours coffee only until you shake the cup.</p>
  <div class="ml-dunes"></div>
</header>
<main class="ml-rug"><div><div><div>
  <h2>طقس القهوة · The Coffee Ritual</h2>
  <div class="ml-step"><i><span>١</span></i><div><b>تحميص</b><p>Green beans roasted in a long-handled pan until the sand-coloured skin cracks and the smell reaches the next tent.</p></div></div>
  <div class="ml-step"><i><span>٢</span></i><div><b>دقّ</b><p>Pounded in a brass mortar; the rhythm tells the valley that guests have arrived.</p></div></div>
  <div class="ml-step"><i><span>٣</span></i><div><b>هيل</b><p>Cardamom, a thread of saffron, boiled thrice in a dallah with a swan-neck spout.</p></div></div>
  <div class="ml-step"><i><span>٤</span></i><div><b>ضيافة</b><p>A thimble-sized cup, served right to left. Shake it gently to say: enough, thank you.</p></div></div>
</div></div></div></main>
<div class="ml-end">النجوم أقرب في الصحراء، والحديث أطول</div>`,
  div: () => `
<div class="lf-ml" data-lookfeel-div="dark-country-arab">
<style>
.lf-ml{position:relative;padding:1.4rem 1rem 0;text-align:center;background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body);overflow:hidden}
.lf-ml i{display:inline-block;width:2.4rem;height:2.4rem;border-radius:50%;background:var(--vibe-chart-highlight);box-shadow:inset -.7rem .1rem 0 0 var(--vibe-surface-bg),0 0 24px var(--vibe-quote-glow)}
.lf-ml b{display:block;margin-top:.5rem;font:700 2.4rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-ml p{margin:.3rem 0 0;font-size:.78rem;font-weight:300;color:var(--vibe-muted-fg)}
.lf-ml-d{height:2.6rem;margin-top:.8rem;background:var(--vibe-panel-bg);clip-path:ellipse(70% 100% at 30% 100%)}
</style>
<i></i><b>مجلس الليل</b><p>Wadi Rum · coal fire, cardamom, a dallah</p><div class="lf-ml-d"></div>
</div>`,
};
