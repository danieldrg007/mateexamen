import { store } from './utils.js';
import { seedQuestions } from '../data/bank.js';

export const state = new Proxy({
  bank: store.get("bank", seedQuestions),
  solved: store.get("solved", 0),
  correct: store.get("correct", 0),
  timeSpent: store.get("timeSpent", 0)
},{
  set(obj,k,v){ obj[k]=v; if(["bank","solved","correct","timeSpent"].includes(k)) store.set(k,v); return true; }
});
