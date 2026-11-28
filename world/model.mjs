export const cohorts = [
 {id:'old',name:'Previous flow',signups:25000,setup:18000,action:12500,returning:10000},
 {id:'new',name:'Launch cohort',signups:100000,setup:60000,action:20000,returning:10000},
 {id:'denied',name:'Launch · permission denied',signups:40000,setup:36000,action:2000,returning:1000},
 {id:'allowed',name:'Launch · permission allowed',signups:60000,setup:24000,action:18000,returning:9000},
];
export const fresh = () => ({chapter:1,history:[],room:'office',evidence:[],notes:[],minutes:58,cohort:'new',permission:'unknown',attempts:0,rollout:10,stop:5,reason:'',ending:null});
export const rate = (n,d) => d ? (100*n/d).toFixed(1) : '0.0';
export function pin(s,id) {
 if(s.evidence.includes(id)) return s;
 const costs={cohort:8,mechanism:12,tickets:6};
 if(!costs[id] || s.minutes < costs[id]) return s;
 return {...s,evidence:[...s.evidence,id],minutes:s.minutes-costs[id]};
}
export function conclude(s) {
 const exposure=Number(s.rollout), known=s.evidence.includes('mechanism'), measured=s.evidence.includes('cohort');
 const plannedBlocked=Math.round(10000*(exposure/100));
 const paused=exposure>0 && Number(s.stop)<10;
 const blocked=paused?Math.min(10,plannedBlocked):plannedBlocked;
 return {...s,ending:{blocked,paused,plannedBlocked,monitor:exposure===0?'No new users exposed.':paused?'00:05 · 10 of the first 100 attempts failed (10%). The configured threshold was exceeded; rollout paused.':'00:05 · 10 of the first 100 attempts failed (10%). The configured threshold was not exceeded; rollout continued.',summary:exposure===0?'The old flow stays live. Engineering has one night to repair the permission path.':paused?`The ${exposure}% rollout was capped after its first 100 attempts. The automatic stop limited this simulated incident to ${blocked} blocked users.`:exposure<=10?`The pilot opens to ${exposure}% of users. The permission failure remains; ${blocked.toLocaleString()} simulated users hit it.`:`The release reaches ${exposure}% of users. ${blocked.toLocaleString()} simulated users encounter the permission failure.`,
 evidence:known&&measured?'Your handover connects the cohort drop to a reproduced failure.':known?'You reproduced the failure, but did not establish the cohort comparison.':measured?'You measured the cohort drop. Its mechanism is still unverified.':'Your release went ahead without collected evidence.',
 next:paused?'The rollout paused automatically. The morning shift inherits the incident and your signed handover.':exposure===0?'Morning mission: verify the repair against the same cohort.':`Pause the pilot if failed first actions exceed ${s.stop}%. Support needs an owner before expansion.`}};
}
