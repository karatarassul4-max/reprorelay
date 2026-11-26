import {adapterById} from '../core/adapters';
import {heldOutDataset,type HeldOutScenario} from '../core/evaluation/heldout';
import {buildCloudAbstraction,type CloudAbstraction} from '../core/privacy';
import {genericSearch} from '../core/search';
import {planInCloud} from './cloudPlanner';
import {analyzePrivateOnDevice} from './localAnalyzer';
import type {InferenceProvenance} from './provenance';
import type {ApprovedCloudRequest,LocalAnalysis} from './schemas';

export type PreparedAiScenario={scenario:HeldOutScenario;cloudPayload:CloudAbstraction;hybridPayload?:CloudAbstraction;localAnalysis?:LocalAnalysis;localProvenance:InferenceProvenance[];localAttempts:number;localElapsedMs:number;invalidLocalResponses:number;lastLocalError?:string;localStatus:'accepted'|'corrected-by-retry'|'unavailable'|'not-required'};
export type AiEvaluationRow={scenarioId:string;approach:'cloud-only'|'full-hybrid';status:'verified'|'rejected'|'inconclusive'|'invalid-model-output';candidateAttempts:number;verificationExecutions:number;timeToVerifiedMs:number|null;fixtureBytes:number;localLatencyMs:number;cloudLatencyMs:number;totalWorkflowLatencyMs:number;localRequests:number;cloudRequests:number;cloudPayloadBytes:number;invalidModelResponses:number;inferenceSources:string[];reason:string};

const category=(id:string)=>id==='papaparse-delimiter-consistency'?'unexpected-output' as const:'serialization-invariant' as const;
const bytes=(value:string)=>new TextEncoder().encode(value).length;

export async function prepareAiEvaluation(signal:AbortSignal,onProgress:(message:string)=>void):Promise<PreparedAiScenario[]>{
  const prepared:PreparedAiScenario[]=[];
  for(const scenario of heldOutDataset){
    if(signal.aborted)throw new DOMException('Evaluation cancelled.','AbortError');
    const cloudPayload=buildCloudAbstraction(scenario.adapterId as CloudAbstraction['adapterId'],scenario.input,category(scenario.adapterId));
    if(!scenario.expectedFailure){prepared.push({scenario,cloudPayload,localProvenance:[],localAttempts:0,localElapsedMs:0,invalidLocalResponses:0,localStatus:'not-required'});continue}
    let analysis:LocalAnalysis|undefined,invalid=0,localElapsedMs=0,lastLocalError:string|undefined;
    const provenance:InferenceProvenance[]=[];
    for(let attempt=1;attempt<=2&&!analysis;attempt++){
      onProgress(`${scenario.id}: local analysis ${attempt}/2`);
      const started=performance.now();
      try{const result=await analyzePrivateOnDevice(scenario.input);analysis=result.analysis;provenance.push(result.provenance)}
      catch(error){invalid++;lastLocalError=error instanceof Error?error.message:String(error)}
      finally{localElapsedMs+=Math.round(performance.now()-started)}
    }
    prepared.push({scenario,cloudPayload,hybridPayload:analysis?{...cloudPayload,semanticFeatures:analysis.features.map(x=>x.id)}:undefined,localAnalysis:analysis,localProvenance:provenance,localAttempts:invalid+(analysis?1:0),localElapsedMs,invalidLocalResponses:invalid,lastLocalError,localStatus:analysis?(invalid?'corrected-by-retry':'accepted'):'unavailable'});
  }
  return prepared;
}

export async function runApprovedAiEvaluation(prepared:PreparedAiScenario[],approvals:Map<string,ApprovedCloudRequest>,signal:AbortSignal,onProgress:(message:string)=>void):Promise<AiEvaluationRow[]>{
  const rows:AiEvaluationRow[]=[];
  for(const item of prepared){
    if(signal.aborted)throw new DOMException('Evaluation cancelled.','AbortError');
    if(!item.scenario.expectedFailure){
      for(const approach of ['cloud-only','full-hybrid'] as const)rows.push({scenarioId:item.scenario.id,approach,status:'inconclusive',candidateAttempts:0,verificationExecutions:0,timeToVerifiedMs:null,fixtureBytes:0,localLatencyMs:0,cloudLatencyMs:0,totalWorkflowLatencyMs:0,localRequests:0,cloudRequests:0,cloudPayloadBytes:0,invalidModelResponses:0,inferenceSources:[],reason:'Negative control: original regression is not expected.'});
      continue;
    }
    for(const approach of ['cloud-only','full-hybrid'] as const){
      const payload=approach==='cloud-only'?item.cloudPayload:item.hybridPayload;
      if(!payload){rows.push({scenarioId:item.scenario.id,approach,status:'invalid-model-output',candidateAttempts:0,verificationExecutions:0,timeToVerifiedMs:null,fixtureBytes:0,localLatencyMs:item.localElapsedMs,cloudLatencyMs:0,totalWorkflowLatencyMs:item.localElapsedMs,localRequests:item.localAttempts,cloudRequests:0,cloudPayloadBytes:0,invalidModelResponses:item.invalidLocalResponses,inferenceSources:item.localProvenance.map(x=>x.source),reason:`No accepted local categorical analysis after two attempts.${item.lastLocalError?` Last error: ${item.lastLocalError}`:''}`});continue}
      const key=`${item.scenario.id}:${approach}`,approval=approvals.get(key);
      if(!approval)throw new Error(`Missing approval for ${key}.`);
      onProgress(`${item.scenario.id}: ${approach} cloud planning`);
      const started=performance.now();
      try{
        const cloud=await planInCloud(payload,approval),adapter=adapterById(item.scenario.adapterId)!,search=genericSearch(adapter,item.scenario.input,cloud.plan,4,signal),elapsed=Math.round(performance.now()-started),candidate=search.successful?.candidate??'',verified=Boolean(search.successful),localMs=approach==='full-hybrid'?item.localElapsedMs:0;
        rows.push({scenarioId:item.scenario.id,approach,status:verified?'verified':'rejected',candidateAttempts:search.attempts,verificationExecutions:search.attempts*2+2,timeToVerifiedMs:verified?elapsed:null,fixtureBytes:bytes(candidate),localLatencyMs:localMs,cloudLatencyMs:cloud.provenance.latencyMs,totalWorkflowLatencyMs:elapsed+localMs,localRequests:approach==='full-hybrid'?item.localAttempts:0,cloudRequests:1,cloudPayloadBytes:bytes(approval.canonicalPayload),invalidModelResponses:approach==='full-hybrid'?item.invalidLocalResponses:0,inferenceSources:[...(approach==='full-hybrid'?item.localProvenance.map(x=>x.source):[]),cloud.provenance.source],reason:verified?'Fingerprint matched and patched version resolved the failure.':'Search budget exhausted without a matching verified candidate.'});
      }catch(error){
        const localMs=approach==='full-hybrid'?item.localElapsedMs:0,cloudMs=Math.round(performance.now()-started);
        rows.push({scenarioId:item.scenario.id,approach,status:'invalid-model-output',candidateAttempts:0,verificationExecutions:0,timeToVerifiedMs:null,fixtureBytes:0,localLatencyMs:localMs,cloudLatencyMs:cloudMs,totalWorkflowLatencyMs:localMs+cloudMs,localRequests:approach==='full-hybrid'?item.localAttempts:0,cloudRequests:1,cloudPayloadBytes:bytes(approval.canonicalPayload),invalidModelResponses:1+(approach==='full-hybrid'?item.invalidLocalResponses:0),inferenceSources:approach==='full-hybrid'?item.localProvenance.map(x=>x.source):[],reason:error instanceof Error?error.message:'Unknown model error.'});
      }
      await new Promise(resolve=>setTimeout(resolve,500));
    }
  }
  return rows;
}
