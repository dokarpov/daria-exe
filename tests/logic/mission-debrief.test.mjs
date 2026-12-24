import test from 'node:test';
import assert from 'node:assert/strict';
import {act,choices,createRun,debrief,restoreRun} from '../../restored-site/src/mission.mjs';

const play = (...ids) => ids.reduce(act, createRun());
const branches = [
 ['open-analytics','trace-cohort','bring-chart'],
 ['call-research','listen','take-report'],
];
for (const [entry,detailed,short] of branches) {
 for (const decision of ['pilot','hold','scale']) {
   test(`${entry}: ${decision} distinguishes inspected evidence from a shortcut`,()=> {
     const a=play(entry,detailed,decision);
     const b=play(entry,short,decision);
     assert.notEqual(debrief(a).evidence,debrief(b).evidence);
     assert.notEqual(debrief(a).uncertainty,debrief(b).uncertainty);
     assert.equal(debrief(a).decision,debrief(b).decision);
     assert.match(debrief(a).uncertainty,/unknown|can.t|does not|not yet/i);
     assert.deepEqual(debrief(restoreRun(JSON.stringify(a.log))),debrief(a));
     assert.deepEqual(debrief(restoreRun(JSON.stringify(b.log))),debrief(b));
     assert.equal(choices(a).length,0);
   });
 }
}
test('cohort and session evidence leave different unresolved questions',()=>{
 const cohort=debrief(play('open-analytics','trace-cohort','pilot'));
 const sessions=debrief(play('call-research','listen','pilot'));
 assert.notEqual(cohort.uncertainty,sessions.uncertainty);
 assert.match(cohort.uncertainty,/cause/);
 assert.match(sessions.uncertainty,/failure rate/);
});
test('all decisions disclose trade-offs without numerical outcome scores',()=>{
 const path=['open-analytics','trace-cohort'];
 assert.match(debrief(play(...path,'pilot')).assessment,/if/);
 assert.match(debrief(play(...path,'hold')).assessment,/opportunity cost/);
 assert.match(debrief(play(...path,'scale')).assessment,/does not justify/);
 assert.equal(debrief(createRun()),null);
 assert.deepEqual(restoreRun('["scale"]'),createRun());
});
