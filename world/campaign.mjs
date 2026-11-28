// Authored simulation rules, not measured operational performance.
export const owners=['Support','Engineering','Billing'];
const baseTickets=[
 ['Noor','Declined notifications. Create workspace does nothing.','Engineering'],
 ['Mateo','Payment went through twice. Please check the invoice.','Billing'],
 ['Elin','Where do I invite a teammate?','Support'],
 ['Sam','Pressed not now, then setup stopped responding.','Engineering'],
 ['Ada','I need a receipt for my subscription.','Billing'],
 ['Luis','I cannot find the workspace sharing control.','Support']
];
export function morningTickets(previous){
 const extra=Math.min(6,Math.floor((previous?.blocked||0)/100));
 return Array.from({length:6+extra},(_,i)=>{const [name,text,needs]=baseTickets[i%6];return {id:1042+i,name,text,needs,owner:'',status:'waiting'};});
}
export function startMorning(state){
 if(!state.ending||state.chapter===2)return state;
 const previous={...state.ending,rollout:state.rollout,stop:state.stop,reason:state.reason,evidence:[...state.evidence]};
 return {...state,chapter:2,room:'office',ending:null,minutes:45,evidence:[],notes:[],history:[...(state.history||[]),previous],tickets:morningTickets(previous),staff:{Support:1,Engineering:1,Billing:1},round:0,queueLog:[],reason:''};
}
export function workQueue(state){
 if(state.chapter!==2||state.ending||state.minutes<15)return state;
 const slots=Object.fromEntries(owners.map(o=>[o,Math.max(0,Math.floor(Number(state.staff[o])||0))*2]));
 if(owners.some(o=>!Number.isInteger(state.staff[o])||state.staff[o]<0||state.staff[o]>3)||owners.reduce((n,o)=>n+Number(state.staff[o]),0)!==3)return {...state,queueError:'Allocate exactly three team members.'};
 const log=[];
 const tickets=state.tickets.map(t=>{
  if(t.status==='resolved')return t;
  if(!t.owner||!slots[t.owner])return {...t,status:'waiting'};
  slots[t.owner]--;
  const resolved=t.owner===t.needs;
  log.push(`#${t.id} · ${t.owner} · ${resolved?'resolved':'returned: this team could not resolve the case'}`);
  return {...t,status:resolved?'resolved':'returned'};
 });
 return {...state,tickets,minutes:state.minutes-15,round:state.round+1,queueError:'',queueLog:[...state.queueLog,...log]};
}
export function finishMorning(s){
 if(s.chapter!==2)return s;
 const resolved=s.tickets.filter(t=>t.status==='resolved').length;
 const waiting=s.tickets.length-resolved;
 return {...s,ending:{blocked:waiting,summary:`${resolved} of ${s.tickets.length} cases resolved. ${waiting} people still need a resolution after ${s.round*15} minutes.`,evidence:waiting===0?'Each record reached a team that could resolve it. Faster replies alone would not have closed these cases.':'The unresolved cases stay in the handover. A reply or reassignment is not counted as a resolution.',next:'The next release still needs a verified permission-path repair. Your signed handover and case records are available in the shift report.'}};
}
export function restoreCampaign(raw,fallback){
 try{
  const v=JSON.parse(raw);if(!v||typeof v!=='object')return fallback;
  if(!['office','analytics','research','support','release'].includes(v.room)||!Number.isFinite(v.minutes)||v.minutes<0||v.minutes>58)return fallback;
  if(!Array.isArray(v.evidence)||!Array.isArray(v.notes)||v.notes.some(x=>typeof x!=='string'))return fallback;
  if(!Number.isFinite(v.rollout)||v.rollout<0||v.rollout>100||!Number.isFinite(v.stop)||v.stop<1||v.stop>100)return fallback;
  if(v.chapter===2){
   if(!Array.isArray(v.history)||!v.history.length||!Array.isArray(v.tickets)||v.tickets.length<6||v.tickets.length>12||!v.staff||!Number.isInteger(v.round)||v.round<0||v.round>3||!Array.isArray(v.queueLog))return fallback;
   if(v.history.some(h=>!h||typeof h.summary!=='string'||typeof h.reason!=='string'))return fallback;
   if(v.tickets.some(t=>!t||!Number.isInteger(t.id)||typeof t.name!=='string'||typeof t.text!=='string'||!owners.includes(t.needs)||!['',...owners].includes(t.owner)||!['waiting','resolved','returned'].includes(t.status)))return fallback;
   if(owners.some(o=>!Number.isInteger(v.staff[o])||v.staff[o]<0||v.staff[o]>3))return fallback;
  }
  if(v.ending&& (typeof v.ending.summary!=='string'||typeof v.ending.evidence!=='string'||typeof v.ending.next!=='string'))return fallback;
  return {...fallback,...v};
 }catch{return fallback;}
}
export function report(s){return JSON.stringify({title:'DARIA.EXE shift report',data:'Authored simulation',chapter:s.chapter||1,previous:s.history||[],evidence:s.evidence,notes:s.notes,handover:s.reason,outcome:s.ending,tickets:s.tickets||[],queueLog:s.queueLog||[]},null,2);}
