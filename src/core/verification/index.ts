import { sameFingerprint } from '../fingerprint';
import type { BugAdapter, DifferentialResult } from '../types';

export function verifyDifferential(adapter: BugAdapter, original: string, synthetic: string): DifferentialResult {
  const started = performance.now();
  if (new TextEncoder().encode(original).length > adapter.limits.maxInputBytes) throw new Error('Input exceeds adapter resource limit.');
  const validation = adapter.validate(original); if (validation.length) throw new Error(validation.join(' '));
  const originalBuggy = adapter.executeBuggy(original);
  const syntheticBuggy = adapter.executeBuggy(synthetic);
  const syntheticPatched = adapter.executePatched(synthetic);
  const originalPatched = adapter.executePatched(original);
  return { adapterId: adapter.id, originalBuggy, syntheticBuggy, syntheticPatched, originalPatched,
    reproduced: sameFingerprint(originalBuggy.fingerprint, syntheticBuggy.fingerprint),
    patchResolves: !syntheticPatched.fingerprint && !originalPatched.fingerprint,
    behavioralOnly: true, attempts: 4, elapsedMs: Math.round(performance.now() - started) };
}
