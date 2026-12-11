/** Brasil (Dark) — Roda da Lapa: nocturnal samba setlist. */
export default {
  fonts: "Bebas+Neue&family=Mulish:ital,wght@0,400;0,600;1,400",
  fontVars: `--font-display:"Bebas Neue",Impact,sans-serif;--font-body:"Mulish",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.rl{max-width:54rem;margin:0 auto;padding:2.5rem 1.2rem 3rem}
.rl-head{display:flex;gap:1.5rem;align-items:flex-end;border-bottom:2px solid var(--vibe-action-fg);padding-bottom:1.2rem}
.rl-head h1{margin:0;font:400 clamp(3.4rem,11vw,7rem)/.85 var(--font-display);color:var(--vibe-chart-highlight);letter-spacing:.02em}
.rl-head p{margin:0;max-width:16rem;font-size:.85rem;line-height:1.5;color:var(--vibe-muted-fg)}
.rl-meta{display:flex;flex-wrap:wrap;gap:.5rem 2rem;padding:.8rem 0;font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:var(--vibe-action-fg)}
.rl-list{list-style:none;margin:1rem 0 0;padding:0;counter-reset:s}
.rl-list li{counter-increment:s;display:grid;grid-template-columns:3.2rem 1fr auto;align-items:baseline;gap:1rem;padding:1.1rem .5rem;border-bottom:1px dashed var(--vibe-border)}
.rl-list li::before{content:counter(s,decimal-leading-zero);font:400 2.2rem/1 var(--font-display);color:var(--vibe-action-fg)}
.rl-list strong{display:block;font:400 1.6rem/1.1 var(--font-display);letter-spacing:.03em;color:var(--vibe-window-fg)}
.rl-list span{font-size:.85rem;color:var(--vibe-muted-fg)}
.rl-list em{font-style:normal;font-size:.72rem;padding:.25rem .6rem;border:1px solid var(--vibe-border);border-radius:99px;color:var(--vibe-chart-highlight)}
.rl-list li:hover{background:var(--vibe-card-bg)}
.rl-bar{margin-top:2rem;padding:1.4rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);display:flex;justify-content:space-between;gap:1rem;align-items:center;flex-wrap:wrap}
.rl-bar q{font:italic 400 1.15rem/1.4 var(--font-body);max-width:30rem}
.rl-bar a{padding:.6rem 1.1rem;background:var(--vibe-action-fg);color:var(--vibe-window-bg);font-weight:600;text-decoration:none;font-size:.8rem;letter-spacing:.08em;text-transform:uppercase}
@media(max-width:560px){.rl-head{flex-direction:column;align-items:flex-start}.rl-list li{grid-template-columns:2.4rem 1fr}.rl-list em{display:none}}
`,
  body: () => `
<main class="rl">
  <header class="rl-head"><h1>Roda da Lapa</h1><p>Sexta, depois da meia-noite. Pandeiro, tantã, e uma mesa de bar que vira palco.</p></header>
  <div class="rl-meta"><span>Rua do Lavradio · Rio</span><span>Entrada: um prato de petisco</span><span>Aberta até o sol</span></div>
  <ol class="rl-list">
    <li><div><strong>Abre-alas no cavaquinho</strong><span>Dona Ivone puxa o primeiro samba de partido-alto.</span></div><em>23:40</em></li>
    <li><div><strong>Pandeiro de couro de cabra</strong><span>Mestre Bira afina o couro na brasa do bar.</span></div><em>00:30</em></li>
    <li><div><strong>Feijoada de madrugada</strong><span>Caldo preto, laranja e uma roda que não deixa ninguém sentado.</span></div><em>01:15</em></li>
    <li><div><strong>Tantã e coro da rua</strong><span>Quem passa na calçada responde o refrão.</span></div><em>02:00</em></li>
  </ol>
  <div class="rl-bar"><q>Aqui ninguém assiste — todo mundo é bateria.</q><a href="#">Reservar mesa</a></div>
</main>`,
  div: () => `
<div class="lf-rl" data-lookfeel-div="dark-country-brasil">
<style>
.lf-rl{padding:1.2rem 1rem;background:var(--vibe-surface-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.lf-rl h3{margin:0;font:400 2.6rem/.9 var(--font-display);color:var(--vibe-chart-highlight);border-bottom:2px solid var(--vibe-action-fg);padding-bottom:.6rem}
.lf-rl ul{list-style:none;margin:.5rem 0 0;padding:0}
.lf-rl li{display:flex;justify-content:space-between;gap:1rem;padding:.55rem 0;border-bottom:1px dashed var(--vibe-border);font-size:.82rem}
.lf-rl li b{font:400 1.15rem var(--font-display);letter-spacing:.03em}
.lf-rl li span{color:var(--vibe-action-fg);font-size:.72rem;letter-spacing:.1em}
</style>
<h3>Roda da Lapa</h3>
<ul><li><b>Abre-alas no cavaquinho</b><span>23:40</span></li><li><b>Pandeiro de couro</b><span>00:30</span></li><li><b>Feijoada de madrugada</b><span>01:15</span></li></ul>
</div>`,
};
