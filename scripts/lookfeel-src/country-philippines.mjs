/** Philippines (Light) — Sari-Sari ni Aling Nena: neighbourhood store & halo-halo stand, shopfront-shelf layout. */
export default {
  fonts: "Baloo+2:wght@400;600;800&family=Nunito:wght@400;600;700&family=Patrick+Hand",
  fontVars: `--font-display:"Baloo 2","Nunito",sans-serif;--font-body:"Nunito",system-ui,sans-serif;--font-hand:"Patrick Hand",cursive;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.sn-roof{display:flex;height:3.4rem;overflow:hidden}
.sn-roof i{flex:1 0 3rem;background:var(--vibe-action-fg);clip-path:polygon(0 0,100% 0,100% 55%,50% 100%,0 55%)}
.sn-roof i:nth-child(even){background:var(--vibe-surface-bg);border:0}
.sn-sign{text-align:center;padding:1rem 1rem .6rem}
.sn-sign h1{display:inline-block;margin:0;padding:.4rem 1.6rem;background:var(--vibe-chart-highlight);color:var(--vibe-window-bg);font:800 clamp(1.8rem,6vw,3.4rem)/1.1 var(--font-display);border-radius:.4rem;transform:rotate(-1deg);box-shadow:4px 4px 0 var(--vibe-action-fg)}
.sn-sign p{margin:.8rem 0 0;font:400 1.3rem var(--font-hand);color:var(--vibe-muted-fg)}
.sn-shelf{max-width:60rem;margin:1.2rem auto 0;padding:0 1.2rem}
.sn-row{display:grid;grid-template-columns:repeat(4,1fr);gap:.8rem;padding:1rem 1rem 0;border-bottom:8px solid var(--vibe-chart-highlight);background:var(--vibe-card-bg);border-left:2px solid var(--vibe-border);border-right:2px solid var(--vibe-border)}
.sn-item{padding:.9rem .7rem;text-align:center;border-radius:.8rem .8rem 0 0;background:var(--vibe-panel-bg);position:relative}
.sn-item:nth-child(2){background:var(--vibe-interval-bg);color:var(--vibe-interval-fg)}
.sn-item:nth-child(3){background:var(--vibe-quote-bg);color:var(--vibe-quote-text)}
.sn-item::before{content:attr(data-p);position:absolute;top:-.5rem;right:-.4rem;padding:.1rem .5rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font:800 .82rem var(--font-display);border-radius:99px;transform:rotate(6deg)}
.sn-item b{display:block;margin-top:.2rem;font:800 1.1rem var(--font-display)}
.sn-item span{font-size:.78rem;line-height:1.5;opacity:.85}
.sn-halo{max-width:60rem;margin:2rem auto 3rem;padding:0 1.2rem;display:grid;grid-template-columns:1fr 1.4rem 1fr;gap:1rem;align-items:center}
.sn-halo h2{margin:0 0 .4rem;font:800 1.7rem var(--font-display);color:var(--vibe-chart-highlight)}
.sn-halo p{margin:0;line-height:1.8;color:var(--vibe-muted-fg)}
.sn-glass{grid-column:1;height:11rem;border:3px solid var(--vibe-border);border-radius:.4rem .4rem 2.4rem 2.4rem;overflow:hidden;background:linear-gradient(180deg,var(--vibe-window-bg) 0 14%,var(--vibe-action-fg) 14% 32%,var(--vibe-interval-fg) 32% 50%,var(--vibe-weekday-header) 50% 68%,var(--vibe-quote-bg) 68% 86%,var(--vibe-chart-highlight) 86%)}
.sn-bar{grid-column:2;width:3px;height:6rem;background:var(--vibe-border);justify-self:center}
.sn-halo div:last-child{grid-column:3}
@media(max-width:720px){.sn-row{grid-template-columns:1fr 1fr}.sn-halo{grid-template-columns:1fr}.sn-bar{display:none}.sn-halo div:last-child{grid-column:1}}
`,
  body: () => `
<div class="sn-roof">${Array.from({ length: 16 }, () => `<i></i>`).join("")}</div>
<header class="sn-sign"><h1>Sari-Sari ni Aling Nena</h1><p>Bukas hanggang may bumibili · Barangay San Roque, Cebu</p></header>
<section class="sn-shelf"><div class="sn-row">
  <div class="sn-item" data-p="₱5"><b>Kape sachet</b><span>Three-in-one, stirred in a mug that has seen better years.</span></div>
  <div class="sn-item" data-p="₱10"><b>Pandesal</b><span>Warm at six, gone at seven, saved for regulars.</span></div>
  <div class="sn-item" data-p="₱2"><b>Kendi</b><span>Candy from a jar. Children pay in coins and promises.</span></div>
  <div class="sn-item" data-p="₱20"><b>Load &amp; yelo</b><span>Mobile credit and ice by the bag, no questions asked.</span></div>
</div></section>
<section class="sn-halo">
  <div class="sn-glass" aria-hidden="true"></div><i class="sn-bar"></i>
  <div><h2>Halo-halo, bawal ang hiya</h2><p>Shaved ice, sweet beans, leche flan, ube jam, a scoop of purple yam ice cream, and a spoon that digs deep. Mix it wildly — that's what “halo” means.</p></div>
</section>`,
  div: () => `
<div class="lf-sn" data-lookfeel-div="country-philippines">
<style>
.lf-sn{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-sn-r{display:flex;height:1.8rem;overflow:hidden}
.lf-sn-r i{flex:1 0 1.8rem;background:var(--vibe-action-fg);clip-path:polygon(0 0,100% 0,100% 55%,50% 100%,0 55%)}
.lf-sn-r i:nth-child(even){background:var(--vibe-surface-bg)}
.lf-sn-s{text-align:center;padding:1rem 1rem .8rem}
.lf-sn-s b{display:inline-block;padding:.3rem 1rem;background:var(--vibe-chart-highlight);color:var(--vibe-window-bg);font:800 1.3rem/1.1 var(--font-display);border-radius:.3rem;transform:rotate(-1deg);box-shadow:3px 3px 0 var(--vibe-action-fg)}
.lf-sn-s p{margin:.6rem 0 0;font:400 1.1rem var(--font-hand);color:var(--vibe-muted-fg)}
</style>
<div class="lf-sn-r">${Array.from({ length: 14 }, () => `<i></i>`).join("")}</div>
<div class="lf-sn-s"><b>Sari-Sari ni Aling Nena</b><p>Bukas hanggang may bumibili</p></div>
</div>`,
};
