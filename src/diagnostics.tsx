import {StrictMode,useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {getGenerativeModel,InferenceMode} from 'firebase/ai';
import {initializeFirebase} from './ai/firebase';
import './style.css';

const STORAGE_KEY='reprorelay.synthetic-diagnostics.v1';
const {ai,appCheck,configurationError}=initializeFirebase();
const config={inCloudParams:{model:'gemini-3.5-flash-lite'},onDeviceParams:{createOptions:{expectedInputs:[{type:'text' as const,languages:['en']}],expectedOutputs:[{type:'text' as const,languages:['en']}]}}};
function savedLogs(){try{const value=JSON.parse(localStorage.getItem(STORAGE_KEY)??'[]');return Array.isArray(value)?value.filter(x=>typeof x==='string').slice(-30):[]}catch{return[]}}
function Diagnostic(){
 const[log,setLog]=useState<string[]>(savedLogs),[busy,setBusy]=useState(false);const localRuns=useRef(log.filter(x=>x.includes('source=on_device')).length);
 useEffect(()=>localStorage.setItem(STORAGE_KEY,JSON.stringify(log.slice(-30))),[log]);
 async function availability(){const api=(window as unknown as{LanguageModel?:{availability:()=>Promise<string>}}).LanguageModel,value=api?await api.availability():'API unavailable';setLog(x=>[...x,`LanguageModel.availability: ${value}`])}
 async function run(mode:typeof InferenceMode[keyof typeof InferenceMode]){setBusy(true);const started=performance.now(),phase=mode===InferenceMode.ONLY_ON_DEVICE?(localRuns.current?'warm':'cold'):'network';try{const model=getGenerativeModel(ai,{mode,...config});if(mode===InferenceMode.ONLY_ON_DEVICE)await model.initializeDeviceModel(p=>setLog(x=>[...x,`download ${(p*100).toFixed(2)}%`]));const r=await model.generateContent('Reply with exactly: diagnostic ok');if(r.response.inferenceSource==='on_device')localRuns.current++;setLog(x=>[...x,`${new Date().toISOString()} · ${phase} · ${mode}: source=${r.response.inferenceSource??'not_returned'} · ${Math.round(performance.now()-started)} ms · ${r.response.text()}`])}catch(e){setLog(x=>[...x,`${new Date().toISOString()} · ${phase} · ${mode}: ERROR · ${e instanceof Error?e.message:String(e)}`])}finally{setBusy(false)}}
 return <main><header><p className="eyebrow">FIREBASE AI LOGIC · STABLE PAGE</p><h1>Diagnostics</h1><p>App Check: {appCheck?'initialized':configurationError} · SDK 13.4.0 · synthetic prompt only</p></header><section><button disabled={busy} onClick={availability}>Check availability</button> <button disabled={busy} onClick={()=>run(InferenceMode.ONLY_ON_DEVICE)}>Initialize + ONLY_ON_DEVICE</button> <button disabled={busy} onClick={()=>run(InferenceMode.ONLY_IN_CLOUD)}>ONLY_IN_CLOUD</button> <button disabled={busy} onClick={()=>run(InferenceMode.PREFER_ON_DEVICE)}>PREFER_ON_DEVICE</button> <button disabled={busy||!log.length} onClick={()=>setLog([])}>Clear synthetic log</button><p>Cold/warm labels are session-relative. Only synthetic diagnostics are persisted locally; private inputs are never stored.</p><pre>{log.join('\n')||'No run in this page session.'}</pre></section></main>}
createRoot(document.getElementById('root')!).render(<StrictMode><Diagnostic/></StrictMode>);
