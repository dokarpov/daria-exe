export const scenes = {
  office: { title: 'Dasha’s office', image: 'lobby', portrait: 'working', location: '01 / OFFICE', time: '23:02',
    line: 'Four times the sign-ups. The launch channel already ordered cake.',
    goal: 'At midnight, the new onboarding goes to everyone. Find out whether those sign-ups become active users.',
    label: 'NEW SIGN-UPS', value: '100,000', note: '4× the previous launch' },
  analytics: { title: 'Analytics lab', image: 'analytics', portrait: 'thinking', location: '02 / ANALYTICS', time: '23:18',
    line: 'Sixty thousand opened setup. The chart ends right where things get interesting.',
    goal: 'The aggregate funnel drops at setup. Trace the launch cohort or bring the chart to the release room.',
    label: 'OPENED SETUP', value: '60,000', note: 'of 100,000 sign-ups' },
  research: { title: 'Research lab', image: 'research', portrait: 'thinking', location: '02 / RESEARCH', time: '23:21',
    line: 'Inez found people who made it through setup. Then she watched them try to use it.',
    goal: 'The recordings are ready. Watch the failed attempts or take Inez’s initial report to the release room.',
    label: 'SESSIONS FLAGGED', value: '6', note: 'of 8 recordings show a stall' },
  launch: { title: 'Release room', image: 'launch', portrait: 'portrait', location: '03 / RELEASE', time: '23:48',
    line: 'Twelve minutes. Tell me which risk you’re willing to own.',
    goal: 'Decide what ships at midnight. Your report follows the rollout.',
    label: 'COMPLETED FIRST ACTION', value: '20,000', note: 'of 100,000 sign-ups' },
};

export const endings = {
  pilot: { title: 'A smaller blast radius', value: '10%', label: 'ROLLOUT CAP', note: 'Focused pilot · instrumentation on',
    summary: 'A small cohort gets the new flow. The team can watch whether the first action improves before expanding.',
    consequence: 'Support stays inside capacity, and the pilot produces a cleaner signal the morning shift can act on.' },
  scale: { title: 'A dashboard worth celebrating', value: '+38%', label: 'SETUP SUPPORT TICKETS', note: 'Full rollout · 08:00 incident',
    summary: 'The new onboarding reaches everyone. Support opens a queue for people who can’t finish setup.',
    consequence: 'Sign-ups win the morning dashboard. A support surge turns the setup problem into a release incident.' },
  hold: { title: 'One night bought back', value: '0%', label: 'NEW ROLLOUT', note: 'Release paused · fix queued',
    summary: 'The previous flow stays live. Engineering gets one shift to reproduce the failure and add a check.',
    consequence: 'Customers avoid the wider failure. The launch group loses its slot, and the team still needs a measured pilot.' },
};

const graph = {
  office: [
    {id:'open-analytics', title:'Open the live funnel', hint:'Follow the sign-ups through setup.', to:'analytics', delta:[12,0,-8], evidence:'The dashboard’s 100,000 sign-ups lead to 60,000 setup starts.'},
    {id:'call-research', title:'Call Inez in Research', hint:'Find out what new users actually experienced.', to:'research', delta:[7,9,-12], evidence:'Inez flagged six of eight launch sessions for a setup stall.'},
  ],
  analytics: [
    {id:'trace-cohort', title:'Trace the launch cohort', hint:'Follow the first action and what happens the next day.', to:'launch', delta:[18,3,-11], evidence:'100,000 signed up, 60,000 opened setup, 20,000 completed the first action and 10,000 returned.'},
    {id:'bring-chart', title:'Take the aggregate to Release', hint:'Save time and present the whole funnel.', to:'launch', delta:[4,5,-3], evidence:'The aggregate confirms 20,000 first actions. It leaves the reason for the drop open.'},
  ],
  research: [
    {id:'listen', title:'Watch the failed sessions', hint:'See where customers get stuck.', to:'launch', delta:[13,9,-12], evidence:'Six users stalled after a permission prompt. A separate rollup shows 20,000 first actions.'},
    {id:'take-report', title:'Take Inez’s report to Release', hint:'Carry an early signal into the decision.', to:'launch', delta:[4,4,-3], evidence:'Inez reports repeated stalls. The rollup shows 20,000 first actions, and the trigger still needs checking.'},
  ],
  launch: [
    {id:'pilot', title:'Run a 10% pilot', hint:'Watch the first action and support volume.', to:'roof', delta:[7,4,-4], evidence:'Release capped at 10% with a check on first action and support volume.'},
    {id:'hold', title:'Hold overnight', hint:'Keep the previous flow and fix setup.', to:'roof', delta:[3,-8,-2], evidence:'Release frozen. Engineering owns the setup fix and first-action check.'},
    {id:'scale', title:'Roll out to everyone', hint:'Keep the slot and take the risk.', to:'roof', delta:[-7,9,-2], evidence:'Rollout authorized for the full audience. Support will handle new cases.'},
  ],
};

export function createRun() {
  return {scene:'office', stats:[52,62,74], evidence:[], log:[], ending:null};
}

export function choices(run) {
  return graph[run.scene] ?? [];
}

export function act(run,id) {
  const option = choices(run).find(option => option.id === id);
  if (!option) throw new RangeError('This action is unavailable');
  return {
    scene:option.to,
    stats:run.stats.map((value,index) => Math.max(0, Math.min(100,value+option.delta[index]))),
    evidence:[...run.evidence,option.evidence],
    log:[...run.log,id],
    ending:option.to === 'roof' ? id : null,
  };
}

// Authored evidence assessments, not measured effects or predictive scores.
// Derive solely from the paths the player actually observed and recorded.
export function debrief(run) {
  if (!run.ending) return null;
  let observation;
  if (run.log.includes('trace-cohort')) {
    observation = {
      evidence:'Launch cohort traced',
      basis:'Only 20,000 of 100,000 sign-ups completed a first action; 10,000 returned.',
      uncertainty:'The funnel does not identify the cause of the setup drop.',
      next:'Inspect recorded failures or reproduce setup before picking a fix.',
    };
  } else if (run.log.includes('listen')) {
    observation = {
      evidence:'Setup stall observed',
      basis:'Six of eight recordings stall after a permission prompt. The aggregate shows 20,000 first actions.',
      uncertainty:'Eight recordings can’t establish the failure rate across the full launch cohort.',
      next:'Check prevalence by cohort and device before expanding exposure.',
    };
  } else if (run.log.includes('bring-chart')) {
    observation = {
      evidence:'Aggregate funnel reviewed',
      basis:'20,000 first actions follow 100,000 sign-ups. The deeper cohort was not inspected.',
      uncertainty:'The next-day return rate and the reason for the drop are unknown.',
      next:'Trace a cohort and inspect failures before treating the dashboard as launch success.',
    };
  } else {
    observation = {
      evidence:'Initial research report reviewed',
      basis:'Inez flagged stalls and the aggregate shows 20,000 first actions. The recordings were not examined.',
      uncertainty:'The trigger, prevalence and whether the same failure recurs are unknown.',
      next:'Inspect the recordings and reproduce setup before selecting a specific fix.',
    };
  }
  const decision = {
    pilot: {decision:'Limited pilot', assessment:'A proportionate test, if the guardrails are active.', rationale:'Limit exposure, monitor first actions and support volume, and decide a stopping threshold before expanding.'},
    hold: {decision:'Release paused', assessment:'A cautious choice with an opportunity cost.', rationale:'Keep the previous flow while reproducing the stall; verify the fix and validate it with a measured pilot.'},
    scale: {decision:'Full rollout', assessment:'The evidence does not justify full exposure.', rationale:'More sign-ups do not establish successful setup or activation. Wider exposure risks support load before the remaining uncertainty is resolved.'},
  }[run.ending];
  return {...observation,...decision};
}

export function metrics(run) {
  const [clarity,influence] = run.stats;
  const quality = 35 + Number(run.log.includes('trace-cohort'))*40 +
    Number(run.log.includes('listen'))*32 + Math.max(0,clarity-52)/3;
  const impact = {pilot:84,hold:70,scale:28}[run.ending] ?? 50;
  return [clarity,Math.min(100,Math.round(quality)),Math.round(impact + (influence-62)/4)];
}

export function restoreRun(value) {
  try {
    const ids = JSON.parse(value);
    if (Array.isArray(ids) && ids.length <= 3) return ids.reduce(act,createRun());
  } catch {}
  return createRun();
}
