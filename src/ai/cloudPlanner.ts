import {getGenerativeModel,InferenceMode,Schema} from 'firebase/ai';
import type {CloudAbstraction} from '../core/privacy';
import {assertApprovalCurrent} from './approval';
import {initializeFirebase} from './firebase';
import type {InferenceProvenance} from './provenance';
import {OP_IDS,type ApprovedCloudRequest,type MutationOperation,type StrategyPlan} from './schemas';

const compactSchema=Schema.object({properties:{strategies:Schema.array({items:Schema.array({items:Schema.enumString({enum:[...OP_IDS]}),maxItems:4}),maxItems:4})}});
export type CloudAttempt={attempt:number;latencyMs:number;finishReason:string;promptTokens:number|null;outputTokens:number|null;outcome:'valid'|'invalid';error?:string};
export class CloudPlanningError extends Error{constructor(message:string,public readonly attempts:CloudAttempt[]){super(message);this.name='CloudPlanningError'}}

export function expandCompactPlan(value:unknown):StrategyPlan{
  if(!value||typeof value!=='object'||!Array.isArray((value as {strategies?:unknown}).strategies))throw new Error('Cloud response does not contain strategies.');
  const compact=(value as {strategies:unknown[]}).strategies;
  if(!compact.length||compact.length>4)throw new Error('Cloud response strategy count is outside 1..4.');
  const strategies=compact.map((ops,index)=>{
    if(!Array.isArray(ops)||!ops.length||ops.length>4)throw new Error('Cloud response operation count is outside 1..4.');
    const operations=ops.map(op=>{
      if(typeof op!=='string'||!OP_IDS.includes(op as MutationOperation['op']))throw new Error('Cloud response contains an unsupported operation.');
      return{op:op as MutationOperation['op'],target:op==='remove-row'?'rows':op==='remove-field'?'fields':'all-values'} as MutationOperation;
    });
    return{id:`cloud-${index+1}`,operations};
  });
  return{schemaVersion:1,strategies};
}

export async function planInCloud(payload:CloudAbstraction,approval:ApprovedCloudRequest):Promise<{plan:StrategyPlan;provenance:InferenceProvenance;attempts:CloudAttempt[];invalidResponseCount:number}>{
  assertApprovalCurrent(approval,payload);
  if(typeof navigator!=='undefined'&&navigator.onLine===false)throw new Error('Cloud planning requires an internet connection. Local and deterministic verification remain available offline.');
  const{ai,configurationError}=initializeFirebase();
  if(configurationError)throw new Error(configurationError);
  const model=getGenerativeModel(ai,{mode:InferenceMode.ONLY_IN_CLOUD,inCloudParams:{model:'gemini-3.5-flash-lite',generationConfig:{responseMimeType:'application/json',responseSchema:compactSchema,maxOutputTokens:768}}}),attempts:CloudAttempt[]=[],totalStarted=performance.now();
  for(let attempt=1;attempt<=2;attempt++){
    const started=performance.now();
    const result=await model.generateContent(`Return 1 to 4 compact mutation strategies. Each strategy is only an array of allowed operation IDs; no IDs, targets, explanations, prose, or fixture text. Prefer the shortest strategy likely to reproduce the categorical failure. Public-safe metadata: ${approval.canonicalPayload}`),candidate=result.response.candidates?.[0],finishReason=String(candidate?.finishReason??'NOT_REPORTED'),usage=result.response.usageMetadata,source=result.response.inferenceSource??'not_returned';
    if(source!=='in_cloud')throw new Error(`Cloud planner returned unexpected source: ${source}`);
    try{
      if(candidate?.finishReason&&candidate.finishReason!=='STOP')throw new Error(`Generation finished with ${candidate.finishReason}${candidate.finishMessage?`: ${candidate.finishMessage}`:''}.`);
      const plan=expandCompactPlan(JSON.parse(result.response.text())),latencyMs=Math.round(performance.now()-started);
      attempts.push({attempt,latencyMs,finishReason,promptTokens:usage?.promptTokenCount??null,outputTokens:usage?.candidatesTokenCount??null,outcome:'valid'});
      return{plan,attempts,invalidResponseCount:attempts.filter(x=>x.outcome==='invalid').length,provenance:{kind:'cloud',mode:'ONLY_IN_CLOUD',source:'in_cloud',latencyMs:Math.round(performance.now()-totalStarted),model:'gemini-3.5-flash-lite',sdkVersion:'13.4.0',timestamp:new Date().toISOString(),real:true}};
    }catch(error){
      const message=error instanceof Error?error.message:String(error),latencyMs=Math.round(performance.now()-started);
      attempts.push({attempt,latencyMs,finishReason,promptTokens:usage?.promptTokenCount??null,outputTokens:usage?.candidatesTokenCount??null,outcome:'invalid',error:message});
      if(attempt===2)throw new CloudPlanningError(`Cloud structured output remained invalid after one retry: ${message}`,attempts);
    }
  }
  throw new CloudPlanningError('Cloud planning failed.',attempts);
}
