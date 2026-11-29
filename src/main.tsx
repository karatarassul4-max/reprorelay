import {StrictMode,useEffect,useMemo,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {adapters} from './core/adapters';
import {buildCloudAbstraction} from './core/privacy';
import {synthesize} from './core/synthesis';
import {verifyDifferential} from './core/verification';
import {createCapsule} from './core/export';
import {approvePayload} from './ai/approval';
import {analyzePrivateOnDevice} from './ai/localAnalyzer';
import {runApprovedHybrid} from './ai/orchestrator';
import type {ApprovedCloudRequest,LocalAnalysis} from './ai/schemas';
import type {InferenceProvenance} from './ai/provenance';
import type {DifferentialResult} from './core/types';
import {Badge,Card,Shell} from './ui';
import './simple.css';
import './polish.css';
import {canExportCurrent,executionLabel,type ExecutionPath} from './workflowState';

type Phase='idle'|'confirming'|'analyzing'|'awaiting-approval'|'generating'|'verifying'|'complete'|'failed'|'cancelled';
type Mode='hybrid'|'deterministic';
const DEFAULT_ID='papaparse-delimiter-consistency';
const samples:Record<string,string>={
 'papaparse-escape-formulae-false':'=SYNTHETIC_ACCOUNT_4421',
 'papaparse-custom-quote':'tenant+synthetic',
 [DEFAULT_ID]:'id;title;data\r\n1;synthetic;"{\n  ""a"": 1,\n  ""b"": 2,\n  ""c"": 3,\n  ""d"": 4\n}"\r\n2;other;"{\n  ""a"": 1,\n  ""b"": 2,\n  ""c"": 3,\n  ""d"": 4\n}"'
};
const descriptions:Record<string,string>={
 'papaparse-escape-formulae-false':'Formula escaping when escapeFormulae is disabled.',
 'papaparse-custom-quote':'A custom quote-character boundary regression.',
 [DEFAULT_ID]:'A multiline CSV parsing regression involving delimiter consistency.'
};
const category=(id:string)=>id===DEFAULT_ID?'unexpected-output' as const:'serialization-invariant' as const;
const phaseLabels:Record<Phase,string>={idle:'Ready',confirming:'Confirming original regression',analyzing:'Analyzing on device','awaiting-approval':'Awaiting cloud approval',generating:'Generating reproduction',verifying:'Verifying results',complete:'Complete',failed:'Failed',cancelled:'Cancelled'};

function App(){
 const[id,setId]=useState(DEFAULT_ID),adapter=useMemo(()=>adapters.find(a=>a.id===id)!,[id]);
 const[input,setInput]=useState(samples[DEFAULT_ID]),[candidate,setCandidate]=useState(''),[result,setResult]=useState<DifferentialResult|null>(null);
 const[analysis,setAnalysis]=useState<LocalAnalysis>(),[approval,setApproval]=useState<ApprovedCloudRequest>();
 const[provenance,setProvenance]=useState<InferenceProvenance[]>([]),[events,setEvents]=useState<Array<{type:string;strategyId:string;candidateBytes:number;reason:string}>>([]);
 const[phase,setPhase]=useState<Phase>('idle'),[path,setPath]=useState<ExecutionPath>('none'),[error,setError]=useState('');
 const[mode,setMode]=useState<Mode>('hybrid'),[fallback,setFallback]=useState(false),[advanced,setAdvanced]=useState(false),[started,setStarted]=useState(false);
 const runId=useRef(0),controller=useRef<AbortController|undefined>(undefined),operationLocked=useRef(false);
 const consentRef=useRef<HTMLElement|null>(null),resultRef=useRef<HTMLElement|null>(null),settingsRef=useRef<HTMLElement|null>(null);
 const payload=useMemo(()=>buildCloudAbstraction(id as Parameters<typeof buildCloudAbstraction>[0],input,category(id)),[id,input]);
 const busy=['confirming','analyzing','generating','verifying'].includes(phase),verified=!!result?.reproduced&&!!result.patchResolves;
 const canExport=canExportCurrent(path,!!result?.reproduced,!!result?.patchResolves);
 useEffect(()=>{const target=phase==='awaiting-approval'?consentRef.current:verified?resultRef.current:null;if(!target)return;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;target.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});target.focus({preventScroll:true})},[phase,verified]);
 useEffect(()=>{if(advanced)settingsRef.current?.focus({preventScroll:true})},[advanced]);
 function clearRun(nextPhase:Phase='idle'){runId.current++;controller.current?.abort();controller.current=undefined;operationLocked.current=false;setCandidate('');setResult(null);setAnalysis(undefined);setApproval(undefined);setProvenance([]);setEvents([]);setError('');setPath('none');setPhase(nextPhase);setStarted(false)}
 function changeInput(next:string){clearRun();setInput(next)}
 function changeAdapter(next:string){clearRun();setId(next);setInput('')}
 function changeMode(next:Mode){clearRun();setMode(next)}
 function loadExample(){clearRun();setInput(samples[id])}
 function confirmOriginal(){const validation=adapter.validate(input);if(validation.length)throw new Error(validation.join(' '));if(adapter.executeBuggy(input).passed)throw new Error('This input does not reproduce the selected regression in the buggy version.')}
 function finishDeterministic(isFallback:boolean){setPhase('generating');const next=synthesize(adapter,input).value;setPhase('verifying');const checked=verifyDifferential(adapter,input,next);setCandidate(next);setResult(checked);const ok=checked.reproduced&&checked.patchResolves;setPath(ok?(isFallback?'deterministic-fallback-verified':'deterministic-verified'):'inconclusive');setPhase(ok?'complete':'failed');operationLocked.current=false;if(!ok)setError('The generated fixture did not satisfy the differential verification oracle.')}
 async function generate(){if(operationLocked.current||busy)return;clearRun();operationLocked.current=true;setStarted(true);const request=runId.current;setPhase('confirming');try{confirmOriginal();if(request!==runId.current)return;if(mode==='deterministic'){finishDeterministic(false);return}setPhase('analyzing');const local=await analyzePrivateOnDevice(input);if(request!==runId.current)return;setAnalysis(local.analysis);setProvenance([local.provenance]);setPhase('awaiting-approval');operationLocked.current=false}catch(e){if(request!==runId.current)return;operationLocked.current=false;setError(e instanceof Error?e.message:String(e));setPath('failed');setPhase('failed')}}
 async function approveAndContinue(){if(operationLocked.current||!analysis||phase!=='awaiting-approval')return;operationLocked.current=true;const request=++runId.current,immutableApproval=approvePayload(payload);setApproval(immutableApproval);controller.current=new AbortController();setError('');setPhase('generating');try{const out=await runApprovedHybrid({adapter,privateInput:input,payload,approval:immutableApproval,signal:controller.current.signal,allowDeterministicFallback:fallback,onState:s=>{if(request!==runId.current)return;if(s==='cloud-planning')setPhase('generating');else if(s==='candidate-search')setPhase('verifying');else if(s==='cancelled')setPhase('cancelled')}});if(!out||request!==runId.current)return;operationLocked.current=false;setEvents(out.events);setProvenance(p=>[...p,...out.provenance]);setPath(out.executionPath);if(out.successful){setCandidate(out.successful.candidate);setResult(out.successful.result);setPhase('complete')}else{setPhase('failed');setError('No candidate passed deterministic verification.')}if('fallbackReason'in out&&out.fallbackReason)setError(`Cloud planning failed. A separately labelled deterministic fallback was used: ${out.fallbackReason}`)}catch(e){if(request===runId.current){operationLocked.current=false;setPath('failed');setPhase('failed');setError(e instanceof Error?e.message:String(e))}}}
 function continueLocally(){if(phase!=='awaiting-approval')return;setApproval(undefined);finishDeterministic(false)}
 function fallbackLocally(){setStarted(true);setError('');try{confirmOriginal();finishDeterministic(true)}catch(e){setPath('failed');setPhase('failed');setError(e instanceof Error?e.message:String(e))}}
 function cancel(){if(!busy)return;runId.current++;controller.current?.abort();operationLocked.current=false;setApproval(undefined);setPhase('cancelled');setPath('cancelled');setError('Operation cancelled. Nothing was approved or exported.')}
 async function download(){if(!canExport)return;const blob=await createCapsule(adapter,candidate,result!),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`${adapter.id}-capsule.zip`;a.click();URL.revokeObjectURL(url)}
 const observations=result?[['A','Original on buggy',result.originalBuggy],['B','Synthetic on buggy',result.syntheticBuggy],['C','Synthetic on patched',result.syntheticPatched],['D','Original on patched',result.originalPatched]] as const:[];
 const displayPath=executionLabel(path);
 return <Shell page="Workspace" compact actions={<button className="header-settings" aria-label="Advanced settings" aria-expanded={advanced} aria-controls="advanced-settings" onClick={()=>setAdvanced(v=>!v)}><span aria-hidden="true">⚙</span></button>}><div className="simple-shell">
  <header className="simple-hero"><p className="eyebrow">Privacy-first regression reproduction</p><h1>Share the failure. <span>Not the data.</span></h1><p>Turn a sensitive-shaped CSV regression into a safe, executable reproduction verified against real buggy and patched packages.</p></header>
  {!verified&&<Card className="composer"><div className="composer-heading"><div><h2>Generate a safe reproduction</h2><p>Choose the regression and provide the smallest input that still triggers it.</p></div>{displayPath&&<Badge tone={path==='cancelled'?'warn':'bad'}>{displayPath}</Badge>}</div>
   <div className="setup-grid simple-setup"><label className="field"><span>Regression adapter</span><div className="select-wrap"><select aria-label="Regression adapter" value={id} disabled={busy} onChange={e=>changeAdapter(e.target.value)}>{adapters.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></div><small className="helper">{descriptions[id]}</small></label><div className="version-pair" aria-label="Package versions"><div className="version"><small>Buggy</small><b>{adapter.buggyVersion}</b></div><span className="version-arrow">→</span><div className="version"><small>Patched</small><b>{adapter.patchedVersion}</b></div></div></div>
   <label className="field input-block"><span>CSV input</span><textarea className="editor" aria-label="CSV input" spellCheck={false} value={input} disabled={busy} onChange={e=>changeInput(e.target.value)}/></label>
   <div className="input-actions"><button className="ghost" disabled={busy} onClick={loadExample}>Load guided example</button><span>Loads synthetic text only. It does not run or transmit anything.</span></div>
   <div className="privacy-note"><b>Private by default</b><span>Your CSV remains in this browser. Cloud processing requires a separate review and explicit approval of categorical metadata.</span></div>
   {(started||phase!=='idle')&&<section className="progress-panel" aria-live="polite"><div className="progress-title"><b>{phaseLabels[phase]}</b>{busy&&<button className="ghost compact-button" onClick={cancel}>Cancel</button>}</div><ol className="simple-progress">{['Confirming original regression','Analyzing on device','Awaiting cloud approval','Generating reproduction','Verifying results'].map((label,index)=>{const order:Phase[]=['confirming','analyzing','awaiting-approval','generating','verifying'];const current=order.indexOf(phase),done=phase==='complete'||current>index;return <li className={done?'done':current===index?'active':''} key={label}><i/>{label}</li>})}</ol></section>}
   {phase==='awaiting-approval'&&<section className="consent-panel focus-target" ref={consentRef} tabIndex={-1} aria-labelledby="consent-title"><p className="eyebrow">Explicit cloud consent</p><h3 id="consent-title">Review exactly what will leave this device</h3><p>Only this immutable categorical snapshot will be sent. It contains no CSV rows, filenames, stack traces, or unrestricted model text.</p><pre className="code payload-code">{JSON.stringify(payload,null,2)}</pre><div className="consent-actions"><button onClick={approveAndContinue}>Approve &amp; continue</button><button className="secondary" onClick={continueLocally}>Continue locally</button></div><small>Continuing locally rejects cloud transmission and uses deterministic execution intentionally.</small></section>}
   {error&&<div className="error-box" role="alert"><b>{phase==='cancelled'?'Execution cancelled':'Could not complete this path'}</b><p>{error}</p>{phase==='failed'&&mode==='hybrid'&&<button className="secondary" onClick={fallbackLocally}>Use deterministic fallback</button>}</div>}
   <div className="primary-row">{!busy&&phase!=='awaiting-approval'&&<button className="primary-action" disabled={!input.trim()} onClick={generate}>Generate safe reproduction</button>}<button className="settings-link" aria-expanded={advanced} aria-controls="advanced-settings" onClick={()=>setAdvanced(v=>!v)}>Advanced settings <span aria-hidden="true">{advanced?'↑':'↓'}</span></button></div>
   {advanced&&<aside className="settings-drawer focus-target" ref={settingsRef} tabIndex={-1} id="advanced-settings"><div><p className="eyebrow">Execution</p><div className="mode-tabs"><button className={mode==='hybrid'?'active':''} onClick={()=>changeMode('hybrid')}>Hybrid AI</button><button className={mode==='deterministic'?'active':''} onClick={()=>changeMode('deterministic')}>Deterministic</button></div><label className="check-row"><input type="checkbox" checked={fallback} onChange={e=>setFallback(e.target.checked)}/><span><b>Automatic deterministic fallback</b><small>If AI fails, run deterministic search and label it separately.</small></span></label></div><nav aria-label="Technical pages"><a href="/evaluation.html">Evaluation</a><a href="/diagnostics.html">Diagnostics</a><a href="/how.html">How it works</a></nav></aside>}
  </Card>}
  {verified&&<section className="focus-target" ref={resultRef} tabIndex={-1} aria-labelledby="verified-heading"><Card className="success-card"><div className="success-mark">✓</div><p className="eyebrow">Execution mode · {displayPath}</p><h2 id="verified-heading">Reproduction verified</h2><p className="success-copy">The synthetic fixture reproduces the bug in {adapter.buggyVersion} and confirms that it is resolved in {adapter.patchedVersion}.</p><div className="outcome-pair"><div><small>Buggy {adapter.buggyVersion}</small><b>Bug reproduced</b></div><div><small>Patched {adapter.patchedVersion}</small><b>Bug resolved</b></div></div><div className="result-actions"><button className="primary-action" disabled={!canExport} onClick={download}>Download reproduction</button><button className="secondary" onClick={()=>clearRun()}>Create another reproduction</button></div><div className="detail-stack">
   <details><summary>Synthetic fixture</summary><pre className="code">{candidate}</pre></details><details><summary>Full A/B/C/D verification matrix</summary><div className="verification-grid">{observations.map(([key,label,o])=><article className={`verification-cell ${o.passed?'pass':'fail'}`} key={key}><span>{key} · {label}</span><strong>{o.passed?'PASS':'FAIL'}</strong><small>{o.summary}</small></article>)}</div></details><details><summary>Fingerprint and patch resolution</summary><p className="helper">Fingerprint match: {String(result.reproduced)} · Patch resolution: {String(result.patchResolves)} · {result.attempts} oracle executions.</p></details><details><summary>Inference provenance and latency</summary>{provenance.length?<div className="provenance-list">{provenance.map((p,i)=><div className="provenance-item" key={i}><span>{p.mode} · {p.source}</span><b>{p.latencyMs} ms</b></div>)}</div>:<p className="helper">No AI calls were made. This was intentional deterministic execution.</p>}</details><details><summary>Candidate search</summary>{events.length?events.map((e,i)=><div className="provenance-item" key={i}><span>{e.strategyId} · {e.type}</span><b>{e.candidateBytes} B</b></div>):<p className="helper">The adapter produced one deterministic candidate.</p>}</details><details><summary>Capsule contents</summary><p className="file-tree">fixture.csv<br/>verification.json<br/>reproduce.mjs<br/>package.json<br/>README.md</p></details>
  </div></Card></section>}
  <footer className="footer simple-footer">No private input is stored · No automatic cloud approval · Deterministic proof decides success</footer>
 </div></Shell>
}
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>);
