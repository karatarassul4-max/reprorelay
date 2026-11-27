import {StrictMode,useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {getGenerativeModel,InferenceMode} from 'firebase/ai';
import {initializeFirebase} from './ai/firebase';
import {Badge,Card,Empty,Metric,PageHeader,Shell} from './ui';

const STORAGE_KEY='reprorelay.synthetic-diagnostics.v1';
const {ai,appCheck,configurationError}=initializeFirebase();
const config={inCloudParams:{model:'gemini-3.5-flash-lite'},onDeviceParams:{createOptions:{expectedInputs:[{type:'text' as const,languages:['en']}],expectedOutputs:[{type:'text' as const,languages:['en']}]}}};
function savedLogs(){try{const value=JSON.parse(localStorage.getItem(STORAGE_KEY)??'[]');return Array.isArray(value)?value.filter(x=>typeof x==='string').slice(-30):[]}catch{return[]}}
function Diagnostic(){
 const[log,setLog]=useState<string[]>(savedLogs),[busy,setBusy]=useState(false),[availability,setAvailability]=useState('unknown');const localRuns=useRef(log.filter(x=>x.includes('source=on_device')).length);
 useEffect(()=>localStorage.setItem(STORAGE_KEY,JSON.stringify(log.slice(-30))),[log]);
 async function checkAvailability(){try{const api=(window as unknown as{LanguageModel?:{availability:()=>Promise<string>}}).LanguageModel,value=api?await api.availability():'unavailable';setAvailability(value);setLog(x=>[...x,`LanguageModel.availability: ${value}`])}catch(e){setAvailability('unknown');setLog(x=>[...x,`Availability error: ${e instanceof Error?e.message:String(e)}`])}}
 async function run(mode:typeof InferenceMode[keyof typeof InferenceMode]){setBusy(true);const started=performance.now(),phase=mode===InferenceMode.ONLY_ON_DEVICE?(localRuns.current?'warm':'cold'):'network';try{const model=getGenerativeModel(ai,{mode,...config});if(mode===InferenceMode.ONLY_ON_DEVICE)await model.initializeDeviceModel(p=>setLog(x=>[...x,`download ${(p*100).toFixed(2)}%`]));const r=await model.generateContent('Reply with exactly: diagnostic ok');if(r.response.inferenceSource==='on_device')localRuns.current++;setLog(x=>[...x,`${new Date().toISOString()} · ${phase} · source=${r.response.inferenceSource??'not_returned'} · ${Math.round(performance.now()-started)} ms · ${r.response.text()}`])}catch(e){setLog(x=>[...x,`${new Date().toISOString()} · ${phase} · ERROR · ${e instanceof Error?e.message:String(e)}`])}finally{setBusy(false)}}
 const availabilityTone=availability==='available'?'good':availability==='downloading'||availability==='downloadable'?'warn':availability==='unavailable'?'bad':'neutral';
 return <Shell page="Diagnostics"><PageHeader eyebrow="Runtime diagnostics" title="Device, Firebase and inference health.">Live checks use only the synthetic prompt “diagnostic ok”. Historical evidence is separated from this session.</PageHeader>
  <div className="diagnostic-grid">
   <div className="diagnostic-tile"><span>Browser API</span><b>{typeof (window as unknown as{LanguageModel?:unknown}).LanguageModel==='undefined'?'Not exposed':'Detected'}</b><small>Presence alone is not Nano readiness.</small></div>
   <div className="diagnostic-tile"><span>Model availability</span><b><Badge tone={availabilityTone}>{availability}</Badge></b><small>available · downloading · downloadable · unavailable</small></div>
   <div className="diagnostic-tile"><span>Firebase SDK</span><b>13.4.0</b><small>Gemini Developer API backend</small></div>
   <div className="diagnostic-tile"><span>App Check</span><b>{appCheck?'Initialized':'Configuration error'}</b><small>{appCheck?'Enterprise provider active':configurationError}</small></div>
   <div className="diagnostic-tile"><span>Connectivity</span><b>{navigator.onLine?'Online':'Offline'}</b><small>Cloud operations require a connection.</small></div>
  </div>
  <div className="two-col" style={{marginTop:16}}><Card title="Live diagnostic controls" eyebrow="Current session" action={<Badge tone={busy?'warn':'neutral'}>{busy?'running':'idle'}</Badge>}><div className="actions"><button disabled={busy} onClick={checkAvailability}>Check model status</button><button className="secondary" disabled={busy} onClick={()=>run(InferenceMode.ONLY_ON_DEVICE)}>Run local diagnostic</button><button className="secondary" disabled={busy} onClick={()=>run(InferenceMode.ONLY_IN_CLOUD)}>Run cloud diagnostic</button><button className="ghost" disabled={busy||!log.length} onClick={()=>setLog([])}>Clear history</button></div><p className="helper">A local run may initialize or download the model after your click. No private fixture is used or stored.</p></Card>
  <Card title="Historical acceptance evidence" eyebrow="Manually observed · 2026-11-27" action={<Badge tone="warn">not live</Badge>}><div className="metric-grid"><Metric label="Nano" value="available" note="nano_v3_gpu_component"/><Metric label="Cold local" value="27,060 ms"/><Metric label="Warm local" value="552 ms"/><Metric label="Offline local" value="571 ms"/></div><p className="helper">Firebase SDK returned <code>on_device</code> locally. Previously verified cloud evidence returned <code>in_cloud</code> in 5,368 ms.</p></Card></div>
  <Card title="Diagnostic history" eyebrow="Synthetic-only local record" className="history" action={<Badge tone="cyan">{log.length} entries</Badge>}>{log.length?<pre className="code">{log.join('\n')}</pre>:<Empty title="No diagnostics in this session">Check availability or run a synthetic local/cloud diagnostic.</Empty>}</Card>
 </Shell>;
}
createRoot(document.getElementById('root')!).render(<StrictMode><Diagnostic/></StrictMode>);
