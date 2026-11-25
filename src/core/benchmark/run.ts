import { adapterById } from '../adapters';
import { synthesize } from '../synthesis';
import { verifyDifferential } from '../verification';
import { benchmarkDataset } from './dataset';
export function runDeterministicBenchmark() {
  const started = performance.now(); let attempts = 0;
  const results = benchmarkDataset.map(scenario => {
    const adapter = adapterById(scenario.adapterId); if (!adapter) throw new Error(`Unknown adapter ${scenario.adapterId}`);
    const originalFails = !adapter.executeBuggy(scenario.input).passed;
    if (!scenario.expectedFailure || adapter.validate(scenario.input).length) return { ...scenario, originalFails, reproduced: false, inconclusive: !scenario.expectedFailure };
    const candidate = synthesize(adapter, scenario.input).value; const verification = verifyDifferential(adapter, scenario.input, candidate); attempts += verification.attempts;
    return { ...scenario, originalFails, reproduced: verification.reproduced && verification.patchResolves, inconclusive: false };
  });
  return { results, attempts, elapsedMs: Math.round(performance.now() - started), successRate: results.filter(r=>r.expectedFailure).filter(r=>r.reproduced).length / results.filter(r=>r.expectedFailure).length };
}
