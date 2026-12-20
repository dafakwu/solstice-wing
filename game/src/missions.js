import {MISSIONS} from './config.js';import {makeTargets} from './terrain.js';
export function createMission(index){const definition=MISSIONS[index]||MISSIONS[0];return {definition,index,targets:makeTargets(definition),next:0,scans:0,complete:false};}
export function advanceMission(m,s){const t=m.targets[m.next];if(!t)return [];const d=Math.hypot(t.x-s.x,t.y-s.y,t.z-s.z);if(d<125){m.next++;m.scans++;return [t.type==='ring'?'ring':'beacon'];}return [];}
export function grade(s,m){if(s.crashed)return '—';if(m.definition.id==='approach')return s.touchdown?.grade||'C';const ratio=m.targets.length?m.scans/m.targets.length:0;return ratio>=1&&s.fuel>20?'S':ratio>=.75?'A':ratio>=.5?'B':'C';}
