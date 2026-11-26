import {getGenerativeModel,InferenceMode,Schema} from 'firebase/ai';
import {initializeFirebase} from './firebase';
import {assertApprovalCurrent} from './approval';
import {OP_IDS,parseStrategyPlan,type ApprovedCloudRequest,type StrategyPlan} from './schemas';
import type {CloudAbstraction} from '../core/privacy';
import type {InferenceProvenance} from './provenance';

const operationSchema=Schema.object({properties:{op:Schema.enumString({enum:[...OP_IDS]}),target:Schema.enumString({enum:['all-values','rows','fields']}),parameter:Schema.enumString({enum:['synthetic','same-length','first','last']})},optionalProperties:['parameter']});
const strategySchema=Schema.object({properties:{id:Schema.string({}),operations:Schema.array({items:operationSchema})}});
const responseSchema=Schema.object({properties:{schemaVersion:Schema.integer({}),strategies:Schema.array({items:strategySchema})}});

export async function planInCloud(payload:CloudAbstraction,approval:ApprovedCloudRequest):Promise<{plan:StrategyPlan;provenance:InferenceProvenance}>{
  assertApprovalCurrent(approval,payload);
  if(typeof navigator!=='undefined'&&navigator.onLine===false)throw new Error('Cloud planning requires an internet connection. Local and deterministic verification remain available offline.');
  const{ai,configurationError}=initializeFirebase();
  if(configurationError)throw new Error(configurationError);
  const started=performance.now(),model=getGenerativeModel(ai,{mode:InferenceMode.ONLY_IN_CLOUD,inCloudParams:{model:'gemini-3.5-flash-lite',generationConfig:{responseMimeType:'application/json',responseSchema,maxOutputTokens:500}}});
  const result=await model.generateContent(`Propose at most 6 bounded mutation strategies using only the allowed DSL. This payload contains categorical public-safe metadata, not raw data: ${approval.canonicalPayload}`),source=result.response.inferenceSource??'not_returned';
  if(source!=='in_cloud')throw new Error(`Cloud planner returned unexpected source: ${source}`);
  return{plan:parseStrategyPlan(JSON.parse(result.response.text())),provenance:{kind:'cloud',mode:'ONLY_IN_CLOUD',source:'in_cloud',latencyMs:Math.round(performance.now()-started),model:'gemini-3.5-flash-lite',sdkVersion:'13.4.0',timestamp:new Date().toISOString(),real:true}};
}
