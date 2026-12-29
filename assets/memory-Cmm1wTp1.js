import{a6 as i,L as l,g as m}from"./index-BIY3f0nI.js";function u(e,t=l(m(e))){return e.eeprom?i(e.eeprom):new Uint8Array(t).fill(255)}function c(e){const t=[];for(let r=0;r<e.length;r+=16){const s=e.slice(r,r+16),n=[s.length,r>>8&255,r&255,0,...s];n.push(-n.reduce((o,a)=>o+a,0)&255),t.push(":"+n.map(o=>o.toString(16).padStart(2,"0")).join("").toUpperCase())}return t.join(`\r
`)+`\r
:00000001FF\r
`}export{c as h,u as l};
