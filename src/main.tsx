import {StrictMode,useMemo,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {adapters} from './core/adapters';
import {buildCloudAbstraction} from './core/privacy';
import {synthesize} from './core/synthesis';
import {verifyDifferential} from './core/verification';
import {createCapsule} from './core/export';
import {approvePayload} from './ai/approval';
import {analyzePrivateOnDevice} from './ai/localAnalyzer';
import {runApprovedHybrid,type PipelineState} from './ai/orchestrator';
import type {ApprovedCloudRequest,LocalAnalysis} from './ai/schemas';
import type {InferenceProvenance} from './ai/provenance';
import type {DifferentialResult} from './core/types';
import {Badge,Card,Empty,Metric,PageHeader,Shell,Step} from './ui';

const samples:Record<string,string>={
 'papaparse-escape-formulae-false':'=SYNTHETIC_ACCOUNT_4421',
 'papaparse-custom-quote':'tenant+synthetic',
 'papaparse-delimiter-consistency':'id;title;data\r\n1;synthetic;"{\n  ""a"": 1,\n  ""b"": 2,\n  ""c"": 3,\n  ""d"": 4\n}"\r\n2;other;"{\n  ""a"": 1,\n  ""b"": 2,\n  ""c"": 3,\n  ""d"": 4\n}"'
};
const descriptions:Record<string,string>={
 'papaparse-escape-formulae-false':'A real serialization regression where escapeFormulae:false was ignored.',
 'papaparse-custom-quote':'A quote-boundary regression triggered by a custom plus-sign quote character.',
 'papaparse-delimiter-consistency':'A multiline parsing regression involving delimiter consistency.'
};
const category=(id:string)=>id==='papaparse-delimiter-consistency'?'unexpected-output' as const:'serialization-invariant' as const;

function App(){
 const[id,setId]=useState(adapters[0].id),adapter=useMemo(()=>adapters.find(a=>a.id===id)!,[id]);
 const[input,setInput]=useState(samples[id]),[candidate,setCandidate]=useState(''),[result,setResult]=useState<DifferentialResult|null>(null);
 const[originalConfirmed,setOriginalConfirmed]=useState(false),[approval,setApproval]=useState<ApprovedCloudRequest>(),[analysis,setAnalysis]=useState<LocalAnalysis>();
 const[provenance,setProvenance]=useState<InferenceProvenance[]>([]),[events,setEvents]=useState<Array<{type:string;strategyId:string;candidateBytes:number;reason:string}>>([]);
 const[state,setState]=useState<PipelineState>('idle'),[executionPath,setExecutionPath]=useState('none'),[error,setError]=useState(''),[mode,setMode]=useState<'deterministic'|'hybrid'>('deterministic');
 const runId=useRef(0),controller=useRef<AbortController|undefined>(undefined);
 const payload=useMemo(()=>buildCloudAbstraction(id as Parameters<typeof buildCloudAbstraction>[0],input,category(id)),[id,input]);
 const busy=executionPath.endsWith('-running')||state==='cloud-planning'||state==='candidate-search';
 function invalidate(nextInput=input){runId.current++;controller.current?.abort();setInput(nextInput);setCandidate('');setResult(null);setOriginalConfirmed(false);setApproval(undefined);setAnalysis(undefined);setProvenance([]);setEvents([]);setState('idle');setExecutionPath('none');setError('')}
 function changeAdapter(next:string){setId(next);invalidate(samples[next])}
 function confirmOriginal(){try{const validation=adapter.validate(input);if(validation.length)throw new Error(validation.join(' '));const observation=adapter.executeBuggy(input);if(observation.passed)throw new Error('Original input does not trigger the selected regression.');setOriginalConfirmed(true);setState('idle');setError('');return true}catch(e){setOriginalConfirmed(false);setError(e instanceof Error?e.message:String(e));setState('failed');return false}}
 function deterministic(){try{if(!confirmOriginal())return;const next=synthesize(adapter,input).value,verified=verifyDifferential(adapter,input,next);setCandidate(next);setResult(verified);setOriginalConfirmed(!verified.originalBuggy.passed);setExecutionPath(verified.reproduced&&verified.patchResolves?'deterministic-fallback-verified':'inconclusive');setState(verified.reproduced&&verified.patchResolves?'fallback-verified':'inconclusive')}catch(e){setError(e instanceof Error?e.message:String(e));setExecutionPath('failed');setState('failed')}}
 async function local(){if(!originalConfirmed){setError('Confirm the original regression before local AI analysis.');return}const request=++runId.current;setExecutionPath('local-ai-running');setError('');try{const out=await analyzePrivateOnDevice(input);if(request!==runId.current)return;setAnalysis(out.analysis);setProvenance([out.provenance]);setExecutionPath('local-ai-accepted');setState('waiting-for-cloud-approval')}catch(e){if(request===runId.current){setError(`${e instanceof Error?e.message:String(e)} Deterministic reproduction remains available.`);setExecutionPath('failed');setState('failed')}}}
 function approve(){if(!analysis){setError('Run real local structured analysis before approving cloud data.');return}try{setApproval(approvePayload(payload));setState('waiting-for-cloud-approval');setError('')}catch(e){setError(e instanceof Error?e.message:String(e))}}
 async function hybrid(){if(!approval){setError('Approve the current immutable payload first.');return}const request=++runId.current;controller.current=new AbortController();setError('');setExecutionPath('cloud-ai-running');try{const out=await runApprovedHybrid({adapter,privateInput:input,payload,approval,signal:controller.current.signal,onState:s=>request===runId.current&&setState(s)});if(!out||request!==runId.current)return;setExecutionPath(out.executionPath);setEvents(out.events);setProvenance(p=>[...p,...out.provenance]);if('fallbackReason'in out&&out.fallbackReason)setError(`Cloud AI failed: ${out.fallbackReason}. Deterministic fallback ran separately.`);if(out.successful){setCandidate(out.successful.candidate);setResult(out.successful.result)}}catch(e){if(request===runId.current){setExecutionPath('failed');setError(e instanceof Error?e.message:String(e))}}}
 async function download(){if(!result?.reproduced||!result.patchResolves)return;const blob=await createCapsule(adapter,candidate,result),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`${adapter.id}-capsule.zip`;a.click();URL.revokeObjectURL(url)}
 const observations=result?[['A','Original · buggy',result.originalBuggy],['B','Synthetic · buggy',result.syntheticBuggy],['C','Synthetic · patched',result.syntheticPatched],['D','Original · patched',result.originalPatched]] as const:[];
 const inputBytes=new TextEncoder().encode(input).length,candidateBytes=new TextEncoder().encode(candidate).length;
 const verified=!!result?.reproduced&&!!result.patchResolves;
 const stepState=(done:boolean,active:boolean):'done'|'active'|'idle'|'failed'=>done?'done':error&&active?'failed':active?'active':'idle';
 return <Shell page="Workspace">
  <PageHeader eyebrow="Regression workspace" title="Build a safe, verified reproduction.">Start with a synthetic demonstration, keep raw input on-device, and accept a candidate only when real buggy and patched packages prove the behavior.</PageHeader>
  <div className="workspace"><div className="workspace-main">
   <Card title="Configure regression" eyebrow="Stage 1" action={<Badge tone={originalConfirmed?'good':'neutral'}>{originalConfirmed?'trigger confirmed':'awaiting check'}</Badge>}>
    <div className="setup-grid"><label className="field"><span>Regression adapter</span><div className="select-wrap"><select value={id} onChange={e=>changeAdapter(e.target.value)}>{adapters.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></div><small className="helper">{descriptions[id]}</small></label><div className="version-pair"><div className="version"><small>Buggy</small><b>{adapter.buggyVersion}</b></div><span className="version-arrow">→</span><div className="version"><small>Patched</small><b>{adapter.patchedVersion}</b></div></div></div>
    <div className="demo-callout"><div><b>Guided demonstration</b><p>Uses a verified synthetic PapaParse fixture. No private data or cloud request.</p></div><button onClick={deterministic}>Run deterministic demo</button></div>
   </Card>
   <Card title="Input and candidate" eyebrow="Stage 2" action={<Badge tone="cyan">browser boundary</Badge>}>
    <div className="comparison"><div><div className="pane-label"><b>Private-shaped synthetic input</b><span>{inputBytes} B</span></div><textarea className="editor" aria-label="Synthetic regression input" value={input} onChange={e=>invalidate(e.target.value)}/></div><div><div className="pane-label"><b>Verified synthetic fixture</b><span>{candidate?candidateBytes+' B':'not generated'}</span></div>{candidate?<pre className="code" style={{minHeight:205}}>{candidate}</pre>:<Empty title="No candidate yet">Run deterministic reproduction or complete the approved Hybrid workflow.</Empty>}</div></div>
    <div className="metric-grid"><Metric label="Input size" value={inputBytes+' B'}/><Metric label="Candidate size" value={candidate?candidateBytes+' B':'—'}/><Metric label="Reduction" value={candidate?Math.max(0,Math.round((1-candidateBytes/inputBytes)*100))+'%':'—'}/><Metric label="Oracle executions" value={result?.attempts??0}/></div>
   </Card>
   <Card title="Differential verification" eyebrow="Stage 3" action={<Badge tone={verified?'good':result?'bad':'neutral'}>{verified?'verified':result?'not verified':'not run'}</Badge>}>
    {result?<><div className="verification-grid">{observations.map(([key,label,o])=><article className={`verification-cell ${o.passed?'pass':'fail'}`} key={key}><span>{key} · {label}</span><strong>{o.passed?'PASS':'FAIL'}</strong><small>{o.summary}</small></article>)}</div><div className={`result-banner ${verified?'':'bad'}`}><div><b>{verified?'Behavior reproduced and resolved':'Candidate did not satisfy the oracle'}</b><p className="helper">Fingerprint match: {String(result.reproduced)} · Patch resolution: {String(result.patchResolves)} · Behavioral proof only.</p></div><Badge tone={executionPath==='hybrid-verified'?'cyan':verified?'warn':'bad'}>{executionPath}</Badge></div></>:<Empty title="Verification has not run">A/B/C/D results will compare original and synthetic fixtures across buggy and patched versions.</Empty>}
   </Card>
  </div><aside className="workspace-side">
   <Card title="Execution path" eyebrow="Workflow"><div className="mode-tabs"><button className={mode==='deterministic'?'active':''} onClick={()=>setMode('deterministic')}>Deterministic</button><button className={mode==='hybrid'?'active':''} onClick={()=>setMode('hybrid')}>Hybrid AI</button></div><ol className="pipeline"><Step state={stepState(originalConfirmed,!originalConfirmed)} title="Confirm original trigger">Runs locally against the buggy package.</Step><Step state={stepState(!!analysis,originalConfirmed&&!analysis&&mode==='hybrid')} title="Analyze on device">Gemini Nano returns categorical structure.</Step><Step state={stepState(!!approval,!!analysis&&!approval)} title="Approve cloud payload">Nothing is sent before explicit approval.</Step><Step state={stepState(verified,!!approval&&!result)} title="Plan and verify">Cloud plan, local synthesis, deterministic oracle.</Step></ol><div className="actions"><button className="secondary" onClick={confirmOriginal}>Confirm trigger</button>{mode==='deterministic'?<button onClick={deterministic}>Reproduce locally</button>:<button disabled={!originalConfirmed} onClick={local}>Analyze on device</button>}<button className="ghost" disabled={!busy} onClick={()=>{runId.current++;controller.current?.abort();setState('cancelled');setExecutionPath('cancelled')}}>Cancel</button></div>{error&&<p className="error-box">{error}</p>}</Card>
   {mode==='hybrid'&&<Card title="Cloud approval" eyebrow="Privacy gate" action={<Badge tone={approval?'good':'warn'}>{approval?'approved':'required'}</Badge>}><div className="approval"><b>Exact categorical payload</b><p>Raw CSV, filenames, stack traces, and unrestricted model text are excluded.</p></div><details><summary>Inspect outbound payload</summary><pre className="code">{JSON.stringify(payload,null,2)}</pre></details><div className="actions"><button className="secondary" disabled={!analysis} onClick={approve}>Approve exact payload</button><button disabled={!approval} onClick={hybrid}>Run cloud planner</button></div></Card>}
   <Card title="Inference provenance" eyebrow="Measured runtime">{provenance.length?<div className="provenance-list">{provenance.map((p,i)=><div className="provenance-item" key={i}><span>{p.kind} · {p.source}</span><b>{p.latencyMs} ms</b></div>)}</div>:<Empty title="No model calls in this session">Deterministic execution does not fabricate AI activity.</Empty>}</Card>
   <Card title="Reproduction Capsule" eyebrow="Portable evidence" action={<Badge tone={verified?'good':'neutral'}>{verified?'unlocked':'locked'}</Badge>}><div className="file-tree">fixture.csv<br/>verification.json<br/>reproduce.mjs<br/>package.json<br/>README.md</div><p className="helper">Export contains only the verified synthetic fixture and executable behavioral test.</p><button disabled={!verified} onClick={download}>Export verified ZIP</button></Card>
   {events.length>0&&<Card title="Candidate search" eyebrow="Cloud plan">{events.map((e,i)=><div className="provenance-item" key={i}><span>{e.strategyId} · {e.type}</span><b>{e.candidateBytes} B</b></div>)}</Card>}
  </aside></div>
  <footer className="footer">No automatic publication · No raw cloud fallback · Firebase App Check preserved</footer>
 </Shell>;
}
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>);
