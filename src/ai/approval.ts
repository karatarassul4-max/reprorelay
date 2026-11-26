import type {ApprovedCloudRequest} from './schemas';
import type {CloudAbstraction} from '../core/privacy';
import {validateCloudAbstraction} from '../core/privacy';
export function canonicalize(value:unknown):string{if(Array.isArray(value))return`[${value.map(canonicalize).join(',')}]`;if(value&&typeof value==='object')return`{${Object.keys(value).sort().map(k=>`${JSON.stringify(k)}:${canonicalize((value as Record<string,unknown>)[k])}`).join(',')}}`;return JSON.stringify(value)}
export function approvePayload(payload:CloudAbstraction):ApprovedCloudRequest{const validation=validateCloudAbstraction(payload);if(!validation.ok)throw new Error(validation.errors.join(' '));const canonicalPayload=canonicalize(payload);return{requestId:crypto.randomUUID(),canonicalPayload,payload:structuredClone(payload)}}
export function assertApprovalCurrent(approval:ApprovedCloudRequest|undefined,payload:CloudAbstraction){if(!approval||approval.canonicalPayload!==canonicalize(payload))throw new Error('Cloud approval is missing or stale.');const validation=validateCloudAbstraction(payload);if(!validation.ok)throw new Error(validation.errors.join(' '));return approval}
