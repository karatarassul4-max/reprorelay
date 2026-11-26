import {StrictMode,useMemo,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {adapters} from './core/adapters';
import {buildCloudAbstraction} from './core/privacy';
import {synthesize} from './core/synthesis';
import {verifyDifferential} from './core/verification';
import {createCapsule} from './core/export';
import {runPilotEvaluation} from './core/evaluation/run';
import {approvePayload} from './ai/approval';
import {analyzePrivateOnDevice} from './ai/localAnalyzer';
import {runApprovedHybrid,type PipelineState} from './ai/orchestrator';
import type {ApprovedCloudRequest,LocalAnalysis} from './ai/schemas';
import type {InferenceProvenance} from './ai/provenance';
import type {DifferentialResult} from './core/types';
import './style.css';

const samples:Record<string,string>={
 'papaparse-escape-formulae-false':'=PRIVATE_ACCOUNT_4421',
 'papaparse-custom-quote':'tenant+confidential',
 'papaparse-delimiter-consistency':'id;title;data\r\n1;private;"{\n  ""a"": 1,\n  ""b"": 2,\n  ""c"": 3,\n  ""d"": 4\n}"\r\n2;other;"{\n  ""a"": 1,\n  ""b"": 2,\n  ""c"": 3,\n  ""d"": 4\n}"'
};
const category=(id:string)=>id==='papaparse-delimiter-consistency'?'unexpected-output' as const:'serialization-invariant' as const;

function App(){
 const[id,setId]=useState(adapters[0].id),adapter=useMemo(()=>adapters.find(a=>a.id===id)!,[id]);
 const[input,setInput]=useState(samples[id]),[candidate,setCandidate]=useState(''),[result,setResult]=useState<DifferentialResult|null>(null);
 const[originalConfirmed,setOriginalConfirmed]=useState(false),[approval,setApproval]=useState<ApprovedCloudRequest>(),[analysis,setAnalysis]=useState<LocalAnalysis>();
 const[provenance,setProvenance]=useState<InferenceProvenance[]>([]),[events,setEvents]=useState<Array<{type:string;strategyId:string;candidateBytes:number;reason:string}>>([]);
 const[state,setState]=useState<PipelineState>('idle'),[error,setError]=useState(''),[pilot,setPilot]=useState<ReturnType<typeof runPilotEvaluation>>();
 const runId=useRef(0),controller=useRef<AbortController|undefined>(undefined);
 const payload=useMemo(()=>buildCloudAbstraction(id as Parameters<typeof buildCloudAbstraction>[0],input,category(id)),[id,input]);
 function invalidate(nextInput=input){runId.current++;controller.current?.abort();setInput(nextInput);setCandidate('');setResult(null);setOriginalConfirmed(false);setApproval(undefined);setAnalysis(undefined);setProvenance([]);setEvents([]);setState('idle');setError('')}
 function changeAdapter(next:string){setId(next);invalidate(samples[next])}
 function confirmOriginal(){try{const validation=adapter.validate(input);if(validation.length)throw new Error(validation.join(' '));const observation=adapter.executeBuggy(input);if(observation.passed)throw new Error('Original input does not trigger the selected regression.');setOriginalConfirmed(true);setState('idle');setError('');return true}catch(e){setOriginalConfirmed(false);setError(e instanceof Error?e.message:String(e));setState('failed');return false}}
 function deterministic(){try{if(!confirmOriginal())return;const next=synthesize(adapter,input).value;const verified=verifyDifferential(adapter,input,next);setCandidate(next);setResult(verified);setOriginalConfirmed(!verified.originalBuggy.passed);setState(verified.reproduced&&verified.patchResolves?'verified':'inconclusive')}catch(e){setError(e instanceof Error?e.message:String(e));setState('failed')}}
 async function local(){if(!originalConfirmed){setError('Confirm the original regression before local AI analysis.');return}const request=++runId.current;setState('idle');setError('');try{const out=await analyzePrivateOnDevice(input);if(request!==runId.current)return;setAnalysis(out.analysis);setProvenance([out.provenance]);setState('waiting-for-cloud-approval')}catch(e){if(request===runId.current){setError(e instanceof Error?e.message:String(e));setState('failed')}}}
 function approve(){if(!analysis){setError('Run real local structured analysis before approving cloud data.');return}try{setApproval(approvePayload(payload));setState('waiting-for-cloud-approval');setError('')}catch(e){setError(e instanceof Error?e.message:String(e))}}
 async function hybrid(){if(!approval){setError('Approve the current immutable payload first.');return}const request=++runId.current;controller.current=new AbortController();setError('');try{const out=await runApprovedHybrid({adapter,privateInput:input,payload,approval,signal:controller.current.signal,onState:s=>request===runId.current&&setState(s)});if(!out||request!==runId.current)return;setEvents(out.events);setProvenance(p=>[...p,...out.provenance]);if(out.successful){setCandidate(out.successful.candidate);setResult(out.successful.result)}}catch(e){if(request===runId.current)setError(e instanceof Error?e.message:String(e))}}
 async function download(){if(!result?.reproduced||!result.patchResolves)return;const blob=await createCapsule(adapter,candidate,result),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`${adapter.id}-capsule.zip`;a.click();URL.revokeObjectURL(url)}
 const observations=result?[['A · original / buggy',result.originalBuggy],['B · synthetic / buggy',result.syntheticBuggy],['C · synthetic / patched',result.syntheticPatched],['D · original / patched',result.originalPatched]] as const:[];
 return <main><header><p className="eyebrow">PHASE 3.2 · REAL HYBRID VALIDATION</p><h1>ReproRelay</h1><p>Share the failure. Not the data.</p></header>
 <section><h2>1 · Synthetic CSV and regression oracle</h2><label>Regression adapter<select value={id} onChange={e=>changeAdapter(e.target.value)}>{adapters.map(a=><option key={a.id} value={a.id}>{a.name} · {a.buggyVersion} → {a.patchedVersion}</option>)}</select></label><textarea value={input} onChange={e=>invalidate(e.target.value)}/><p>{new TextEncoder().encode(input).length}/{adapter.limits.maxInputBytes} bytes · state: <b>{state}</b></p><div className="actions"><button onClick={confirmOriginal}>Confirm original regression</button><button onClick={deterministic}>Deterministic reproduction</button><button disabled={!originalConfirmed} onClick={local}>Local structured analysis</button><button onClick={()=>{runId.current++;controller.current?.abort();setState('cancelled')}}>Cancel</button></div><p className={originalConfirmed?'ok':''}>Original regression: {originalConfirmed?'CONFIRMED':'not confirmed'}</p>{error&&<p className="bad">{error}</p>}</section>
 <section><h2>2 · Local Gemini Nano evidence</h2><pre>{analysis?JSON.stringify(analysis,null,2):'No real local structured result in this session.'}</pre><table><thead><tr><th>Kind</th><th>Mode</th><th>Actual source</th><th>Latency</th><th>Model</th></tr></thead><tbody>{provenance.map((p,i)=><tr key={i}><td>{p.kind}</td><td>{p.mode}</td><td>{p.source}</td><td>{p.latencyMs} ms</td><td>{p.model}</td></tr>)}</tbody></table></section>
 <section><h2>3 · Immutable approved cloud payload</h2><pre>{JSON.stringify(payload,null,2)}</pre><button disabled={!analysis} onClick={approve}>Approve this exact payload</button><p>{approval?`Approved request ${approval.requestId}. Any edit revokes it.`:'Not approved.'}</p><button disabled={!approval} onClick={hybrid}>Run cloud planner + local candidate verification</button></section>
 <section><h2>4 · Candidate search</h2>{events.length?events.map((e,i)=><article key={i}><b>{e.strategyId}</b> · {e.type} · {e.candidateBytes} bytes — {e.reason}</article>):<p>No cloud-planned candidates in this session.</p>}</section>
 <section><h2>5 · A/B/C/D differential verification</h2>{result?<><div className="grid">{observations.map(([label,o])=><article key={label}><b>{label}</b><strong>{o.passed?'PASS':'FAIL'}</strong><small>{o.summary}</small><small>{o.fingerprint?.assertionId??'no failure fingerprint'}</small></article>)}</div><p className={result.reproduced&&result.patchResolves?'ok':'bad'}>Fingerprint match: {String(result.reproduced)} · patch resolution: {String(result.patchResolves)} · {result.attempts} executions</p><details><summary>Verified synthetic fixture</summary><pre>{candidate}</pre></details><button disabled={!result.reproduced||!result.patchResolves} onClick={download}>Export Reproduction Capsule</button></>:<p>No current result. Editing input disables export and invalidates prior verification.</p>}</section>
 <section><h2>6 · Held-out pilot evaluation</h2><button onClick={()=>setPilot(runPilotEvaluation())}>Run 12 held-out scenarios</button>{pilot&&<><p>Budget: {pilot.budgetPerScenario} candidates per scenario. AI approaches remain not-run until real calls complete.</p><table><thead><tr><th>Approach</th><th>Verified</th><th>False positives</th><th>Inconclusive</th><th>Attempts</th><th>Executions</th><th>Mean bytes</th></tr></thead><tbody>{pilot.summaries.map(s=><tr key={s.approach}><td>{s.approach}</td><td>{s.verified}/{pilot.scenarioCount}</td><td>{s.falsePositives}</td><td>{s.inconclusive}</td><td>{s.totalAttempts}</td><td>{s.totalVerificationExecutions}</td><td>{s.meanFixtureBytes}</td></tr>)}</tbody></table></>}</section>
 <footer><a href="/diagnostics.html">Stable Firebase diagnostics</a> · <a href="/evaluation.html">Real evaluation dashboard</a> · No deploy, billing change, or raw private cloud fallback.</footer></main>}
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>);
