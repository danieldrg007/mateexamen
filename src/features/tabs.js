import { $, $$ } from '../core/utils.js';
export function setupTabs(onShow){
  $$(".tab-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      $$(".tab-btn").forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");
      const tab = btn.dataset.tab;
      $$(".tab").forEach(t=>t.classList.remove("active"));
      $("#tab-"+tab).classList.add("active");
      onShow?.(tab);
    });
  });
}
