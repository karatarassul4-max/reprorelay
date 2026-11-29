export type ExecutionPath='none'|'hybrid-verified'|'deterministic-verified'|'deterministic-fallback-verified'|'inconclusive'|'failed'|'cancelled';

export function executionLabel(path:ExecutionPath):string{
 return path==='hybrid-verified'?'HYBRID-VERIFIED':path==='deterministic-verified'?'DETERMINISTIC-VERIFIED':path==='deterministic-fallback-verified'?'DETERMINISTIC-FALLBACK-VERIFIED':path==='inconclusive'?'Inconclusive':path==='cancelled'?'Cancelled':path==='failed'?'Failed':'';
}

export function canExportCurrent(path:ExecutionPath,reproduced:boolean,patchResolves:boolean):boolean{
 return reproduced&&patchResolves&&['hybrid-verified','deterministic-verified','deterministic-fallback-verified'].includes(path);
}
