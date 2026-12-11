/** Thailand (Dark) — Krathong Studio: Loy Krathong float-making night workshop, stepwise craft sheet. */
export default {
  fonts: "Kanit:wght@300;400;600&family=Mali:ital,wght@0,400;0,600;1,400",
  fontVars: `--font-display:"Kanit",sans-serif;--font-body:"Mali","Kanit",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.kt-water{position:relative;height:17rem;overflow:hidden;background:linear-gradient(180deg,var(--vibe-surface-bg),var(--vibe-panel-bg))}
.kt-water::before{content:"";position:absolute;inset:55% 0 0;background:repeating-linear-gradient(180deg,var(--vibe-border) 0 1px,transparent 1px .9rem);opacity:.7}
.kt-logo{position:absolute;left:clamp(1rem,5vw,4rem);top:1.4rem;font:600 1.3rem var(--font-display);letter-spacing:.1em;color:var(--vibe-chart-highlight)}
.kt-logo small{display:block;font:300 .7rem var(--font-body);letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-muted-fg)}
.kt-float{position:absolute;bottom:2.4rem;width:6rem;height:3.4rem;border-radius:0 0 50% 50%/0 0 100% 100%;background:var(--vibe-interval-bg);border:1px solid var(--vibe-border)}
.kt-float::before{content:"";position:absolute;left:50%;bottom:100%;width:.35rem;height:2rem;margin-left:-.18rem;background:var(--vibe-chart-highlight);box-shadow:0 -14px 24px 6px var(--vibe-action-fg);border-radius:.2rem}
.kt-float::after{content:"";position:absolute;left:50%;bottom:60%;width:4.4rem;height:2rem;margin-left:-2.2rem;border-radius:50% 50% 0 0;background:var(--vibe-action-fg);opacity:.7}
.kt-float:nth-of-type(1){left:12%}.kt-float:nth-of-type(2){left:46%;bottom:1.4rem;transform:scale(1.2)}.kt-float:nth-of-type(3){left:76%;bottom:3rem;transform:scale(.8)}
.kt-title{padding:2rem clamp(1rem,5vw,4rem) .5rem}
.kt-title h1{margin:0;font:600 clamp(2rem,5.5vw,3.4rem)/1.15 var(--font-display);color:var(--vibe-chart-highlight)}
.kt-title p{max-width:32rem;margin:.8rem 0 0;line-height:1.8;color:var(--vibe-muted-fg);font-size:.95rem}
.kt-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;padding:1.5rem clamp(1rem,5vw,4rem) 3rem}
.kt-steps article{padding:1.2rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border);border-radius:1.6rem 1.6rem .4rem 1.6rem}
.kt-steps article:nth-child(even){border-radius:1.6rem 1.6rem 1.6rem .4rem;background:var(--vibe-panel-bg)}
.kt-steps em{display:inline-grid;place-items:center;width:2rem;height:2rem;border-radius:50%;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font:600 .9rem var(--font-display);font-style:normal}
.kt-steps b{display:block;margin:.7rem 0 .3rem;font:600 1.15rem var(--font-display)}
.kt-steps p{margin:0;font-size:.82rem;line-height:1.7;color:var(--vibe-muted-fg)}
.kt-wish{margin:0 clamp(1rem,5vw,4rem) 3rem;padding:1.2rem 1.6rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border-radius:2rem;font:italic 400 1.1rem/1.6 var(--font-body);text-align:center}
@media(max-width:820px){.kt-steps{grid-template-columns:1fr 1fr}}@media(max-width:480px){.kt-steps{grid-template-columns:1fr}}
`,
  body: () => `
<header class="kt-water">
  <div class="kt-logo">ร้านกระทงแสงจันทร์<small>Krathong Studio · Chiang Mai</small></div>
  <div class="kt-float"></div><div class="kt-float"></div><div class="kt-float"></div>
</header>
<section class="kt-title"><h1>ทำกระทงหนึ่งใบ, ปล่อยความกังวลหนึ่งเรื่อง</h1><p>Every November we fold banana-leaf cones by lamplight and send them down the Ping. Come at six; we finish when the candles do.</p></section>
<section class="kt-steps">
  <article><em>1</em><b>พับใบตอง</b><p>Fold banana leaf into a star-edged skirt, pinned with bamboo splinters.</p></article>
  <article><em>2</em><b>ตัดฐานหยวก</b><p>Slice a banana-trunk disc so the float rides level and calm.</p></article>
  <article><em>3</em><b>จัดดอกไม้</b><p>Marigold, orchid, and jasmine; the more crowded, the kinder the wish.</p></article>
  <article><em>4</em><b>ธูปเทียน</b><p>Light one candle, three incense sticks, and speak softly before letting go.</p></article>
</section>
<div class="kt-wish">“สายน้ำรับฟังสิ่งที่เราไม่ได้พูดกับใคร”</div>`,
  div: () => `
<div class="lf-kt" data-lookfeel-div="dark-country-thai">
<style>
.lf-kt{position:relative;padding:1.2rem 1.2rem 1rem;background:linear-gradient(180deg,var(--vibe-surface-bg),var(--vibe-panel-bg));color:var(--vibe-window-fg);font-family:var(--font-body);overflow:hidden}
.lf-kt b{font:600 1.3rem var(--font-display);color:var(--vibe-chart-highlight)}
.lf-kt p{margin:.4rem 0 1.8rem;font-size:.8rem;line-height:1.7;color:var(--vibe-muted-fg);max-width:20rem}
.lf-kt i{position:absolute;right:2.2rem;bottom:.8rem;width:4rem;height:2.2rem;border-radius:0 0 50% 50%/0 0 100% 100%;background:var(--vibe-interval-bg);border:1px solid var(--vibe-border)}
.lf-kt i::before{content:"";position:absolute;left:50%;bottom:100%;width:.25rem;height:1.3rem;margin-left:-.12rem;background:var(--vibe-chart-highlight);box-shadow:0 -10px 18px 5px var(--vibe-action-fg);border-radius:.2rem}
</style>
<b>ร้านกระทงแสงจันทร์</b><p>Banana-leaf, marigold, one candle. Six o'clock on the Ping.</p><i></i>
</div>`,
};
