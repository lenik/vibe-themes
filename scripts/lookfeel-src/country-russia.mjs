/** Russia (Light) — Dacha Samovar: summer-cottage journal with a carved-frame centrepiece. */
export default {
  fonts: "Lora:ital,wght@0,500;0,700;1,500&family=PT+Sans:wght@400;700&family=Marck+Script",
  fontVars: `--font-display:"Lora",Georgia,serif;--font-body:"PT Sans",system-ui,sans-serif;--font-script:"Marck Script",cursive;`,
  css: `
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{background:var(--vibe-window-bg);color:var(--vibe-window-fg);font-family:var(--font-body)}
.dc-top{display:flex;justify-content:center;gap:2rem;padding:1rem;background:var(--vibe-panel-bg);border-bottom:1px solid var(--vibe-border);font-size:.78rem;letter-spacing:.12em;text-transform:uppercase}
.dc-top a{color:var(--vibe-muted-fg);text-decoration:none}.dc-top a:first-child{color:var(--vibe-action-fg)}
.dc-frame{max-width:56rem;margin:2.5rem auto;padding:1.2rem;border:2px solid var(--vibe-action-fg);outline:2px solid var(--vibe-border);outline-offset:-10px;background:var(--vibe-card-bg);position:relative}
.dc-frame::before,.dc-frame::after{content:"";position:absolute;top:-1px;height:1.1rem;left:0;right:0;background:repeating-linear-gradient(90deg,var(--vibe-action-fg) 0 .6rem,transparent .6rem 1.2rem);opacity:.75;clip-path:polygon(0 0,100% 0,100% 40%,0 40%)}
.dc-frame::after{top:auto;bottom:-1px;transform:scaleY(-1)}
.dc-inner{display:grid;grid-template-columns:1fr 1fr;gap:2rem;padding:2.4rem 1.6rem;align-items:center}
.dc-inner h1{margin:0;font:700 clamp(2rem,5vw,3.2rem)/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.dc-inner h1 em{display:block;margin-top:.4rem;font:400 1.6rem var(--font-script);font-style:normal;color:var(--vibe-action-fg)}
.dc-inner p{margin:1rem 0 0;line-height:1.75;color:var(--vibe-muted-fg)}
.dc-sam{justify-self:center;position:relative;width:11rem;height:14rem}
.dc-sam i{position:absolute;display:block;left:50%;transform:translateX(-50%)}
.dc-sam .t{top:0;width:3rem;height:1.4rem;border-radius:50% 50% 0 0;background:var(--vibe-action-fg)}
.dc-sam .b{top:1.4rem;width:9rem;height:8.5rem;border-radius:48% 48% 40% 40%/55% 55% 40% 40%;background:radial-gradient(circle at 35% 30%,var(--vibe-chart-highlight),var(--vibe-action-fg) 70%);box-shadow:inset -10px -10px 25px rgba(0,0,0,.2)}
.dc-sam .f{bottom:0;width:7rem;height:2.6rem;background:var(--vibe-interval-fg);border-radius:.3rem .3rem 1.4rem 1.4rem}
.dc-sam .s{top:6.2rem;left:calc(100% - .4rem);width:2.2rem;height:.5rem;background:var(--vibe-action-fg);border-radius:1rem;transform:none}
.dc-jams{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;max-width:56rem;margin:0 auto 3rem;padding:0 1.2rem}
.dc-jams article{padding:1.2rem;background:var(--vibe-surface-bg);border:1px dashed var(--vibe-border)}
.dc-jams b{font:700 1.1rem var(--font-display);color:var(--vibe-window-fg)}.dc-jams p{margin:.4rem 0 0;font-size:.88rem;line-height:1.6;color:var(--vibe-muted-fg)}
.dc-jams small{font:400 1.05rem var(--font-script);color:var(--vibe-action-fg)}
@media(max-width:700px){.dc-inner,.dc-jams{grid-template-columns:1fr}}
`,
  body: () => `
<nav class="dc-top"><a href="#">Веранда</a><a href="#">Варенье</a><a href="#">Огород</a><a href="#">Гости</a></nav>
<section class="dc-frame"><div class="dc-inner">
  <div><h1>Самовар на веранде<em>дача «Берёзки», июль</em></h1><p>Ivan Petrovich lights the pine cones at five. By six the whole veranda smells of smoke and raspberry leaf, and neighbours begin to wander over with a jar of something.</p></div>
  <div class="dc-sam" aria-hidden="true"><i class="t"></i><i class="b"></i><i class="s"></i><i class="f"></i></div>
</div></section>
<section class="dc-jams">
  <article><small>банка №1</small><br><b>Малиновое варенье</b><p>Raspberries from the fence line, one hour of stirring, one sealed lid.</p></article>
  <article><small>банка №2</small><br><b>Солёные огурцы</b><p>Dill umbrellas, currant leaf, and a secret nobody keeps well.</p></article>
  <article><small>банка №3</small><br><b>Сушки к чаю</b><p>Rings strung on a string, dunked until they give up.</p></article>
</section>`,
  div: () => `
<div class="lf-dc" data-lookfeel-div="country-russia">
<style>
.lf-dc{padding:1rem;background:var(--vibe-window-bg);font-family:var(--font-body);color:var(--vibe-window-fg)}
.lf-dc-f{padding:1.1rem 1.3rem;border:2px solid var(--vibe-action-fg);outline:2px solid var(--vibe-border);outline-offset:-8px;background:var(--vibe-card-bg)}
.lf-dc-f b{font:700 1.45rem/1.1 var(--font-display);color:var(--vibe-chart-highlight)}
.lf-dc-f em{display:block;margin:.2rem 0 .6rem;font:400 1.15rem var(--font-script);font-style:normal;color:var(--vibe-action-fg)}
.lf-dc-f p{margin:0;font-size:.8rem;line-height:1.6;color:var(--vibe-muted-fg)}
</style>
<div class="lf-dc-f"><b>Самовар на веранде</b><em>дача «Берёзки», июль</em><p>Pine cones at five, raspberry leaf by six, and neighbours with jars.</p></div>
</div>`,
};
