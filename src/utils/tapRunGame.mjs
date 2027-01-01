// Web adaptation of taprun/modes/VsAiMode.java and taprun/core/Settings.java.
export const DISTANCE = 50;
export const MIN_GAP_MS = 60;
export const COUNTDOWN_MS = 3000;
export const SPEEDS = Object.freeze({EASY:3,NORMAL:5,HARD:9});
export const deadline = difficulty => DISTANCE / SPEEDS[difficulty] * 1000;
export function idleRace(difficulty='EASY') {
  if (!(difficulty in SPEEDS)) difficulty='EASY';
  return {difficulty,phase:'idle',startAt:0,lastTap:0,meters:0,elapsed:0,aiMeters:0,resultMs:null,taps:[]};
}
export function startRace(difficulty,now) { const state=idleRace(difficulty);return {...state,phase:'countdown',startAt:now+COUNTDOWN_MS,lastTap:now+COUNTDOWN_MS}; }
function frame(state,now) {const elapsed=Math.max(0,Math.min(now-state.startAt,deadline(state.difficulty)));return {...state,elapsed,aiMeters:Math.min(DISTANCE,SPEEDS[state.difficulty]*elapsed/1000)};}
export function tickRace(state,now) {
  if (state.phase==='countdown'&&now<state.startAt) return state;
  if (!['countdown','running'].includes(state.phase)) return state;
  const current=frame({...state,phase:'running'},now);
  if(now-state.startAt>=deadline(state.difficulty))return {...current,phase:'lost',resultMs:deadline(state.difficulty)};
  return current;
}
export function tapRace(state,now) {
  if (!['countdown','running'].includes(state.phase) || now<state.startAt) return state;
  const time=now-state.startAt,limit=deadline(state.difficulty);
  if(time>limit)return tickRace(state,now);
  if(now-state.lastTap<MIN_GAP_MS)return tickRace(state,now);
  const next=frame({...state,phase:'running',meters:state.meters+1,lastTap:now,taps:[...state.taps,time]},now);
  if(next.meters>=DISTANCE)return {...next,meters:DISTANCE,phase:'won',resultMs:time};
  return time>=limit?{...next,phase:'lost',resultMs:limit}:next;
}
export function keepBest(records,state){
  if(state.phase!=='won'||typeof state.resultMs!=='number'||!Number.isFinite(state.resultMs)||state.resultMs<=0)return records;
  const current=records[state.difficulty];return !Number.isFinite(current)||state.resultMs<current?{...records,[state.difficulty]:state.resultMs}:records;
}
export function readBest(value){
  try {const raw=JSON.parse(value||'{}'),valid={}; for(const d of Object.keys(SPEEDS)) if(Number.isFinite(raw?.[d])&&raw[d]>0&&raw[d]<=deadline(d))valid[d]=raw[d];return valid;}catch{return {};}
}

// A ghost is an actual prior winning input timeline, not inferred from a time-only record.
export const GHOST_KEY='tap-run-web-ghost-v1';
function validGhost(g,d){if(!g||!Number.isFinite(g.timeMs)||g.timeMs<=0||g.timeMs>deadline(d)||!Array.isArray(g.taps)||g.taps.length!==DISTANCE)return false;let prev=0;for(const t of g.taps){if(!Number.isFinite(t)||t-prev<MIN_GAP_MS-0.00001||t>deadline(d))return false;prev=t;}return Math.abs(prev-g.timeMs)<0.00001;}
export function readGhosts(value){try{const raw=JSON.parse(value||'{}'),valid={};for(const d of Object.keys(SPEEDS))if(validGhost(raw?.[d],d))valid[d]=raw[d];return valid;}catch{return {};}}
export function keepGhost(records,state){if(state.phase!=='won')return records;const d=state.difficulty,g={timeMs:state.resultMs,taps:[...state.taps]};if(!validGhost(g,d))return records;const old=records[d];return !old||g.timeMs<old.timeMs?{...records,[d]:g}:records;}
export function ghostMeters(ghost,elapsed){if(!ghost)return 0;return ghost.taps.filter(t=>t<=elapsed).length;}
