export type FailureFingerprint = {
  adapterId: string;
  assertionId: string;
  category: 'unexpected-output' | 'encoding-invariant' | 'serialization-invariant';
  signature: string;
};

export type ExecutionObservation = {
  passed: boolean;
  fingerprint: FailureFingerprint | null;
  summary: string;
  output: unknown;
};

export type ResourceLimits = { maxInputBytes: number; timeoutMs: number; maxAttempts: number };

export interface BugAdapter {
  id: string;
  name: string;
  library: string;
  buggyVersion: string;
  patchedVersion: string;
  sourceUrl: string;
  license: string;
  limits: ResourceLimits;
  validate(input: string): string[];
  executeBuggy(input: string): ExecutionObservation;
  executePatched(input: string): ExecutionObservation;
  synthesize(input: string): string;
  instructions(): string;
}

export type DifferentialResult = {
  adapterId: string;
  originalBuggy: ExecutionObservation;
  syntheticBuggy: ExecutionObservation;
  syntheticPatched: ExecutionObservation;
  originalPatched: ExecutionObservation;
  reproduced: boolean;
  patchResolves: boolean;
  behavioralOnly: true;
  attempts: number;
  elapsedMs: number;
};
