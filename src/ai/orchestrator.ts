import {genericSearch} from '../core/search';
import {defaultGenericPlan} from '../core/search/mutations';
import type {BugAdapter} from '../core/types';
import type {CloudAbstraction} from '../core/privacy';
import {planInCloud} from './cloudPlanner';
import type {ApprovedCloudRequest} from './schemas';

export type PipelineState='idle'|'waiting-for-cloud-approval'|'cloud-planning'|'candidate-search'|'deterministic-fallback'|'verified'|'fallback-verified'|'inconclusive'|'failed'|'cancelled';
export async function runApprovedHybrid(args:{adapter:BugAdapter;privateInput:string;payload:CloudAbstraction;approval:ApprovedCloudRequest;signal:AbortSignal;allowDeterministicFallback?:boolean;onState:(s:PipelineState)=>void}){
  args.onState('cloud-planning');
  try{
    const cloud=await planInCloud(args.payload,args.approval);
    if(args.signal.aborted){args.onState('cancelled');return null}
    args.onState('candidate-search');
    const search=genericSearch(args.adapter,args.privateInput,cloud.plan,12,args.signal);
    args.onState(search.successful?'verified':args.signal.aborted?'cancelled':'inconclusive');
    return{...search,provenance:[cloud.provenance],executionPath:search.successful?'hybrid-verified' as const:'inconclusive' as const,cloudAttempts:cloud.attempts};
  }catch(error){
    if(args.signal.aborted){args.onState('cancelled');return null}
    if(!args.allowDeterministicFallback){args.onState('failed');throw error}
    args.onState('deterministic-fallback');
    const search=genericSearch(args.adapter,args.privateInput,defaultGenericPlan(),12,args.signal);
    args.onState(search.successful?'fallback-verified':'failed');
    return{...search,provenance:[],executionPath:search.successful?'deterministic-fallback-verified' as const:'failed' as const,cloudAttempts:[],fallbackReason:error instanceof Error?error.message:String(error)};
  }
}
