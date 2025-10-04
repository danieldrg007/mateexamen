export const $  = (sel, el=document) => el.querySelector(sel);
export const $$ = (sel, el=document) => [...el.querySelectorAll(sel)];
export function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]] } return a; }
export const store = { get:(k,def=null)=>{ try{ return JSON.parse(localStorage.getItem(k)) ?? def }catch{ return def } }, set:(k,v)=>localStorage.setItem(k,JSON.stringify(v)) };
export const now = ()=>Date.now();
