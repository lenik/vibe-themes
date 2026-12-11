/** Turkey (Dark) — Fener Atölyesi: mosaic-lamp workshop in the Grand Bazaar after closing, jewel-glass grid. */
export default {
  fonts: "Cinzel+Decorative:wght@400;700&family=Mulish:wght@300;400;600&family=Lora:ital@1",
  fontVars: `--font-display:"Cinzel Decorative",Georgia,serif;--font-body:"Mulish",system-ui,sans-serif;--font-note:"Lora",Georgia,serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.fa-hall{position:relative;padding:3rem 1rem 6rem;text-align:center;background:linear-gradient(180deg,var(--vibe-surface-bg),var(--vibe-panel-bg));overflow:hidden}
.fa-chain{position:absolute;top:0;width:1px;background:var(--vibe-border)}
.fa-lamp{position:absolute;width:3.4rem;height:3.6rem;border-radius:50% 50% 45% 45%/30% 30% 70% 70%;border:2px solid var(--vibe-chart-highlight);background:
  conic-gradient(from 0deg at 50% 50%,var(--vibe-action-fg),var(--vibe-interval-fg),var(--vibe-weekday-header),var(--vibe-quote-glow),var(--vibe-action-fg));box-shadow:0 0 36px 6px color-mix(in srgb,var(--vibe-action-fg) 50%,transparent);animation:fa 6s ease-in-out infinite alternate}
@keyframes fa{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
.fa-l1{left:10%}.fa-l2{left:30%;animation-delay:-2s}.fa-l3{left:64%;animation-delay:-4s}.fa-l4{left:84%;animation-delay:-1s}
.fa-l1,.fa-l4{top:2rem}.fa-l2,.fa-l3{top:4rem}
.fa-hall small{position:relative;font-size:.7rem;letter-spacing:.4em;text-transform:uppercase;color:var(--vibe-action-fg)}
.fa-hall h1{position:relative;margin:.6rem 0 0;font:700 clamp(2.2rem,7vw,4.4rem)/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.fa-hall p{position:relative;max-width:30rem;margin:1rem auto 0;line-height:1.85;font-weight:300;color:var(--vibe-muted-fg)}
.fa-glass{max-width:56rem;margin:-3rem auto 0;position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:.3rem;padding:.6rem;background:var(--vibe-border)}
.fa-pane{padding:1.4rem 1rem;text-align:center;min-height:11rem;display:flex;flex-direction:column;justify-content:flex-end;color:var(--vibe-window-bg)}
.fa-pane:nth-child(1){background:var(--vibe-action-fg)}.fa-pane:nth-child(2){background:var(--vibe-interval-fg)}.fa-pane:nth-child(3){background:var(--vibe-weekday-header)}.fa-pane:nth-child(4){background:var(--vibe-quote-glow)}
.fa-pane b{font:700 1.05rem var(--font-display)}
.fa-pane span{margin-top:.4rem;font-size:.78rem;line-height:1.55;font-weight:600}
.fa-note{max-width:56rem;margin:2.5rem auto;padding:0 1.2rem;display:grid;grid-template-columns:1fr 1.3fr;gap:2rem}
.fa-note blockquote{margin:0;padding:1.3rem 1.4rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);font:italic 400 1.15rem/1.65 var(--font-note);border-left:3px solid var(--vibe-quote-glow)}
.fa-note p{margin:0;line-height:1.85;font-weight:300;color:var(--vibe-muted-fg)}
@media(max-width:720px){.fa-glass{grid-template-columns:1fr 1fr}.fa-note{grid-template-columns:1fr}}
`,
  body: () => `
<header class="fa-hall">
  <i class="fa-chain" style="left:11.5%;height:2rem"></i><i class="fa-chain" style="left:31.5%;height:4rem"></i><i class="fa-chain" style="left:65.5%;height:4rem"></i><i class="fa-chain" style="left:85.5%;height:2rem"></i>
  <i class="fa-lamp fa-l1"></i><i class="fa-lamp fa-l2"></i><i class="fa-lamp fa-l3"></i><i class="fa-lamp fa-l4"></i>
  <div style="padding-top:7rem"><small>Kapalıçarşı · Kuyumcular Sk. 14</small><h1>Fener Atölyesi</h1><p>The bazaar's gates close at seven; the glass-cutters' shutters stay half-open. In the back, Usta Mehmet Ali is still setting coloured shards in solder, one by one.</p></div>
</header>
<section class="fa-glass">
  <div class="fa-pane"><b>Kırmızı</b><span>Ruby, from broken bottles of the old Beykoz glassworks</span></div>
  <div class="fa-pane"><b>Turkuaz</b><span>Cut in triangles; the lamp throws a sea on the ceiling</span></div>
  <div class="fa-pane"><b>Zümrüt</b><span>Green glass set last so the light feels deeper</span></div>
  <div class="fa-pane"><b>Mor</b><span>Rare. A bride orders one before the wedding</span></div>
</section>
<section class="fa-note">
  <blockquote>“Işık camdan geçer, ama rengi insan verir.”<br><small style="font-style:normal">— Usta Mehmet Ali</small></blockquote>
  <p>Lamp-making apprentices start by sorting broken glass for a year. Only then do they hold the cutter. Visitors may cut one piece, set it in a shared lamp, and watch it come on at dusk beside forty others.</p>
</section>`,
  div: () => `
<div class="lf-fa" data-lookfeel-div="dark-country-turkey">
<style>
.lf-fa{background:linear-gradient(180deg,var(--vibe-surface-bg),var(--vibe-panel-bg));color:var(--vibe-window-fg);font-family:var(--font-body);padding:1.2rem 1rem 0;text-align:center}
.lf-fa b{font:700 1.6rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-fa p{margin:.4rem 0 .9rem;font-size:.76rem;font-weight:300;color:var(--vibe-muted-fg)}
.lf-fa-g{display:grid;grid-template-columns:repeat(4,1fr);gap:.2rem;padding:.3rem;background:var(--vibe-border)}
.lf-fa-g i{display:block;height:2.4rem}
.lf-fa-g i:nth-child(1){background:var(--vibe-action-fg)}.lf-fa-g i:nth-child(2){background:var(--vibe-interval-fg)}.lf-fa-g i:nth-child(3){background:var(--vibe-weekday-header)}.lf-fa-g i:nth-child(4){background:var(--vibe-quote-glow)}
</style>
<b>Fener Atölyesi</b><p>Kapalıçarşı · after the shutters</p><div class="lf-fa-g"><i></i><i></i><i></i><i></i></div>
</div>`,
};
