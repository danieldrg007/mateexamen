import { $ } from '../core/utils.js';
import { typeset } from '../core/mathjax.js';

export function setupLessonsUI(){
  const box = $("#lesson-gen");
  box.innerHTML = '<div class="q-stem">Ejemplo: $(3x-2y)^2 = 9x^2 - 12xy + 4y^2$</div>';
  typeset();
}
