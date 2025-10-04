// src/features/exam.js
import { $, $$, shuffle, now } from '../core/utils.js';
import { state } from '../core/state.js';
import { typeset } from '../core/mathjax.js';

let current = [];        // preguntas del examen actual
let startTime = 0;       // timestamp de inicio
let timerHandle = null;  // setInterval id
let endAt = 0;           // timestamp fin (si hay límite)
let choiceOrders = [];   // arreglo de órdenes por pregunta

function readConfig(){
  const n = Math.max(1, parseInt($("#numq").value || "1", 10));
  const mins = Math.max(0, parseInt($("#timer").value || "0", 10));
  return { n, mins };
}

function pickQuestions(n){
  const pool = shuffle(state.bank.slice());
  return pool.slice(0, Math.min(n, pool.length));
}

function renderExam(){
  const ol = $("#exam-list"); ol.innerHTML = "";
  choiceOrders = current.map(() => shuffle([0,1,2,3]));

  current.forEach((q, idx)=>{
    const li = document.createElement("li");
    li.className = "question";
    li.dataset.qid = q.id;

    const stem = document.createElement("div");
    stem.className = "q-stem";
    stem.innerHTML = `<strong>${idx+1}.</strong> ${q.stem}`;
    li.appendChild(stem);

    choiceOrders[idx].forEach(ci=>{
      const lab = document.createElement("label");
      lab.className = "choice";
      lab.innerHTML = `<input type="radio" name="q${idx}" value="${ci}"> ${q.choices[ci]}`;
      li.appendChild(lab);
    });

    ol.appendChild(li);
  });

  typeset();
}

function startTimer(mins){
  clearInterval(timerHandle);
  const meta = $("#exam-meta");

  if (mins <= 0){
    meta.textContent = `Preguntas: ${current.length} — Sin límite de tiempo`;
    return;
  }

  endAt = startTime + mins*60*1000;

  timerHandle = setInterval(()=>{
    const left = Math.max(0, endAt - now());
    const mm = String(Math.floor(left/60000)).padStart(2,"0");
    const ss = String(Math.floor((left%60000)/1000)).padStart(2,"0");
    meta.textContent = `Preguntas: ${current.length} — Reloj: ${mm}:${ss}`;

    if(left <= 0){
      clearInterval(timerHandle);
      gradeExam(); // auto-entrega
    }
  }, 200);
}

export function startExam(){
  const { n, mins } = readConfig();
  current = pickQuestions(n);
  startTime = now();
  $("#results").hidden = true;

  renderExam();
  startTimer(mins);
}

export function gradeExam(){
  clearInterval(timerHandle);

  const answers = $$("#exam-list .question").map((li, idx)=>{
    const picked = li.querySelector("input:checked");
    return picked ? parseInt(picked.value, 10) : null;
  });

  let correct = 0;
  $$("#exam-list .question").forEach((li, idx)=>{
    const q = current[idx];
    const labels = $$(".choice", li);

    // limpiar estilos
    labels.forEach(l => l.classList.remove("correct","wrong"));

    // marcar correcta según el orden mostrado
    const shownOrder = choiceOrders[idx];
    shownOrder.forEach((ci, j)=>{
      if (ci === q.correctIndex) labels[j].classList.add("correct");
    });

    // marcar la elegida si es incorrecta
    const chosen = answers[idx];
    if (chosen !== null && chosen !== q.correctIndex){
      const j = shownOrder.indexOf(chosen);
      if (j >= 0) labels[j].classList.add("wrong");
    }

    // explicación
    const expl = document.createElement("div");
    expl.className = "expl";
    expl.innerHTML = `<em>Explicación:</em> ${q.explanation || "—"}`;
    li.appendChild(expl);

    if (answers[idx] === q.correctIndex) correct++;
  });

  const elapsed = (now() - startTime)/1000;
  const pct = Math.round(100*correct/current.length);

  const res = $("#results");
  res.hidden = false;
  res.innerHTML = `Resultado: <strong>${correct}/${current.length}</strong> (${pct}%) — Tiempo: ${elapsed.toFixed(1)} s`;
}
