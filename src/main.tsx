import { StrictMode, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { adapters } from './core/adapters';
import { runDeterministicBenchmark } from './core/benchmark/run';
import { createCapsule } from './core/export';
import { buildCloudAbstraction, validateCloudAbstraction } from './core/privacy';
import { synthesize } from './core/synthesis';
import { verifyDifferential } from './core/verification';
import type { DifferentialResult } from './core/types';
import './style.css';
const samples:Record<string,string>={'papaparse-escape-formulae-false':'=PRIVATE_ACCOUNT_4421','papaparse-custom-quote':'tenant+confidential','papaparse-delimiter-consistency':'id;title;data\r\n1;private;"{\n  ""a"": 1,\n  ""b"": 2,\n  ""c"": 3,\n  ""d"": 4\n}"\r\n2;other;"{\n  ""a"": 1,\n  ""b"": 2,\n  ""c"": 3,\n  ""d"": 4\n}"'};
function App(){
 const [id,setId]=useState(adapters[0].id),adapter=useMemo(()=>adapters.find(a=>a.id===id)!,[id]);
 const [input,setInput]=useState(samples[id]),[candidate,setCandidate]=useState(''),[result,setResult]=useState<DifferentialResult|null>(null),[approved,setApproved]=useState(false),[bench,setBench]=useState<ReturnType<typeof runDeterministicBenchmark>|null>(null);
 const category=adapter.executeBuggy(input).fingerprint?.category??'unexpected-output';
 const payload=buildCloudAbstraction(adapter.id as Parameters<typeof buildCloudAbstraction>[0],input,category);
 function change(next:string){setId(next);setInput(samples[next]);setCandidate('');setResult(null);setApproved(false)}
 function run(){const next=synthesize(adapter,input).value;setCandidate(next);setResult(verifyDifferential(adapter,input,next))}
 async function download(){if(!result)return;const blob=await createCapsule(adapter,candidate,result),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`${adapter.id}-capsule.zip`;a.click();URL.revokeObjectURL(url)}
 return <main><header><p className="eyebrow">PHASE 2 · CORE ENGINEERING</p><h1>ReproRelay</h1><p>Privacy-first differential reproduction of browser-safe JavaScript regressions.</p></header>
 <section><h2>1 · Private local workspace</h2><label>Bug adapter<select value={id} onChange={e=>change(e.target.value)}>{adapters.map(a=><option key={a.id} value={a.id}>{a.name} · {a.buggyVersion} → {a.patchedVersion}</option>)}</select></label><textarea value={input} onChange={e=>setInput(e.target.value)}/><div className="actions"><button onClick={run}>Synthesize and verify A/B/C/D</button><span>{new TextEncoder().encode(input).length}/{adapter.limits.maxInputBytes} bytes</span></div></section>
 <section><h2>2 · Privacy boundary</h2><p>Raw input remains local. Only this fixed-schema abstraction is eligible for cloud advice.</p><pre>{JSON.stringify(payload,null,2)}</pre><label className="check"><input type="checkbox" checked={approved} onChange={e=>setApproved(e.target.checked)}/> Approve this exact payload</label><p className={validateCloudAbstraction(payload).ok?'ok':'bad'}>{approved?'Approved; no cloud request is made in this deterministic core test.':'Cloud transmission blocked pending explicit approval.'}</p></section>
 <section><h2>3 · Differential verification</h2>{result?<><div className="grid">{[['A original/buggy',result.originalBuggy],['B synthetic/buggy',result.syntheticBuggy],['C synthetic/patched',result.syntheticPatched],['D original/patched',result.originalPatched]].map(([label,o])=><article key={label as string}><b>{label as string}</b><strong>{(o as typeof result.originalBuggy).passed?'PASS':'FAIL'}</strong><small>{(o as typeof result.originalBuggy).summary}</small></article>)}</div><p className={result.reproduced&&result.patchResolves?'ok':'bad'}>Fingerprint reproduced: {String(result.reproduced)} · patch resolves: {String(result.patchResolves)} · {result.elapsedMs} ms</p><p>Behavioral equivalence only; this does not prove an identical root cause.</p><button onClick={download}>Download reproduction capsule</button><details><summary>Synthetic fixture</summary><pre>{candidate}</pre></details></>:<p>Run verification to produce measured evidence.</p>}</section>
 <section><h2>4 · Benchmark</h2><button onClick={()=>setBench(runDeterministicBenchmark())}>Run 12 scenarios</button>{bench&&<><p className="ok">Measured deterministic success: {(bench.successRate*100).toFixed(0)}% · {bench.attempts} executions · {bench.elapsedMs} ms</p><table><thead><tr><th>ID</th><th>Class</th><th>Expected</th><th>Reproduced</th></tr></thead><tbody>{bench.results.map(r=><tr key={r.id}><td>{r.id}</td><td>{r.class}</td><td>{String(r.expectedFailure)}</td><td>{String(r.reproduced)}</td></tr>)}</tbody></table><p>Naive redaction, cloud-only and hybrid-AI baselines are not measured; no evidence is invented.</p></>}</section>
 <footer>No billing, deploy, raw-private cloud fallback, or repository publication is performed.</footer></main>}
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>);
