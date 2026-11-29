import assert from 'node:assert/strict';
import test from 'node:test';
import { createRun, act, choices, metrics, restoreRun } from '../src/mission.mjs';

const run = (...ids) => ids.reduce(act, createRun());

test('the first decision changes the room, evidence and player stats', () => {
  const data = run('open-analytics');
  const people = run('call-research');
  assert.equal(data.scene, 'analytics');
  assert.equal(people.scene, 'research');
  assert.notDeepEqual(data.evidence, people.evidence);
  assert.notDeepEqual(data.stats, people.stats);
  assert.notDeepEqual(choices(data).map(x => x.id), choices(people).map(x => x.id));
});

test('the three decisions produce distinct visible outcomes', () => {
  const staged = run('open-analytics', 'trace-cohort', 'pilot');
  const broad = run('call-research', 'listen', 'scale');
  const stopped = run('open-analytics', 'bring-chart', 'hold');
  assert.equal(new Set([staged.ending, broad.ending, stopped.ending]).size, 3);
  assert.notDeepEqual(metrics(staged), metrics(broad));
  assert.notDeepEqual(staged.evidence, stopped.evidence);
});

test('a reload restores only a valid, replayable sequence', () => {
  const ids = ['call-research', 'listen'];
  assert.deepEqual(restoreRun(JSON.stringify(ids)), run(...ids));
  assert.deepEqual(restoreRun('["pilot"]'), createRun());
  assert.throws(() => act(run(...ids, 'pilot'), 'scale'));
});

test('every mission route reaches a distinct authored ending and survives reload',()=>{
 let count=0;const endings=new Set();
 function walk(state){if(state.ending){count++;endings.add(state.ending);assert.deepEqual(restoreRun(JSON.stringify(state.log)),state);return;}for(const choice of choices(state))walk(act(state,choice.id));}
 walk(createRun());assert.equal(count,12);assert.equal(endings.size,3);
});
