import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {initial,restore} from '../../explore/evidence.mjs';
import {captureRecord,signHandover,exportCase,cameraFrame} from '../../explore/records.mjs';
const data=JSON.parse(await readFile(new URL('../../explore/dataset.json',import.meta.url)));
const time='2026-11-28T16:00:00.000Z';
test('signed handover preserves captured counts and source when draft and source change',()=>{
 const source=structuredClone(data);const draft={...initial(),pins:['day7'],records:{day7:captureRecord(source,'day7',time)},recommendation:'gate_30',memo:'Keep gate 30 based on observed day-seven returns; revenue is absent.'};
 const s=signHandover(draft,source,time);const signed=JSON.stringify(s.handovers[0]);
 s.memo='A later draft changes its wording.';s.pins.push('limitations');s.records.day7.groups[0].returned=1;source.groups[0].day7=1;
 assert.equal(JSON.stringify(s.handovers[0]),signed);assert.equal(s.handovers[0].records[0].groups[0].returned,8502);
});
test('revisions append and exports cannot mutate saved evidence',()=>{
 let s={...initial(),pins:['source'],records:{source:captureRecord(data,'source',time)},recommendation:'defer',memo:'Request revenue data and protocol details before making a wider recommendation.'};
 s=signHandover(s,data,time);s.memo='A revised recommendation keeps the observed retention evidence separate from revenue.';s=signHandover(s,data,'2026-11-28T16:05:00.000Z');
 assert.deepEqual(s.handovers.map(h=>h.version),[1,2]);assert.notEqual(s.handovers[0].memo,s.handovers[1].memo);
 const out=exportCase(s,data);out.signedHandovers[0].memo='changed externally';assert.notEqual(s.handovers[0].memo,out.signedHandovers[0].memo);
 assert.deepEqual(restore(JSON.stringify(s)),s);
});
test('older signed saves are retained without fabricating historical snapshots',()=>{
 const old={room:'rooftop',x:48,y:76,pins:['day7'],metric:'day7',recommendation:'gate_30',memo:'Original recommendation saved before snapshots.',submitted:true};
 const s=restore(JSON.stringify(old));assert.equal(s.handovers.length,0);assert.equal(s.legacyHandover.memo,old.memo);assert.deepEqual(s.records,{});
});
test('malformed nested evidence is rejected instead of breaking the case file',()=>{
 const s={...initial(),pins:['day7'],records:{day7:{id:'day7',sourceHash:data.sha256,capturedAt:time}}};assert.deepEqual(restore(JSON.stringify(s)),initial());
});
test('camera covers the viewport and keeps the player reachable in portrait and landscape',()=>{
 for(const [w,h] of [[390,844],[844,390],[1440,900],[320,640]])for(const x of [5,48,95]){
  const c=cameraFrame(w,h,x,78);assert.ok(c.width>=w&&c.height>=h);assert.ok(c.left>=0&&c.left<=c.width-w);assert.ok(c.top>=0&&c.top<=c.height-h);const px=x*c.width/100-c.left;assert.ok(px>=0&&px<=w);
 }
});
