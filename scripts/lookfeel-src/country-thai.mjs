/** Thailand (Light) — Talat Nam Damnoen: floating-market morning with boat-lane strips. */
export default {
  fonts: "Prompt:wght@300;400;600;700&family=Sarabun:ital,wght@0,400;1,400",
  fontVars: `--font-display:"Prompt","Sarabun",sans-serif;--font-body:"Sarabun",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.nd-head{display:grid;grid-template-columns:1fr auto;gap:1rem;align-items:end;padding:2rem clamp(1rem,5vw,4rem) 1.2rem}
.nd-head h1{margin:0;font:700 clamp(2.4rem,7vw,4.6rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.nd-head h1 small{display:block;margin-top:.5rem;font:400 .85rem var(--font-body);letter-spacing:.2em;text-transform:uppercase;color:var(--vibe-action-fg)}
.nd-head time{padding:.6rem 1rem;border:1px solid var(--vibe-border);background:var(--vibe-card-bg);font:600 .9rem var(--font-display);color:var(--vibe-muted-fg)}
.nd-water{position:relative;margin:0 clamp(1rem,5vw,4rem);display:flex;flex-direction:column;gap:.9rem;padding:1.2rem 0;background:repeating-linear-gradient(180deg,transparent 0 2.3rem,var(--vibe-border) 2.3rem calc(2.3rem + 1px))}
.nd-lane{display:flex;align-items:center;gap:1.2rem}
.nd-lane:nth-child(even){flex-direction:row-reverse;text-align:right}
.nd-boat{flex:0 0 clamp(11rem,34vw,20rem);padding:.7rem 1rem;color:var(--vibe-window-bg);border-radius:.4rem .4rem 3rem 3rem/.4rem .4rem 1.4rem 1.4rem;font:600 1rem var(--font-display)}
.nd-lane:nth-child(1) .nd-boat{background:var(--vibe-action-fg)}
.nd-lane:nth-child(2) .nd-boat{background:var(--vibe-weekday-header)}
.nd-lane:nth-child(3) .nd-boat{background:var(--vibe-interval-fg)}
.nd-lane:nth-child(4) .nd-boat{background:var(--vibe-chart-highlight)}
.nd-boat small{display:block;font:400 .72rem var(--font-body);letter-spacing:.12em;opacity:.9}
.nd-lane p{margin:0;flex:1;font-size:.9rem;line-height:1.6;color:var(--vibe-muted-fg)}
.nd-note{display:grid;grid-template-columns:1fr 1.2fr;gap:2rem;max-width:60rem;margin:2.5rem auto;padding:0 1.2rem}
.nd-note blockquote{margin:0;padding:1.6rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:italic 400 1.3rem/1.5 var(--font-body);border-radius:0 2rem 0 2rem}
.nd-note div{padding:1.6rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.nd-note b{font:700 1.15rem var(--font-display);color:var(--vibe-chart-highlight)}
.nd-note p{margin:.5rem 0 0;line-height:1.7;font-size:.9rem;color:var(--vibe-muted-fg)}
@media(max-width:720px){.nd-note,.nd-head{grid-template-columns:1fr}.nd-lane,.nd-lane:nth-child(even){flex-direction:column;align-items:stretch;text-align:left}.nd-boat{flex-basis:auto}.nd-water{background:none}}
`,
  body: () => `
<header class="nd-head"><h1>ตลาดน้ำดำเนิน<small>Damnoen Saduak · ทุกเช้า 06:30</small></h1><time>ลำคลองเปิด · 06:30–11:00</time></header>
<section class="nd-water">
  <div class="nd-lane"><div class="nd-boat">ก๋วยเตี๋ยวเรือ<small>boat noodles · ฿40</small></div><p>Pork broth ladled from a stove balanced at the stern. The vendor passes bowls hand to hand across three boats.</p></div>
  <div class="nd-lane"><div class="nd-boat">มะพร้าวย่าง<small>grilled coconut · ฿30</small></div><p>Young coconuts halved over charcoal until the meat goes caramel. Sweet smoke follows the canal for a mile.</p></div>
  <div class="nd-lane"><div class="nd-boat">ข้าวเหนียวมะม่วง<small>mango sticky rice · ฿70</small></div><p>Nam dok mai mango, coconut cream, a toasted mung-bean crunch. The boat leaves when it sells out.</p></div>
  <div class="nd-lane"><div class="nd-boat">ผลไม้เรือ<small>fruit boat · ฿50</small></div><p>Rambutan, mangosteen, and a pomelo she peels by thumb while you decide.</p></div>
</section>
<section class="nd-note"><blockquote>“ซื้อของที่พายมาถึงเรา ไม่ต้องไปหาไหน”<br><small>Buy what paddles up to you.</small></blockquote><div><b>Rower's etiquette</b><p>Wave gently, never grab a gunwale. Hand coins in the basket on the pole. If your boat tips, laugh first.</p></div></section>`,
  div: () => `
<div class="lf-nd" data-lookfeel-div="country-thai">
<style>
.lf-nd{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body);padding:1rem}
.lf-nd h4{margin:0 0 .7rem;font:700 1.6rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-nd-l{display:flex;align-items:center;gap:.7rem;margin-bottom:.5rem;font-size:.78rem;color:var(--vibe-muted-fg)}
.lf-nd-l span{flex:0 0 8.5rem;padding:.4rem .7rem;color:var(--vibe-window-bg);border-radius:.3rem .3rem 1.4rem 1.4rem/.3rem .3rem .8rem .8rem;font:600 .85rem var(--font-display)}
.lf-nd-l:nth-of-type(1) span{background:var(--vibe-action-fg)}.lf-nd-l:nth-of-type(2) span{background:var(--vibe-weekday-header)}.lf-nd-l:nth-of-type(3) span{background:var(--vibe-interval-fg)}
</style>
<h4>ตลาดน้ำดำเนิน</h4>
<div class="lf-nd-l"><span>ก๋วยเตี๋ยวเรือ</span>boat noodles · ฿40</div><div class="lf-nd-l"><span>มะพร้าวย่าง</span>grilled coconut · ฿30</div><div class="lf-nd-l"><span>ข้าวเหนียวมะม่วง</span>mango sticky rice · ฿70</div>
</div>`,
};
