import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeLab,stepLab,viewLab } from '../src/utils/backendLab.mjs';
const apply=(...actions)=>actions.reduce(stepLab,makeLab());
test('same key returns original receipt and exactly one local write',()=>{
  const s=apply('send','send','send');assert.equal(s.request.attempts,3);assert.equal(s.request.writes,1);assert.equal(s.request.receipts[1],'R-001');assert.equal(s.event,'reuse');
});
test('a new key has a new receipt; identical retry does not increase rows',()=>{
  const s=apply('send','new','send');assert.equal(s.request.writes,2);assert.equal(s.request.receipts[2],'R-002');assert.equal(s.request.attempts,3);
});
test('interruption recovers same job and completion writes once',()=>{
  const s=apply('mode-job','accept','run','interrupt','recover','run','complete','complete');assert.equal(s.job.id,1);assert.equal(s.job.status,'DONE');assert.equal(s.job.starts,2);assert.equal(s.job.writes,1);assert.deepEqual(viewLab(s).enabled,['accept']);
});
test('invalid state operations are inert',()=>{
  const s=apply('mode-job','complete','run','interrupt','recover');assert.equal(s.job.status,'IDLE');assert.equal(s.job.writes,0);assert.deepEqual(viewLab(s).enabled,['accept']);
});
test('mode switches retain isolated state; reset returns clean state',()=>{
  const s=apply('send','mode-job','accept','mode-idem','send');assert.equal(s.request.writes,1);assert.equal(s.job.status,'QUEUED');const reset=stepLab(s,'reset');assert.equal(reset.mode,'idem');assert.equal(reset.request.writes,0);assert.equal(reset.job.status,'IDLE');
});
