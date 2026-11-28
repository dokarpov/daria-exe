import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {compare,fromCSV,initial,restore} from '../../explore/evidence.mjs';
const data=JSON.parse(await readFile(new URL('../../explore/dataset.json',import.meta.url)));
test('published denominators and retained counts match the inspected file',()=>{assert.equal(data.rows,90189);assert.equal(data.groups.reduce((n,g)=>n+g.players,0),data.rows);assert.deepEqual(data.groups.map(g=>[g.players,g.day1,g.day7]),[[44700,20034,8502],[45489,20119,8279]]);});
test('day 1 interval spans zero; day 7 decrease is separated from zero under stated approximation',()=>{const a=compare(data.groups,'day1'),b=compare(data.groups,'day7');assert.ok(a.low<0&&a.high>0);assert.ok(b.high<0);assert.ok(Math.abs(b.difference-(-0.820130))<0.0001);});
test('CSV parser recomputes data and rejects malformed groups and duplicate identifiers',()=>{const csv='userid,version,sum_gamerounds,retention_1,retention_7\n1,gate_30,5,TRUE,FALSE\n2,gate_40,6,FALSE,TRUE';const r=fromCSV(csv);assert.equal(r.groups[0].day1,1);assert.equal(r.groups[1].day7,1);assert.throws(()=>fromCSV(csv+'\n1,gate_30,4,TRUE,TRUE'));assert.throws(()=>fromCSV(csv.replace('gate_40','other')));});
test('saved investigation survives reload; malformed source and position state recovers',()=>{const s={...initial(),pins:['day7'],memo:'A signed observation',recommendation:'defer'};assert.deepEqual(restore(JSON.stringify(s)),s);for(const raw of ['{bad',JSON.stringify({...s,x:Infinity}),JSON.stringify({...s,pins:['fake-log']})])assert.deepEqual(restore(raw),initial());});
