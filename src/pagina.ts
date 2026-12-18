// pagina.ts — trilingual page (EN default, PT/ES, saved preference).
export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1849 — Car Rental Planner</title><style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:radial-gradient(900px 500px at 85% -10%,#60a5fa33,transparent),#070b14;color:#e8eef8;padding:22px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;max-width:1220px;margin:0 auto 18px}
h1{font-size:clamp(26px,4vw,42px);margin:0}.slogan{color:#aebdd2;margin:6px 0 0;max-width:720px}
.langs{display:flex;gap:6px;flex-wrap:wrap}.langs button,.pill{background:#ffffff14;border:1px solid #ffffff2b;color:#e8eef8;border-radius:999px;padding:8px 16px;cursor:pointer;font-weight:700}
.langs button.on{background:#60a5fa;color:#10131c;border-color:#60a5fa}
main{max-width:1220px;margin:auto}.wrap{display:block}.cards{grid-template-columns:1fr}.card{display:grid;grid-template-columns:1fr auto;align-items:center}
.glass{background:linear-gradient(160deg,#ffffff14,#ffffff08);border:1px solid #ffffff22;border-radius:24px;padding:20px;backdrop-filter:blur(10px);box-shadow:0 18px 50px #0008}
.hero svg{width:100%;height:auto;display:block}
.stats{display:flex;flex-wrap:wrap;gap:12px;margin:16px 0}.stat{flex:1 1 150px}.stat b{font-size:34px;color:#60a5fa;display:block}.stat span{color:#aebdd2;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
.controls{display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin:16px 0}.controls label{color:#c7d3e6;font-weight:600}
input[type=range]{accent-color:#60a5fa;width:min(280px,70vw)}
.cards{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(270px,1fr))}
.card h3{margin:0 0 4px;font-size:19px}.tag{color:#60a5fa;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.06em}
.big{font-size:26px;font-weight:800;margin:10px 0 2px}.detail{color:#aebdd2}.bar{height:10px;background:#ffffff1c;border-radius:99px;overflow:hidden;margin:12px 0 6px}.bar i{display:block;height:100%;background:linear-gradient(90deg,#60a5fa,#ffffff);border-radius:99px}
.notes{color:#fcd9a8;font-size:14px;margin:8px 0 0;padding-left:18px}
textarea{width:100%;min-height:110px;background:#0b1220;color:#e8eef8;border:1px solid #ffffff2b;border-radius:16px;padding:12px;font-family:ui-monospace,monospace}
footer{max-width:1220px;margin:22px auto 0;color:#8fa1ba;font-size:14px}
@media(max-width:820px){.wrap{display:block!important}.hero{position:static!important;margin-bottom:16px}}
</style></head><body>
<header><div><h1 data-i="title"></h1><p class="slogan" data-i="slogan"></p></div>
<div class="langs" role="group" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></div></header>
<main><div class="wrap">
<section class="glass hero"><svg viewBox="0 0 640 300" role="img" aria-label="rental key counter"><rect x="70" y="205" width="500" height="58" rx="12" fill="#101c2e" stroke="#60a5fa" stroke-width="3"/><rect x="70" y="190" width="500" height="20" rx="9" fill="#60a5fa" opacity=".75"/><circle cx="255" cy="105" r="52" fill="none" stroke="#e2e8f0" stroke-width="9"/><path d="M295 140 L420 235 M385 205 l34-8 M408 226 l32-6" stroke="#60a5fa" stroke-width="13" stroke-linecap="round"/><rect x="150" y="52" width="86" height="48" rx="10" transform="rotate(-14 193 76)" fill="#0f172a" stroke="#60a5fa" stroke-width="3"/><circle cx="172" cy="70" r="7" fill="#60a5fa"/><path d="M120 160 q40-34 92-30 l34 24 q70 6 78 34 l-204 2 Z" fill="#132238" stroke="#64748b" stroke-width="3"/><circle cx="168" cy="192" r="14" fill="#0f172a" stroke="#94a3b8" stroke-width="4"/><circle cx="282" cy="192" r="14" fill="#0f172a" stroke="#94a3b8" stroke-width="4"/></svg>
<div class="stats"><div class="stat"><b id="best">–</b><span data-i="best"></span></div>
<div class="stat"><b id="count">–</b><span data-i="items"></span></div>
<div class="stat"><b id="avg">–</b><span data-i="avg"></span></div></div>
<p class="detail"><span data-i="demo"></span> · <span data-i="chartTitle"></span></p></section>
<section><div class="controls glass"><label><span data-i="filter"></span> <b id="fval">0</b><br>
<input id="filter" type="range" min="0" max="100" value="0"></label>
<button class="pill" id="sort" data-i="sort"></button><button class="pill" id="run" data-i="run"></button></div>
<div class="cards" id="cards"></div>
<div class="glass" style="margin-top:16px"><label data-i="paste"></label>
<textarea id="input" spellcheck="false" placeholder='{"days","plannedKm","offers":[{"name","dailyRate","insurancePerDay","deposit","fuelPolicy":"same-to-same|full-to-full|full-to-empty","includedKm","extraKmPrice"}]}'></textarea>
<p><button class="pill" id="analyse" data-i="analyse"></button> <span id="err" class="detail"></span></p></div>
</section></div></main>
<footer data-i="footer"></footer>
<script>
const I18N={"en": {"title": "ARA 1849 — Car Rental Planner", "slogan": "Daily rate is the bait — insurance, fuel policy and km decide.", "filter": "Keys worth taking (minimum score)", "chartTitle": "Rental value score", "best": "Best pick", "items": "Options", "avg": "Average score", "score": "score", "sort": "Sort: best first", "sortAsc": "Sort: worst first", "run": "Reload demo", "paste": "Paste your JSON and analyse it locally", "analyse": "Analyse", "error": "Could not analyse that JSON.", "footer": "Local only · 127.0.0.1 · no network, no telemetry · fictional demo data", "chart": "Score chart", "notes": "Notes", "lang": "Language", "demo": "Deterministic demo"}, "pt": {"title": "ARA 1849 — Planejador de Aluguel de Carro", "slogan": "A diária é a isca — seguro, combustível e km decidem.", "filter": "Chaves que valem pegar (nota mínima)", "chartTitle": "Nota de valor do aluguel", "best": "Melhor escolha", "items": "Opções", "avg": "Nota média", "score": "nota", "sort": "Ordenar: melhores primeiro", "sortAsc": "Ordenar: piores primeiro", "run": "Recarregar demo", "paste": "Cole seu JSON e analise localmente", "analyse": "Analisar", "error": "Não foi possível analisar esse JSON.", "footer": "Só local · 127.0.0.1 · sem rede, sem telemetria · dados fictícios da demo", "chart": "Gráfico de notas", "notes": "Observações", "lang": "Idioma", "demo": "Demo determinística"}, "es": {"title": "ARA 1849 — Planificador de Alquiler de Coches", "slogan": "La tarifa diaria es el cebo — seguro, combustible y km deciden.", "filter": "Llaves que vale la pena tomar (nota mínima)", "chartTitle": "Nota de valor del alquiler", "best": "Mejor opción", "items": "Opciones", "avg": "Nota media", "score": "nota", "sort": "Ordenar: mejores primero", "sortAsc": "Ordenar: peores primero", "run": "Recargar demo", "paste": "Pega tu JSON y analízalo localmente", "analyse": "Analizar", "error": "No se pudo analizar ese JSON.", "footer": "Solo local · 127.0.0.1 · sin red, sin telemetría · datos ficticios de la demo", "chart": "Gráfico de notas", "notes": "Notas", "lang": "Idioma", "demo": "Demo determinista"}};
let lang=localStorage.getItem('ara1849-lang')||'en'; if(!I18N[lang])lang='en';
let data=null,asc=false;
function t(k){return I18N[lang][k]||k}
function applyLang(){document.documentElement.lang=lang==='pt'?'pt-BR':lang;document.title=t('title');
 document.querySelectorAll('[data-i]').forEach(e=>{e.textContent=t(e.dataset.i)});
 document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===lang));
 document.getElementById('sort').textContent=t(asc?'sortAsc':'sort');render()}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function render(){if(!data)return;const min=+document.getElementById('filter').value;
 document.getElementById('fval').textContent=min;
 const items=data.items.filter(i=>i.score>=min).slice().sort((x,y)=>asc?x.score-y.score:y.score-x.score);
 document.getElementById('best').textContent=data.best;document.getElementById('count').textContent=data.items.length;
 document.getElementById('avg').textContent=(data.items.reduce((s,i)=>s+i.score,0)/data.items.length).toFixed(1);
 document.getElementById('cards').innerHTML=items.map(i=>'<article class="glass card"><div><div class="tag">'+esc(i.tag)+'</div><h3>'+esc(i.name)+'</h3><div class="big">'+esc(i.main)+'</div><div class="detail">'+esc(i.detail)+'</div>'+
 (i.notes&&i.notes.length?'<ul class="notes">'+i.notes.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul>':'')+
 '</div><div><div class="bar"><i style="width:'+Math.max(0,Math.min(100,i.score))+'%"></i></div><div class="detail">'+i.score.toFixed(1)+' / 100 '+esc(t('score'))+'</div></div></article>').join('')}
function load(){fetch('/api/demo').then(r=>r.json()).then(d=>{data=d;render()})}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem('ara1849-lang',lang);applyLang()});
document.getElementById('filter').oninput=render;
document.getElementById('sort').onclick=()=>{asc=!asc;applyLang()};
document.getElementById('run').onclick=load;
document.getElementById('analyse').onclick=()=>{let body;try{body=JSON.parse(document.getElementById('input').value)}catch(e){document.getElementById('err').textContent=t('error');return}
 fetch('/api/compare',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})
 .then(r=>r.json().then(d=>{if(!r.ok)throw new Error(d.error||'');data=d;document.getElementById('err').textContent='';render()}))
 .catch(()=>{document.getElementById('err').textContent=t('error')})};
applyLang();load();
</script></body></html>
`;
