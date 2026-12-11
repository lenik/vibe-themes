/** Greece (Dark) — Taverna Ουρανός: courtyard taverna under the stars, string-light layout with shared-table menu. */
export default {
  fonts: "Yeseva+One&family=Commissioner:wght@300;400;600&family=Gaegu:wght@400;700",
  fontVars: `--font-display:"Yeseva One",Georgia,serif;--font-body:"Commissioner",system-ui,sans-serif;--font-hand:"Gaegu",cursive;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.ou-bulbs{position:relative;height:5rem;background:var(--vibe-surface-bg);overflow:hidden}
.ou-bulbs::before{content:"";position:absolute;left:-5%;right:-5%;top:.4rem;height:3rem;border-top:1px solid var(--vibe-border);border-radius:50%}
.ou-bulbs i{position:absolute;width:.8rem;height:1rem;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:var(--vibe-chart-highlight);box-shadow:0 0 18px 5px color-mix(in srgb,var(--vibe-action-fg) 70%,transparent)}
.ou-hero{position:relative;text-align:center;padding:1rem 1rem 3rem}
.ou-hero small{font-size:.7rem;letter-spacing:.4em;text-transform:uppercase;color:var(--vibe-action-fg)}
.ou-hero h1{margin:.5rem 0 0;font:400 clamp(2.8rem,9vw,6rem)/1 var(--font-display);color:var(--vibe-chart-highlight)}
.ou-hero h1 span{display:block;font:700 1.8rem var(--font-hand);color:var(--vibe-action-fg);margin-top:.3rem}
.ou-hero p{max-width:32rem;margin:1rem auto 0;line-height:1.8;font-weight:300;color:var(--vibe-muted-fg)}
.ou-table{max-width:58rem;margin:0 auto;padding:0 1.2rem;display:grid;grid-template-columns:1fr 1fr;gap:0}
.ou-col{padding:1.6rem 1.8rem;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.ou-col+.ou-col{background:var(--vibe-panel-bg);border-left:0}
.ou-col h2{margin:0 0 1rem;font:400 1.3rem var(--font-display);color:var(--vibe-chart-highlight);padding-bottom:.6rem;border-bottom:2px solid var(--vibe-action-fg)}
.ou-dish{display:flex;justify-content:space-between;gap:1rem;padding:.55rem 0;border-bottom:1px dotted var(--vibe-border)}
.ou-dish b{font-weight:600}.ou-dish small{display:block;font-weight:300;color:var(--vibe-muted-fg);font-size:.8rem;margin-top:.1rem}
.ou-dish span{font:700 1.15rem var(--font-hand);color:var(--vibe-action-fg)}
.ou-ouzo{max-width:58rem;margin:2rem auto 3rem;padding:1.3rem 1.6rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);display:flex;gap:1.4rem;align-items:center;flex-wrap:wrap}
.ou-ouzo b{font:400 1.8rem var(--font-display);color:var(--vibe-chart-highlight)}
.ou-ouzo span{flex:1;min-width:14rem;line-height:1.7;font-size:.92rem}
@media(max-width:700px){.ou-table{grid-template-columns:1fr}.ou-col+.ou-col{border-left:1px solid var(--vibe-border);border-top:0}}
`,
  body: () => `
<div class="ou-bulbs">${[8, 20, 32, 44, 56, 68, 80, 92]
    .map((l, i) => `<i style="left:${l}%;top:${i % 2 ? 2.7 : 2.1}rem"></i>`)
    .join("")}</div>
<header class="ou-hero"><small>Πλάκα · Αθήνα · από το 1962</small><h1>Ταβέρνα Ουρανός<span>Taverna Ouranos</span></h1><p>Fourteen tables in a courtyard under a lemon tree. Dishes arrive when they are ready, and are meant to be shared across the whole table, argument included.</p></header>
<section class="ou-table">
  <div class="ou-col"><h2>Μεζέδες</h2>
    <div class="ou-dish"><div><b>Τζατζίκι</b><small>Strained yoghurt, cucumber, garlic, oil</small></div><span>5€</span></div>
    <div class="ou-dish"><div><b>Χταπόδι ψητό</b><small>Charcoal octopus, oregano, lemon</small></div><span>14€</span></div>
    <div class="ou-dish"><div><b>Ντολμαδάκια</b><small>Vine-leaf rolls, rice and dill</small></div><span>7€</span></div></div>
  <div class="ou-col"><h2>Ψητά &amp; Ποτά</h2>
    <div class="ou-dish"><div><b>Παϊδάκια</b><small>Lamb chops, salt, wild thyme</small></div><span>16€</span></div>
    <div class="ou-dish"><div><b>Χωριάτικη</b><small>Tomato, feta slab, olives, caper leaf</small></div><span>8€</span></div>
    <div class="ou-dish"><div><b>Ούζο, καράφα</b><small>With cold water, it turns the colour of milk</small></div><span>9€</span></div></div>
</section>
<div class="ou-ouzo"><b>Κέφι</b><span>Music begins at ten, uninvited: a bouzouki player from the next table, then everyone's grandmother. Plates are for eating; dancing is optional but encouraged.</span></div>`,
  div: () => `
<div class="lf-ou" data-lookfeel-div="dark-country-greece">
<style>
.lf-ou{position:relative;padding:1.8rem 1rem 1.2rem;text-align:center;background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body);overflow:hidden}
.lf-ou i{position:absolute;top:.5rem;width:.6rem;height:.8rem;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:var(--vibe-chart-highlight);box-shadow:0 0 14px 4px color-mix(in srgb,var(--vibe-action-fg) 70%,transparent)}
.lf-ou i:nth-child(1){left:12%}.lf-ou i:nth-child(2){left:34%;top:.9rem}.lf-ou i:nth-child(3){left:58%}.lf-ou i:nth-child(4){left:80%;top:.9rem}
.lf-ou b{font:400 1.9rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-ou p{margin:.4rem 0 0;font-size:.78rem;font-weight:300;color:var(--vibe-muted-fg)}
.lf-ou span{display:inline-block;margin-top:.7rem;padding:.2rem .7rem;border-bottom:2px solid var(--vibe-action-fg);font:700 1.05rem var(--font-hand);color:var(--vibe-action-fg)}
</style>
<i></i><i></i><i></i><i></i><b>Ταβέρνα Ουρανός</b><p>Πλάκα · courtyard under a lemon tree</p><span>Ούζο, καράφα · 9€</span>
</div>`,
};
