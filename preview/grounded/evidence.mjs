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
export const initial=()=>({room:'lobby',x:48,y:78,pins:[],metric:'day1',recommendation:'',memo:'',submitted:false});
export function restore(raw){try{const s=JSON.parse(raw);if(!s||!['lobby','research','analytics','launch','rooftop'].includes(s.room)||!Number.isFinite(s.x)||!Number.isFinite(s.y)||s.x<5||s.x>95||s.y<30||s.y>86||!Array.isArray(s.pins)||s.pins.some(p=>!['source','day1','day7','limitations'].includes(p))||!['day1','day7'].includes(s.metric)||typeof s.memo!=='string'||!['','gate_30','gate_40','defer'].includes(s.recommendation)||typeof s.submitted!=='boolean')return initial();return s;}catch{return initial();}}
