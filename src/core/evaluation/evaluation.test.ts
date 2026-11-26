import{expect,it}from'vitest';import{heldOutDataset}from'./heldout';import{runPilotEvaluation}from'./run';
it('keeps twelve held-out scenarios separate from development fixtures',()=>{expect(heldOutDataset).toHaveLength(12);expect(new Set(heldOutDataset.map(x=>x.id)).size).toBe(12)});
it('runs three measured baselines and leaves AI results unclaimed',()=>{const report=runPilotEvaluation();expect(report.outcomes).toHaveLength(36);expect(report.summaries).toHaveLength(3);expect(report.aiApproaches.cloudOnly.status).toBe('not-run');expect(report.aiApproaches.fullHybrid.status).toBe('not-run')});
