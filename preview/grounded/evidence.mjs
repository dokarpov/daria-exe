export const pct=(n,d)=>100*n/d;
export function compare(groups,metric='day7'){
 const [a,b]=groups,pa=a[metric]/a.players,pb=b[metric]/b.players;
 const diff=pb-pa,se=Math.sqrt(pa*(1-pa)/a.players+pb*(1-pb)/b.players);
 return {metric,a:pa*100,b:pb*100,difference:diff*100,relative:(pb/pa-1)*100,low:(diff-1.96*se)*100,high:(diff+1.96*se)*100};
}
export function fromCSV(text){
 const rows=text.replace(/^\uFEFF/,'').trim().split(/\r?\n/).map(r=>r.split(','));
 const head=rows.shift();if(head.join(',')!=='userid,version,sum_gamerounds,retention_1,retention_7')throw Error('Use the original five-column Cookie Cats CSV.');
 const groups=['gate_30','gate_40'].map(version=>({version,players:0,day1:0,day7:0,rounds:0,maxRounds:0}));
 const ids=new Set();for(const row of rows){const [id,version,rounds,d1,d7]=row;const g=groups.find(g=>g.version===version);if(row.length!==5||!/^\d+$/.test(id)||ids.has(id)||!g||!/^\d+$/.test(rounds)||!['TRUE','FALSE'].includes(d1)||!['TRUE','FALSE'].includes(d7))throw Error('Invalid or duplicate row. Nothing was imported.');ids.add(id);g.players++;g.day1+=Number(d1==='TRUE');g.day7+=Number(d7==='TRUE');g.rounds+=Number(rounds);g.maxRounds=Math.max(g.maxRounds,Number(rounds));}
 if(groups.some(g=>!g.players))throw Error('Both experiment groups must be present.');return {rows:rows.length,groups};
}
export const initial=()=>({records:{},handovers:[],legacyHandover:null,room:'lobby',x:48,y:78,pins:[],metric:'day1',recommendation:'',memo:'',submitted:false});
export function restore(raw){
 try{
  const s=JSON.parse(raw);
  if(!s||!['lobby','research','analytics','launch','rooftop'].includes(s.room)||!Number.isFinite(s.x)||!Number.isFinite(s.y)||s.x<5||s.x>95||s.y<30||s.y>86||!Array.isArray(s.pins)||s.pins.some(p=>!['source','day1','day7','limitations'].includes(p))||!['day1','day7'].includes(s.metric)||typeof s.memo!=='string'||!['','gate_30','gate_40','defer'].includes(s.recommendation)||typeof s.submitted!=='boolean')return initial();
  const records=s.records||{},handovers=s.handovers||[];
  if(typeof records!=='object'||Array.isArray(records)||!Array.isArray(handovers))return initial();
  for(const [id,r] of Object.entries(records))if(!s.pins.includes(id)||r?.id!==id||!validRecord(r))return initial();
  for(const [i,h] of handovers.entries())if(!h||h.version!==i+1||typeof h.signedAt!=='string'||!Number.isFinite(Date.parse(h.signedAt))||typeof h.memo!=='string'||!['gate_30','gate_40','defer'].includes(h.recommendation)||!Array.isArray(h.records)||h.records.some(r=>!validRecord(r))||!Array.isArray(h.unrecorded)||h.unrecorded.some(id=>!['source','day1','day7','limitations'].includes(id)))return initial();
  const legacyHandover=s.legacyHandover||(!('handovers'in s)&&s.submitted?{recommendation:s.recommendation,memo:s.memo,pins:[...s.pins],note:'Saved before evidence snapshots were supported. Exact historical evidence values were not recorded.'}:null);
  return {...initial(),...s,records,handovers,legacyHandover};
 }catch{return initial();}
}

export function validRecord(r){
 if(!r||!['source','day1','day7','limitations'].includes(r.id)||!Number.isFinite(Date.parse(r.capturedAt))||typeof r.sourceURL!=='string'||!r.sourceURL.startsWith('https://')||!/^([a-f0-9]{64})$/.test(r.sourceHash)||!Number.isInteger(r.rows)||r.rows<1)return false;
 if(r.id==='limitations')return Array.isArray(r.missing)&&r.missing.every(x=>typeof x==='string');
 if(!Array.isArray(r.groups)||r.groups.length!==2||r.groups.some(g=>!g||typeof g.version!=='string'||!Number.isInteger(g.players)||g.players<1))return false;
 if(r.id==='source')return true;
 return r.groups.every(g=>Number.isInteger(g.returned)&&g.returned>=0&&g.returned<=g.players)&&Boolean(r.analysis&&['a','b','difference','relative','low','high'].every(k=>Number.isFinite(r.analysis[k])));
}
