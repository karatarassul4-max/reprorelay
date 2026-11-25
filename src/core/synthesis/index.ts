import type { BugAdapter } from '../types';
export type SynthesisMetrics = { originalBytes: number; syntheticBytes: number; transformations: number };
export function synthesize(adapter: BugAdapter, input: string): { value: string; metrics: SynthesisMetrics } {
  const value = adapter.synthesize(input);
  return { value, metrics: { originalBytes: new TextEncoder().encode(input).length, syntheticBytes: new TextEncoder().encode(value).length, transformations: value === input ? 0 : 1 } };
}
