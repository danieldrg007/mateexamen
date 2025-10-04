// src/main.js (solo la parte de práctica)
import { setupTabs } from './features/tabs.js';
import { nextPractice, showHint, showSteps, revealAnswer } from './features/practice.js';
import { startExam, gradeExam } from './features/exam.js';
import { setupLessonsUI } from './features/lessons.js';
import { updateStats } from './features/stats.js';

window.addEventListener("DOMContentLoaded", ()=>{
  setupTabs((tab)=>{ if(tab==="estadisticas") updateStats(); if(tab==="lecciones") setupLessonsUI(); });

  // PRÁCTICA
  document.getElementById("btn-siguiente").onclick = nextPractice;
  document.getElementById("btn-ver-pista").onclick = showHint;
  document.getElementById("btn-ver-pasos").onclick = showSteps;
  document.getElementById("btn-ver-respuesta").onclick = revealAnswer;

  // EXAMEN
  document.getElementById("btn-generar").onclick = startExam;
  document.getElementById("btn-entregar").onclick = gradeExam;

  // primera carga
  nextPractice();
});
