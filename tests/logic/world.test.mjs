import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fresh,pin,conclude,cohorts,rate} from '../../world/model.mjs';
test('segments partition the launch funnel',()=>{for(const k of ['signups','setup','action','returning'])assert.equal(cohorts[2][k]+cohorts[3][k],cohorts[1][k]);assert.equal(rate(2000,40000),'5.0');});
test('evidence consumes time only once',()=>{let s=pin(fresh(),'cohort');assert.equal(s.minutes,50);assert.deepEqual(pin(s,'cohort'),s);assert.deepEqual(pin({...s,minutes:0},'mechanism'),{...s,minutes:0});});
test('exposure changes consequences; incomplete evidence stays explicit',()=>{assert.equal(conclude({...fresh(),rollout:0}).ending.blocked,0);assert.equal(conclude({...fresh(),rollout:100}).ending.blocked,10000);assert.match(conclude(fresh()).ending.evidence,/without collected evidence/);});
