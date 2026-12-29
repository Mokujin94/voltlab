import{g as L,ak as t,U as R,bt as V,W as Y,ao as F,I as O,J as B,bb as U}from"./index-BIY3f0nI.js";import{x as S,C as W,O as X,V as I,U as N}from"./three-ZbyVQhWV.js";import"./icons-Du0EXX5Q.js";import"./react-CsdbR6bu.js";import"./compression-lQltxJJ9.js";import"./validation-C1WHFUaX.js";const T=`* {
  box-sizing: border-box;
}
body {
  margin: 0;
  color: #242b3d;
  background: #fff;
  font:
    14px/1.5 system-ui,
    sans-serif;
}
main {
  width: min(1550px, 96%);
  margin: 24px auto 60px;
}
header,
.controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
header {
  border-bottom: 1px solid #dfe3ef;
  padding-bottom: 14px;
}
h1,
h2,
p {
  margin: 5px 0;
}
h1 {
  font-size: 26px;
  line-height: 1.2;
}
h2 {
  font-size: 18px;
  margin-top: 24px;
}
h1,
h2,
td {
  overflow-wrap: anywhere;
}
p,
small,
footer {
  color: #596378;
}
strong,
code {
  color: #583bd2;
}
small {
  display: block;
  font-size: 0.93em;
  margin-top: 4px;
}
code {
  display: block;
  font: bold 1.08em monospace;
  margin-top: 4px;
}
button {
  border: none;
  background: #eef0f7;
  color: #373f58;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  border-radius: 9px;
  padding: 8px 13px;
}
button.selected,
#print {
  background: #6141e5;
  color: white;
}
button:hover {
  filter: brightness(0.94);
}
.body {
  margin-top: 22px;
  display: grid;
  grid-template-columns: 45fr 55fr;
  gap: 22px;
}
.body > *,
aside {
  min-width: 0;
}
.panel {
  position: sticky;
  top: 15px;
}
.controls {
  justify-content: flex-start;
  padding: 7px 0 11px;
  background: white;
}
#counter {
  margin-left: auto;
  font-weight: bold;
}
figure {
  margin: 0;
  position: relative;
  background: #f4f6fb;
  border: 1px solid #e1e6f0;
  border-radius: 12px;
  overflow: hidden;
}
img,
svg {
  width: 100%;
  height: auto;
  vertical-align: middle;
}
svg {
  position: absolute;
  inset: 0;
}
#numbers line {
  stroke: #423391;
  stroke-width: 3;
}
#numbers text {
  fill: white;
  text-anchor: middle;
  dominant-baseline: central;
  font-weight: 750;
}
#numbers circle {
  fill: #4b34b2;
  stroke: white;
  stroke-width: 3;
}
#mark {
  display: none;
  stroke: #e72b65;
  stroke-width: 5;
  fill: white;
  fill-opacity: 0.3;
}
#mark line {
  stroke-dasharray: 13 6;
}
#mark circle {
  filter: drop-shadow(0 1px 3px white);
}
section {
  padding: 10px 15px;
  border-radius: 12px;
  background: #f3f5fa;
}
section h2 {
  margin-top: 0;
}
.error {
  color: #c01746;
  font-weight: 650;
}
.warning {
  color: #a1530e;
}
table {
  width: 100%;
  font-size: 13px;
  border-spacing: 0;
  border-collapse: collapse;
}
.wrap {
  overflow: auto;
}
th,
td {
  text-align: left;
  padding: 9px 7px;
  border-bottom: 1px solid #e2e5ed;
}
th {
  white-space: nowrap;
  color: #566076;
}
td:first-child {
  width: 7%;
  font-weight: 600;
}
td label {
  display: flex;
  align-items: center;
  gap: 3px;
}
tr[data-points],
label,
input {
  cursor: pointer;
}
tr:has(input:checked) {
  background: #e8f8f2;
}
input {
  width: 15px;
  height: 15px;
  accent-color: #23835a;
}
tr.active,
tr[data-points]:hover {
  background: #f0edff;
}
i {
  border-radius: 50%;
  display: inline-block;
  width: 12px;
  height: 12px;
  margin-right: 5px;
  border: 1px solid #0002;
  vertical-align: middle;
}
footer {
  margin-top: 25px;
  font-size: 0.9em;
}
@media (max-width: 940px) {
  .body {
    display: block;
  }
  aside {
    position: sticky;
    top: 0;
    z-index: 1;
    background: #fff;
    padding-bottom: 1px;
  }
  figure {
    max-width: min(100%, 52vh);
    margin: auto;
  }
  #tip {
    font-size: 12px;
  }
  .controls {
    font-size: 12px;
  }
  button {
    padding: 6px 9px;
  }
}
@page {
  size: auto;
  margin: 14mm;
}
@media print {
  * {
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
  body {
    font-size: 10pt;
  }
  main {
    width: 100%;
    margin: 0;
  }
  .body {
    display: block;
  }
  aside,
  .panel {
    position: static;
  }
  section,
  tr,
  figure {
    break-inside: avoid;
  }
  h2,
  h2 + p {
    break-after: avoid;
  }
  .wrap {
    overflow: visible;
  }
  table {
    font-size: 9pt;
  }
  td,
  th {
    padding: 5px 4px;
  }
  .controls,
  button,
  #tip,
  #mark,
  #isometric {
    display: none !important;
  }
  #numbers,
  #map {
    display: block !important;
  }
  figure {
    max-width: 100%;
    margin-bottom: 5mm;
  }
  tr.active {
    background: white;
  }
}
`,G=`// Runs offline inside a downloaded assembly guide. No project data is interpolated into this script.
;(() => {
  const byId = (id) => document.getElementById(id)
  const marker = byId('mark'),
    numbers = byId('numbers')
  function view(top) {
    byId('map').hidden = !top
    byId('isometric').hidden = top
    byId('top').classList.toggle('selected', top)
    byId('iso').classList.toggle('selected', !top)
  }
  byId('top').onclick = () => view(true)
  byId('iso').onclick = () => view(false)
  byId('print').onclick = () => window.print()
  byId('ids').onclick = () => {
    view(true)
    marker.style.display = 'none'
    numbers.style.display = numbers.style.display === 'none' ? '' : 'none'
  }
  function progress() {
    byId('counter').textContent =
      document.querySelectorAll('input:checked').length + ' / ' + document.querySelectorAll('input').length
  }
  progress()
  document.addEventListener('change', progress)
  function pick(tr) {
    view(true)
    document.querySelectorAll('tr.active').forEach((row) => row.classList.remove('active'))
    tr.classList.add('active')
    const [x, y, u = x, v = y] = tr.dataset.points.split(',').map(Number)
    const [line, a, b] = marker.children
    line.setAttribute('x1', x)
    line.setAttribute('y1', y)
    line.setAttribute('x2', u)
    line.setAttribute('y2', v)
    a.setAttribute('cx', x)
    a.setAttribute('cy', y)
    b.setAttribute('cx', u)
    b.setAttribute('cy', v)
    marker.style.display = 'block'
    numbers.style.display = 'none'
    byId('tip').textContent = Array.from(tr.cells)
      .map((c) => c.innerText.replaceAll('\\n', ' '))
      .join('  ·  ')
  }
  for (const tr of document.querySelectorAll('tr[data-points]')) {
    tr.addEventListener('click', () => pick(tr))
    tr.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') pick(tr)
    })
  }
})()
`,z=1920,$=1160,h=e=>e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),k=e=>String(Math.round(e*100)/100).replace(".",","),D=e=>new I(e.x,e.y,e.z);function q(e,u){const{scene:d,renderer:p,props:{project:g},pins:c}=e,o=new X(-1,1,1,-1,.1,1e5);u&&o.up.set(0,0,-1);const x=e.bounds().getCenter(new I);o.position.copy(u?new I(0,1,0):new I(.38,1,.77)).normalize().multiplyScalar(3e4).add(x),o.lookAt(x),o.updateMatrixWorld();const f=new N;function y(a){const m=D(a).applyMatrix4(o.matrixWorldInverse);f.expandByPoint(new S(m.x,m.y))}for(const a of g.parts){const m=L(a),n=m.model==="controller"?6:0;for(const i of[-m.w/2-n,m.w/2])for(const w of[-m.d/2,m.d/2])for(const A of[0,m.h])y(B(a,{x:i,z:w,y:A}))}for(const a of c.values())y(a);for(const a of g.wires)U(c.get(a.a),c.get(a.b),a).getPoints(32).forEach(y);const s=f.getSize(new S),l=f.getCenter(new S),r=Math.max(36/$,(s.x+3)/(z-190),(s.y+5)/($-166));o.left=l.x-z*r/2,o.right=l.x+z*r/2,o.bottom=l.y-$*r/2,o.top=l.y+$*r/2,o.updateProjectionMatrix();const b=a=>{const m=D(a).project(o);return[Math.round((1+m.x)*z/2),Math.round((1-m.y)*$/2)]};for(const{g:a}of e.wires.values())a.visible=!u;return p.render(d,o),{image:p.domElement.toDataURL("image/webp",.94),projectPoint:b}}function J(e){const{scene:u,renderer:d,markers:p,grid:g,preview:c,props:o}=e,x=d.getPixelRatio(),f=d.getSize(new S),y=u.background,s=[p,g,c].map(b=>b.visible),l=o.selected,r=e.wires.has(l||"");try{return r&&(e.props={...o,selected:void 0},e.position(o.project.parts,o.project.wires)),u.background=new W("#f4f6fb"),p.visible=g.visible=c.visible=!1,d.setDrawingBufferSize(z,$,1),[q(e,!0),q(e,!1)]}finally{u.background=y,[p,g,c].forEach((b,v)=>b.visible=s[v]),d.setDrawingBufferSize(f.x,f.y,x),r&&(e.props=o,e.position(o.project.parts,o.project.wires));for(const{g:b}of e.wires.values())b.visible=!o.hidden;e.invalidate()}}function Z(e,u){const d=[];return e.parts.map((p,g)=>{const c=L(p),[o,x]=u({...p,y:p.y+c.h/2}),[f,y]=u(B(p,{x:-c.w*.35,y:0,z:-c.d*.38}));let s=f,l=y-20;const r=e.parts.length<32?26:20;for(let b=0;b<160&&!(s>r+5&&l>r+5&&s<z-r-5&&l<$-r-5&&!d.some(([m,n])=>Math.hypot(m-s,n-l)<r*2.3));b++){const v=b*2.4,a=Math.sqrt(b+1)*r*1.25;s=Math.round(o+a*Math.sin(v)),l=Math.round(x-a*Math.cos(v))}return s=Math.min(z-r-4,Math.max(r+4,s)),l=Math.min($-r-4,Math.max(r+4,l)),d.push([s,l]),`<g><title>${h(p.name||c.name)}</title><line x1="${s}" y1="${l}" x2="${o}" y2="${x}"/><circle cx="${o}" cy="${x}" r="5"/><circle cx="${s}" cy="${l}" r="${r}"/><text x="${s}" y="${l+1}" font-size="${g>=99?18:r}">${g+1}</text></g>`}).join("")}function en(e,u){const{project:d}=e.props,[p,g]=J(e),c=new Map(d.parts.map((n,i)=>[n.id,{p:n,d:L(n),n:i+1}]));function o(n){const[i,w]=n.split(":"),{p:A,d:j,n:C}=c.get(i),E=O(j.pins.find(M=>M.key===w));return`<b>№${C} · ${h(A.name||j.name)}</b><code>${h(E)}</code>`}const x={insert:t("В плату"),dupont:"Dupont",flex:t("Гибкий"),solid:t("Одножильный")},f=n=>p.projectPoint(n).join(","),y=n=>`${t('<td><label><input type="checkbox" aria-label="Готово')} ${n}">${n}</label></td>`,s=new Set,l=Array.from(c.values()).map(({p:n,d:i,n:w})=>{i.vendor&&s.add(`${i.name} · ${i.author||i.vendor} · ${i.vendor} / ${i.source||i.id} · CC BY-SA ${i.vendor==="SparkFun"?"4.0":"3.0"}`);const A=Object.entries(i.params||{}).map(([M,P])=>P.label+" "+k(n.values[M])+" "+P.unit).join(" · "),j=d.programs[n.id],C=i.model==="layout"?t("Только компоновка"):i.profile?t("Модель")+" "+L({...n,type:i.profile}).name:"",E=i.model==="controller"?!j?.bin&&!j?.uf2&&!j?.hex?t("Нет прошивки"):R(j)?t("Скетч изменён после прошивки"):t("Есть прошивка"):"";return`<tr tabindex="0" data-points="${f(n)}">${y(w)}<td><b>${h(n.name||i.name)}</b>${n.name?"<br>"+h(i.name):""}<small>${h(C||"")} ${E}</small></td><td>${h(A)||"—"}</td><td>${[n.x,n.z,n.y].map(k).join(" / ")}<br>${[n.rot,n.tilt||0,n.roll||0].map(M=>k(M)+"°").join(" / ")}</td><td>${[i.w,i.d,i.h].map(k).join(" × ")}</td></tr>`}).join("");let r=0;const b=d.wires.map((n,i)=>{const w=n.style==="insert"?0:V(d,n)+(n.copper?.extra??0);return r+=w,`<tr tabindex="0" data-points="${f(e.pins.get(n.a))},${f(e.pins.get(n.b))}">${y(i+1)}<td>${o(n.a)}</td><td>${o(n.b)}</td><td>${x[n.style]}${n.bundle?"<small>"+h(n.bundle.name)+(n.bundle.external?" "+t("· внешний"):"")+"</small>":""}${n.broken?t("<small>Обрыв</small>"):n.bundle?.open?t("<small>Отключён</small>"):""}${n.copper?"<small>Cu "+String(n.copper.section).replace(".",",")+(" "+t("мм² ·")+" ")+k(n.copper.contact)+(" "+t("мОм</small>")):""}${w?`<small><i style="background:${h(n.color)}"></i>${h(n.color)}</small>`:""}</td><td>${w?k(w):"—"}</td></tr>`}).join(""),v=u.issues.map(n=>`<li class="${n.severity}">${n.id&&c.has(n.id)?"№"+c.get(n.id).n+" · ":""}${h(n.message)}</li>`).join(""),a=h(d.title),m=`<!DOCTYPE html><html lang="${Y}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:"><title>${a} ${t("· Монтажная карта</title><style>")}${T}${t("</style></head> <body><main><header><div><strong>VoltLab</strong> / Монтажная карта<h1>")}${a}${t('</h1></div><button id="print">Печать / PDF</button></header> <p>')}${new Date().toLocaleDateString(t("ru-RU"))} ${t("· Деталей")} ${c.size} ${t("· Соединений")} ${d.wires.length} ${t("· Длина проводов по трассе ≈")} ${k(r)} ${t('мм</p> <div class="body"><aside><div class="panel"><div class="controls"><button id="top" class="selected">Сверху</button><button id="iso">Объём</button><button id="ids">Номера</button><span id="counter"></span></div> <figure><img id="isometric" src="')}${g.image}${t('" alt="Сборка с проводами" hidden><div id="map"><img src="')}${p.image}${t('" alt="Вид сверху"><svg viewBox="0 0')} ${z} ${$}"><g id="numbers">${Z(d,p.projectPoint)}${t('</g><g id="mark"><line/><circle r="17"/><circle r="17"/></g></svg></div></figure> <p id="tip">Выберите строку в таблице для подсветки детали или концов провода. Отмечайте готовые позиции до закрытия страницы.</p></div></aside> <div><section><h2>Проверка</h2><p>')}${u.time?t("Состояние на")+" "+k(u.time/1e3)+(" "+t("с симуляции.")):t("Статический расчёт до запуска кода.")} ${t("Учитываются только доступные модели.</p>")}
${v?"<ul>"+v+"</ul>":""}
${t('<p>Перед монтажом отключите питание и сверьте распиновку, полярность, допустимые токи и напряжения с документацией конкретных деталей. Проверяйте размеры по месту и оставляйте запас длины для заделки проводов. Симуляция не гарантирует безопасность схемы.</p></section> <h2>Детали</h2><p>Центр основания (X, Y, высота), затем поворот и наклоны по X и Y. Все размеры приведены в миллиметрах, приближённо.</p> <div class="wrap"><table><thead><tr><th>№</th><th>Наименование</th><th>Параметры</th><th>X / Y / Z</th><th>Габариты</th></tr></thead><tbody>')}${l}</tbody></table></div>
${b?t('<h2>Соединения</h2><p>У переназначенных выводов сначала указана маркировка детали, затем роль в модели.</p><div class="wrap"><table><thead><tr><th>№</th><th>Откуда</th><th>Куда</th><th>Монтаж</th><th>мм</th></tr></thead><tbody>')+b+"</tbody></table></div>":""}
${s.size?t("<footer><b>Графика компонентов</b><p>Адаптированные виды из Fritzing, Adafruit и SparkFun. Источники и лицензии приведены в файле library/credits.txt в VoltLab.</p>")+[...s].map(n=>h(n)).join("<br>")+"</footer>":""}
</div></div></main><script>${G}<\/script></body></html>`;F(m,d.title+(" "+t("· монтаж.html")),"text/html;charset=utf-8")}export{en as exportGuide};
