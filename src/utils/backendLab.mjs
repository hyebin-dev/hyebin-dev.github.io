/** Educational UI state only. No network, persistence, or backend calls. */
export const makeLab = () => ({
  mode: 'idem', request: { key: 1, attempts: 0, writes: 0, receipts: {} },
  job: { id: 0, status: 'IDLE', starts: 0, writes: 0 },
  message: '같은 요청을 두 번 보내 보세요. 저장 건수가 달라지는지 확인할 수 있어요.', event: 'idle',
});
const receipt = number => `R-${String(number).padStart(3, '0')}`;
const jobId = number => `J-${String(number).padStart(3, '0')}`;
export function stepLab(state, action) {
  if (action === 'reset') return { ...makeLab(), mode: state.mode,
    message: state.mode === 'idem' ? makeLab().message : '작업을 접수한 뒤 실행·중단·복구를 순서대로 체험해 보세요.' };
  if (action === 'mode-idem' || action === 'mode-job') {
    const mode = action.slice(5);
    return { ...state, mode, event: 'idle', message: mode === 'idem'
      ? '같은 키를 재전송해도 접수증과 저장 건수는 그대로입니다.'
      : '한 개의 모의 작업과 워커 상태를 단계별로 확인해 보세요.' };
  }
  if (state.mode === 'idem' && ['send', 'new'].includes(action)) {
    const key = state.request.key + (action === 'new' ? 1 : 0);
    const reused = Boolean(state.request.receipts[key]);
    const writes = state.request.writes + (reused ? 0 : 1);
    const id = reused ? state.request.receipts[key] : receipt(writes);
    return { ...state, request: { key, attempts: state.request.attempts + 1, writes,
      receipts: { ...state.request.receipts, [key]: id } }, event: reused ? 'reuse' : 'write',
      message: reused ? `기존 접수증 ${id} 반환 · 중복 저장 없음` : `새 접수증 ${id} 발급 · DB에 1건 저장` };
  }
  if (state.mode !== 'job') return state;
  const j = state.job;
  if (action === 'accept' && ['IDLE', 'DONE'].includes(j.status))
    return { ...state, job: { ...j, id: j.id + 1, status: 'QUEUED' }, event: 'queued', message: `HTTP 202 · ${jobId(j.id + 1)} 접수, 작업은 DB에서 대기 중` };
  if (action === 'run' && j.status === 'QUEUED')
    return { ...state, job: { ...j, status: 'RUNNING', starts: j.starts + 1 }, event: 'running', message: `${jobId(j.id)} 선점 성공 · 워커가 실행 중` };
  if (action === 'complete' && j.status === 'RUNNING')
    return { ...state, job: { ...j, status: 'DONE', writes: j.writes + 1 }, event: 'done', message: `${jobId(j.id)} 결과가 안전하게 저장되었습니다.` };
  if (action === 'interrupt' && j.status === 'RUNNING')
    return { ...state, job: { ...j, status: 'INTERRUPTED' }, event: 'interrupt', message: '서버가 중단된 상황을 가정합니다. 아직 저장된 결과가 없습니다.' };
  if (action === 'recover' && j.status === 'INTERRUPTED')
    return { ...state, job: { ...j, status: 'QUEUED' }, event: 'recover', message: '결과 없음 확인 후 같은 작업 ID로 다시 대기합니다. 모의 복구입니다.' };
  return state;
}
export function viewLab(state) {
  const { request: r, job: j } = state;
  return state.mode === 'idem' ? { fields: [String(r.attempts), String(r.writes), r.receipts[r.key] || '—'], labels:['요청 수','저장 건수','접수증'], nodes:[`KEY-${String(r.key).padStart(2,'0')}`,state.event === 'reuse' ? 'REUSED' : r.receipts[r.key] ? 'ACCEPTED' : 'READY',`ROWS ${r.writes}`], enabled:['send','new'] } : {
    fields: [j.id ? jobId(j.id) : '—', String(j.starts), String(j.writes)], labels:['작업 ID','실행 시도','완료 결과'],
    nodes:[j.status === 'IDLE' ? 'READY' : '202 ACCEPTED',j.status === 'RUNNING' ? 'RUNNING' : j.status === 'INTERRUPTED' ? 'STOPPED' : j.status === 'DONE' ? 'DONE' : j.status === 'QUEUED' ? 'QUEUED' : 'IDLE',j.status === 'DONE' ? 'COMMITTED' : 'NO RESULT'],
    enabled: { IDLE:['accept'],QUEUED:['run'],RUNNING:['complete','interrupt'],INTERRUPTED:['recover'],DONE:['accept'] }[j.status] || [],
  };
}
