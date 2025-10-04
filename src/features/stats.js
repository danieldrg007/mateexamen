import { $ } from '../core/utils.js';
import { state } from '../core/state.js';
export function updateStats(){
  $("#stats").textContent = `Resueltas: ${state.solved} | Correctas: ${state.correct}`;
}
