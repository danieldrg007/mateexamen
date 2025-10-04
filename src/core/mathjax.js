// src/core/mathjax.js
let readyPromise = null;

function waitForMJ(){
  if (readyPromise) return readyPromise;
  readyPromise = new Promise((resolve) => {
    if (window.MathJax?.typesetPromise) return resolve();
    const check = () => {
      if (window.MathJax?.typesetPromise) { resolve(); clearInterval(t); }
    };
    const t = setInterval(check, 50);
  });
  return readyPromise;
}

export async function typeset(){
  await waitForMJ();
  return window.MathJax.typesetPromise();
}
