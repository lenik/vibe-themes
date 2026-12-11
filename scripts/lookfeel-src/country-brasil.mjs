/** Brasil (Light) — Maré Alta: Bahia coastal journal with a tide table. */
export default {
  fonts: "Fraunces:ital,wght@0,400;0,700;1,400&family=Work+Sans:wght@400;500;600",
  fontVars: `--font-display:"Fraunces",Georgia,serif;--font-body:"Work Sans",system-ui,sans-serif;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.mh-bar{display:flex;justify-content:space-between;align-items:center;padding:.9rem clamp(1rem,4vw,3rem);font-size:.78rem;letter-spacing:.1em;text-transform:uppercase}
.mh-bar b{font:700 1.2rem/1 var(--font-display);letter-spacing:0;text-transform:none;color:var(--vibe-chart-highlight)}
.mh-bar nav{display:flex;gap:1.3rem}.mh-bar a{color:var(--vibe-muted-fg);text-decoration:none}
.mh-poster{position:relative;text-align:center;padding:5rem 1.2rem 9rem;background:linear-gradient(180deg,var(--vibe-surface-bg),var(--vibe-interval-bg));overflow:hidden}
.mh-sun{position:absolute;left:50%;top:2.2rem;width:12rem;height:12rem;margin-left:-6rem;border-radius:50%;background:radial-gradient(circle,var(--vibe-today-bg),transparent 70%);opacity:.9}
.mh-poster small{position:relative;font-size:.72rem;letter-spacing:.3em;text-transform:uppercase;color:var(--vibe-action-fg)}
.mh-poster h1{position:relative;margin:.8rem auto 0;max-width:15ch;font:700 clamp(2.6rem,7vw,5rem)/.98 var(--font-display);color:var(--vibe-chart-highlight)}
.mh-poster h1 i{font-weight:400;color:var(--vibe-action-fg)}
.mh-poster p{position:relative;max-width:34rem;margin:1.2rem auto 0;line-height:1.65;color:var(--vibe-muted-fg)}
.mh-wave{position:absolute;left:0;right:0;bottom:-1px;height:5rem;background:var(--vibe-window-bg);-webkit-mask:radial-gradient(1.6rem at 50% 0,#0000 98%,#000) 50% 0/3.2rem 100% repeat-x;mask:radial-gradient(1.6rem at 50% 0,#0000 98%,#000) 50% 0/3.2rem 100% repeat-x}
.mh-tide{max-width:62rem;margin:-3rem auto 0;position:relative;padding:0 1.2rem}
.mh-tide table{width:100%;border-collapse:collapse;background:var(--vibe-card-bg);border:1px solid var(--vibe-border)}
.mh-tide caption{text-align:left;padding:1rem 1.2rem;font:italic 400 1.4rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.mh-tide th{font-size:.65rem;letter-spacing:.16em;text-transform:uppercase;color:var(--vibe-action-fg);text-align:left;padding:.6rem 1.2rem;border-top:1px solid var(--vibe-border)}
.mh-tide td{padding:.85rem 1.2rem;border-top:1px solid var(--vibe-border);font-size:.92rem;color:var(--vibe-muted-fg)}
.mh-tide td:first-child{font:700 1.1rem var(--font-display);color:var(--vibe-window-fg)}
.mh-cols{display:grid;grid-template-columns:2fr 1fr;gap:2rem;max-width:62rem;margin:3rem auto;padding:0 1.2rem}
.mh-cols h2{font:700 1.7rem/1.1 var(--font-display);margin:0 0 .6rem;color:var(--vibe-chart-highlight)}
.mh-cols p{line-height:1.7;color:var(--vibe-muted-fg);margin:0 0 1rem}
.mh-cols aside{padding:1.3rem;background:var(--vibe-quote-bg);color:var(--vibe-quote-text);border-left:4px solid var(--vibe-action-fg);font:italic 400 1.25rem/1.4 var(--font-display)}
.mh-foot{padding:1.5rem;text-align:center;font-size:.75rem;color:var(--vibe-muted-fg);border-top:1px solid var(--vibe-border)}
@media(max-width:700px){.mh-cols{grid-template-columns:1fr}.mh-bar nav{display:none}.mh-tide th:nth-child(3),.mh-tide td:nth-child(3){display:none}}
`,
  body: () => `
<header class="mh-bar"><b>Maré Alta</b><nav><a href="#t">Marés</a><a href="#j">Diário</a><a href="#p">Pescadores</a></nav></header>
<section class="mh-poster">
  <div class="mh-sun"></div>
  <small>Itacaré · Costa do Cacau · diário de praia</small>
  <h1>Onde a jangada <i>sai</i> antes do café</h1>
  <p>Notas de quem acorda às quatro para ver o mar decidir o dia: redes remendadas, dendê na brasa, e o primeiro peixe contado em voz baixa.</p>
  <div class="mh-wave"></div>
</section>
<section class="mh-tide" id="t">
  <table>
    <caption>Tábua da semana</caption>
    <tr><th>Hora</th><th>Maré</th><th>No cais</th></tr>
    <tr><td>04:40</td><td>Baixa-mar, 0,3 m</td><td>Saída das jangadas</td></tr>
    <tr><td>10:55</td><td>Enchente forte</td><td>Moqueca na barraca da Dona Zefa</td></tr>
    <tr><td>16:20</td><td>Preamar, 2,1 m</td><td>Capoeira na areia firme</td></tr>
  </table>
</section>
<section class="mh-cols" id="j">
  <div><h2>Rede de sete nós</h2><p>Seu Raimundo ensina o nó que nunca cede: sete voltas, uma reza curta, e o náilon vira promessa. Ele cobra em histórias — três por nó.</p><p>Na volta, as crianças vendem cocada ainda morna, e o vento traz cheiro de coco queimado até a igreja do Bonfim.</p></div>
  <aside>“O mar não tem pressa, só horário.”<br><small style="font:500 .7rem var(--font-body);letter-spacing:.12em">— Seu Raimundo, mestre de rede</small></aside>
</section>
<footer class="mh-foot">Maré Alta · Itacaré, Bahia · feito à mão e a maré</footer>`,
  div: () => `
<div class="lf-mh" data-lookfeel-div="country-brasil">
<style>
.lf-mh{font-family:var(--font-body);background:var(--vibe-window-bg);color:var(--vibe-window-fg)}
.lf-mh-h{text-align:center;padding:1.6rem 1rem 2rem;background:linear-gradient(180deg,var(--vibe-surface-bg),var(--vibe-interval-bg))}
.lf-mh-h small{font-size:.62rem;letter-spacing:.24em;text-transform:uppercase;color:var(--vibe-action-fg)}
.lf-mh-h b{display:block;margin-top:.4rem;font:700 1.9rem/1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-mh-t{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--vibe-border);border-top:1px solid var(--vibe-border)}
.lf-mh-t div{background:var(--vibe-card-bg);padding:.7rem .8rem;font-size:.72rem;color:var(--vibe-muted-fg)}
.lf-mh-t strong{display:block;font:700 1rem var(--font-display);color:var(--vibe-window-fg)}
@media(max-width:560px){.lf-mh-t{grid-template-columns:1fr}}
</style>
<div class="lf-mh-h"><small>Itacaré · diário de praia</small><b>Maré Alta</b></div>
<div class="lf-mh-t"><div><strong>04:40</strong>Jangadas saem</div><div><strong>10:55</strong>Moqueca da Dona Zefa</div><div><strong>16:20</strong>Capoeira na areia</div></div>
</div>`,
};
