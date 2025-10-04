// src/features/practice.js
import { $, $$, shuffle } from '../core/utils.js';
import { state } from '../core/state.js';
import { typeset } from '../core/mathjax.js';

let current = null;       // pregunta actual (con orden barajado)
let order = [];           // orden de opciones mostrado (indices 0..3)

function render(q){
  const body = $("#practice-body");
  body.innerHTML = `<div class="q-stem">${q.stem}</div>`;
  order.forEach((ci)=>{
    const lab = document.createElement("label");
    lab.className = "choice";
    lab.innerHTML = `<input type="radio" name="pq" value="${ci}"> ${q.choices[ci]}`;
    lab.addEventListener("change", ()=>{
      const all = $$(".choice", body);
      all.forEach(el=>el.classList.remove("correct","wrong"));
      if(ci === q.correctIndex){ lab.classList.add("correct"); }
      else { lab.classList.add("wrong"); all[order.indexOf(q.correctIndex)]?.classList.add("correct"); }
    });
    body.appendChild(lab);
  });
  typeset();
}

export function nextPractice(){
  // elige una pregunta aleatoria del banco
  current = state.bank[Math.floor(Math.random()*state.bank.length)];
  // baraja el orden de respuestas
  order = shuffle([0,1,2,3]);
  render(current);
}

export function showHint(){
  const hints = current?.hints || [];
  alert(hints[0] || "Sin pista disponible para esta pregunta.");
}

export function showSteps(){
  alert(current?.explanation || "—");
}

export function revealAnswer(){
  const body = $("#practice-body");
  const pos = order.indexOf(current.correctIndex);
  const all = $$(".choice", body);
  all.forEach(el=>el.classList.remove("correct","wrong"));
  if(all[pos]) all[pos].classList.add("correct");
  alert("Respuesta correcta resaltada en verde.");
}
