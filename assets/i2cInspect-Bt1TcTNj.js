import{c3 as y,g as w,bY as V,af as W,c4 as $,c5 as L,c6 as G,c7 as p,ak as m,F as T}from"./index-BIY3f0nI.js";function M(h,a){const f=a<=100?1e3:a<=400?300:120;return{maxRise:f,maxOhms:f*1e3/(.8473*h)}}function O(h,a,f,g){const N=y(a),D=new Map;function v(e,o,n,s){const t=a.nets[e];D.has(t)||D.set(t,[]),D.get(t).push({ohms:o,volts:n,id:s})}const C=new Set;for(const e of h.parts){const o=w(e),n=o.model==="supply"?["+"]:o.model==="regulator"?["OUT"]:o.model==="converter"?["OUT+"]:["VCC","5V","3V3","VDD","HV","LV","VBUS"];for(const s of n)a.nets[p(e,s)]&&C.add(a.nets[p(e,s)])}const k=p(f[0].p,"GND");for(const e of h.parts)if(w(e).model==="resistor")for(const[o,n]of[["1","2"],["2","1"]]){const s=p(e,n),t=T(a,s,k);C.has(a.nets[s])&&t>.25&&v(p(e,o),e.values.ohms,t,e.id)}for(const{pin:e,volts:o,ohms:n,id:s}of a.pulls||[])v(e,n,o,s);const A=[];for(const e of["d","c"]){const o=new Set(f.map(s=>a.nets[p(s.p,s[e])])),n=N[p(f[0].p,f[0][e])];for(const{pin:s}of a.pulls||[])N[s]===n&&o.add(a.nets[s]);for(const s of o){const t=D.get(s)??[],c=t.reduce((S,l)=>S+1/l.ohms,0),u=c?t.reduce((S,l)=>S+l.volts/l.ohms,0)/c:0,r=c?1/c:1/0,i=.8473*r*g*.001,d=1e3*Math.max(0,u-.4)/r;A.push({line:e==="d"?"SDA":"SCL",net:s,parts:t,volts:u,ohms:r,rise:i,ma:d})}}return A}function B(h,a){const f=new Map,g=y(a),N=(e,o,n)=>[e,o,n].join("|"),D=[],v=e=>e.name||w(e).name;function C(e){const{p:o,d:n,c:s}=e,t=g[p(o,n)],c=g[p(o,s)],u=g[p(o,"GND")];if(!t||!c)return;const r=N(t,c,u);f.has(r)||f.set(r,{id:r,data:t,clock:c,ground:u,ends:[]}),f.get(r).ends.push(e)}for(const e of h.parts){const o=w(e);if(o.model==="controller"){D.push(e);const n=V(o)?.bus||W(o)?.wire;n&&C({p:e,d:n[0],c:n[1],role:"controller",label:v(e)})}$(e)!=null&&C({p:e,d:"SDA",c:"SCL",role:"target",label:v(e)})}for(const e of h.parts)if(L(e)==="tca")for(let o=0,n=G(e);o<n;o++){const s="SD"+o,t="SC"+o;f.has(N(g[p(e,s)],g[p(e,t)],g[p(e,"GND")]))&&C({p:e,d:s,c:t,role:"channel",label:v(e)+(" "+m("· канал")+" ")+o,channel:o})}for(const e of f.values()){const o=D.filter(n=>g[p(n,"GND")]===e.ground&&!e.ends.some(s=>s.p===n));for(const n of o){const s=w(n).pins.filter(r=>/^(?:A|D|GP|IO)\d+$/.test(r.key)),t=r=>s.find(i=>g[p(n,i.key)]===r)?.key,c=t(e.data),u=t(e.clock);c&&u&&c!==u&&C({p:n,d:c,c:u,role:"port",label:v(n)})}}const k=[...f.values()];function A(e,o){const n=[];if(o.has(e.id))return n;o.add(e.id);for(const s of e.ends){const{p:t}=s,c=a.devices[t.id];if(!(s.role==="channel"||s.role==="port"||!c)&&((s.role==="target"||c.addresses?.length)&&n.push({part:t,addresses:c.addresses??[],powered:!!c.on}),L(t)==="tca"&&c.on))for(const u of k){const r=u.ends.find(i=>i.role==="channel"&&i.p===t);r?.channel!=null&&c.bits?.[r.channel]&&n.push(...A(u,o))}}return n}return k.map(e=>{const o=e.ends.slice().sort((i,d)=>+(i.role==="target")-+(d.role==="target")),n=o[0],s=A(e,new Set),t=o.some(i=>i.role!=="target"),c=new Map;for(const i of s)for(const d of i.addresses)c.has(d)||c.set(d,[]),c.get(d).push(i);const u=[...c.entries()].filter(([,i])=>i.filter(d=>d.powered).length>1).map(([i])=>i),r=[];if(e.clock===e.data&&r.push(m("SDA и SCL соединены между собой.")),(e.data===e.ground||e.clock===e.ground)&&r.push(m("Линия данных или тактирования соединена с GND.")),n.role==="port"&&k.find(d=>d.clock===e.data&&d.data===e.clock&&d.ground===e.ground&&d.ends.some(S=>S.p===n.p&&S.role==="controller"))&&r.push(m("Для стандартного порта Wire линии SDA и SCL перепутаны местами. Для программной шины сверьте назначения в коде.")),!t){const i=k.find(l=>l.clock===e.clock&&l.data===e.data&&l.ground!==e.ground),d=k.find(l=>l.data===e.clock&&l.clock===e.data&&l.ground===e.ground),S=k.find(l=>(l.clock===e.clock||l.data===e.data)&&l.ground===e.ground&&e!==l);i?r.push(m("Линии данных совпадают, но нет общей земли.")):d?r.push(m("Похоже, SDA и SCL перепутаны местами.")):S?r.push((S.clock===e.clock?"SDA":"SCL")+(" "+m("не совпадает с соседней шиной."))):r.push(m("Не найдена пара выводов контроллера или выход мультиплексора."))}return n.role==="controller"&&!a.devices[n.p.id]?.on&&r.push(m("Контроллер остановлен или без питания.")),n.role==="channel"&&n.channel!=null&&!a.devices[n.p.id]?.bits?.[n.channel]&&r.push(m("Канал мультиплексора закрыт со стороны ведущего.")),{...e,ends:o,head:n,targets:s,addresses:c,conflicts:u,notes:r,hasSource:t}}).sort((e,o)=>Number(o.hasSource&&o.targets.length>0)-Number(e.hasSource&&e.targets.length>0)||+(o.targets.length>0)-+(e.targets.length>0))}function E(h,a){const g=V(w(h.p))?.esp?"Wire.begin("+Number(h.d.slice(2))+", "+Number(h.c.slice(2))+");":"Wire.begin();";return`// ${m("Проверка ACK на 7-битных адресах. Сверьте выводы и частоту с вашей платой.")}
// SDA ${h.d}, SCL ${h.c}. ${m("Используйте на виртуальной сборке.")}
#include <Wire.h>

void setup() {
  Serial.begin(115200);
  ${g}
  Wire.setClock(${a*1e3}UL);
}

void loop() {
  int count = 0;
  for (uint8_t a = 0x08; a <= 0x77; ++a) {
    Wire.beginTransmission(a);
    if (Wire.endTransmission() == 0) {
      Serial.print("ACK 0x");
      if (a < 16) Serial.print("0");
      Serial.println(a, HEX);
      ++count;
    }
  }
  Serial.print("Total ");
  Serial.println(count);
  delay(1000);
}
`}export{B as i,M as l,O as p,E as s};
