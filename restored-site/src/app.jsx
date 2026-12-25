import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {act, choices, createRun, endings, debrief, restoreRun, scenes} from './mission.mjs';

const storageKey = 'daria.early-signal.r1';
const asset = (name) => './assets/' + name + '.webp';
const stats = ['Clarity', 'Influence', 'Patience'];
const ambientFiles = {office:'home',analytics:'evidence_lab',research:'evidence_lab',launch:'decision_room',roof:'home'};
const readSave = () => {
  try { return restoreRun(localStorage.getItem(storageKey)); }
  catch { return createRun(); }
};

function Landing({resume, completed, start, saveNotice}) {
  const landing = useRef(null);
  useEffect(() => {
    let frame = 0;
    const move = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => landing.current?.style.setProperty('--scroll', Math.min(window.scrollY, 800) * .16 + 'px'));
    };
    window.addEventListener('scroll',move,{passive:true});
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll',move); };
  },[]);
  return <main className="landing" ref={landing}>
    <div className="hero">
      <div className="hero-art" />
      <header className="landing-nav"><b>DARIA<span>.EXE</span></b><span>NIGHT 01 / 23:02</span></header>
      <div className="hero-copy">
        <p className="eyebrow"><i/> CASE 01 — EARLY SIGNAL</p>
        <h1>The numbers<br/>look <em>good.</em></h1>
        <p>Sign-ups have quadrupled. At midnight, the new onboarding goes live for everyone.</p>
        <a className="primary" href="#brief">Read the briefing <span aria-hidden="true">↓</span></a>
      </div>
      <div className="signal"><span>NEW SIGN-UPS</span><strong>4×</strong><small>Release night</small></div>
    </div>
    <section className="brief" id="brief" aria-labelledby="brief-title">
      <div className="brief-art"><img src={asset('working')} alt="Dasha, the product lead, at her laptop" loading="lazy"/></div>
      <div className="brief-copy">
        <p className="eyebrow"><i/> INCOMING / RELEASE ROOM</p>
        <h2 id="brief-title">“Can we tell the company this worked?”</h2>
        <p>You’re the product lead on duty. Follow the data or talk to Research, then decide what goes live. Each action changes what you know and what happens next.</p>
        <button className="primary" onClick={() => start(resume)}>{completed ? 'Review completed mission' : resume ? 'Resume mission' : 'Enter the office'} <span aria-hidden="true">→</span></button>
      {completed && <button className="new-run" onClick={() => start(false)}>Start a new run</button>}
        <p className="save-note" role="status">{saveNotice || 'Progress saves on this device. You can leave and resume later.'}</p>
      </div>
    </section>
  </main>;
}

function App() {
  const [run, setRun] = useState(readSave);
  const [started, setStarted] = useState(false);
  const [sound, setSound] = useState(false);
  const [deltas, setDeltas] = useState([]);
  const [saveNotice,setSaveNotice] = useState('');
  const panelTitle = useRef(null);
  const effect = useRef(null);
  const actions = choices(run);
  const ending = endings[run.ending];
  const assessment = debrief(run);
  const stage = ending ? {title:'The rooftop',image:'rooftop',portrait:'portrait',location:'04 / ROOFTOP',time:'08:00',line:'The morning shift is going to want the short version.',...ending} : scenes[run.scene];
  const lastEvidence = run.evidence.at(-1);

  function start(resume) {
    if (!resume) replay();
    setStarted(true);
    window.scrollTo({top:0,behavior:'instant'});
  }

  function replay() {
    setRun(createRun());
    setDeltas([]);
    try { localStorage.removeItem(storageKey);setSaveNotice(''); } catch {setSaveNotice('Progress cannot be saved on this device. Keep this tab open to continue.');}
  }

  function choose(id) {
    const next = act(run,id);
    setDeltas(next.stats.map((value,i) => value-run.stats[i]));
    setRun(next);
    try { localStorage.setItem(storageKey,JSON.stringify(next.log));setSaveNotice(''); } catch {setSaveNotice('Progress cannot be saved on this device. Keep this tab open to continue.');}
    if (sound) {
      effect.current?.pause();
      effect.current = new Audio('./assets/' + (next.ending ? 'decision_saved' : 'evidence_found') + '.m4a');
      effect.current.volume = .32;
      effect.current.play().catch(() => {});
    }
  }

  useEffect(() => {
    if (started) panelTitle.current?.focus();
  },[started,run.scene]);

  useEffect(() => {
    if (!started || !sound) return;
    const track = new Audio('./assets/' + ambientFiles[run.scene] + '.m4a');
    track.loop = true;
    track.volume = .25;
    const syncAudio=()=>{if(document.hidden)track.pause();else track.play().catch(()=>{});};
    syncAudio();document.addEventListener('visibilitychange',syncAudio);
    return () => { track.pause();document.removeEventListener('visibilitychange',syncAudio); };
  },[started,sound,run.scene]);

  useEffect(()=>{if(!sound||!started)effect.current?.pause();return ()=>effect.current?.pause();},[sound,started]);

  useEffect(() => {
    if (!started || ending) return;
    function keyPress(event) {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const index = ['1','2','3'].indexOf(event.key);
      if (actions[index]) { event.preventDefault(); choose(actions[index].id); }
    }
    window.addEventListener('keydown',keyPress);
    return () => window.removeEventListener('keydown',keyPress);
  },[started,run,sound]);

  if (!started) return <Landing start={start} resume={run.log.length > 0} completed={!!ending} saveNotice={saveNotice}/>;
  return <main className="game">
    <header className="game-header">
      <button className="wordmark" onClick={() => {setStarted(false); window.scrollTo(0,0);}} aria-label="Save and exit to title">DARIA<span>.EXE</span><small>Save &amp; exit</small></button>
      <span className="case-name">NIGHT 01 / EARLY SIGNAL</span>
      <button className="audio" aria-pressed={sound} onClick={() => setSound(!sound)}>Sound {sound ? 'on' : 'off'}</button>
    </header>
    <div className="world" data-outcome={run.ending || undefined} key={stage.image} style={{'--room':'url(' + asset(stage.image) + ')'}}>
      <div className="world-core"/>
      <div className="city-lights" aria-hidden="true"/>
      <div className="world-header"><span>{stage.location}</span><time>{stage.time}</time></div>
      <div className="stats" aria-label="Player stats">{stats.map((name,index) =>
        <div className={'stat stat-'+index} key={name}>
          <span>{name}</span><b>{run.stats[index]}</b>
          <div className="meter"><i style={{width:run.stats[index]+'%'}}/></div>
          {!!deltas[index] && <small>{deltas[index]>0?'+':''}{deltas[index]}</small>}
        </div>)}</div>
      <img className="character" src={asset(stage.portrait)} alt=""/>
      <p className="line"><b>DASHA</b>{stage.line}</p>
      <div className="world-metric"><span>{stage.label}</span><strong>{stage.value}</strong><small>{stage.note}</small></div>
    </div>
    <div className={ending ? "deck ending-deck" : "deck"}>
      {saveNotice && <p className="save-warning" role="status">{saveNotice}</p>}
      <section className="task">
        <p className="eyebrow"><i/>{ending ? 'MISSION COMPLETE' : stage.location}</p>
        <h1 ref={panelTitle} tabIndex="-1">{stage.title}</h1>
        <p>{ending ? ending.summary : stage.goal}</p>
        {ending && <p>Illustrative scenario: {ending.consequence}</p>}
        {!ending && <div className="actions">{actions.map((option,index) =>
          <button className="action" key={option.id} onClick={() => choose(option.id)}>
            <kbd>{index+1}</kbd><span><strong>{option.title}</strong><small>{option.hint}</small></span><span aria-hidden="true">→</span>
          </button>)}</div>}
      </section>
      <aside className="evidence">
        {ending ? <>
          <h2>Debrief</h2>
          <p><strong>{assessment.assessment}</strong></p>
          <p>{assessment.evidence}: {assessment.basis}</p>
          <p>{assessment.uncertainty}</p>
          <details><summary>Decision and next step</summary>
            <p>{assessment.rationale}</p><p>{assessment.next}</p>
          </details>
          <details><summary>Review your evidence</summary><ol>{run.evidence.map(item => <li key={item}>{item}</li>)}</ol></details>
        </> : <>
          <h2>Field notes</h2>
          <p>{lastEvidence || 'The launch message reports four times as many sign-ups. The release is scheduled for midnight.'}</p>
          {run.evidence.length > 1 && <details><summary>Earlier evidence</summary><ol>{run.evidence.slice(0,-1).map(item => <li key={item}>{item}</li>)}</ol></details>}
        </>}
      </aside>
      {ending && <div className="ending-actions">
        <button className="primary" onClick={replay}>Play again <span aria-hidden="true">↻</span></button>
      </div>}
    </div>
  </main>;
}

createRoot(document.getElementById('root')).render(<App/>);
