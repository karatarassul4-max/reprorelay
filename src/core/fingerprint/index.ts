import type { FailureFingerprint } from '../types';

export function fingerprint(adapterId: string, assertionId: string, category: FailureFingerprint['category'], facts: Record<string, unknown>): FailureFingerprint {
  const signature = Object.keys(facts).sort().map(key => `${key}=${JSON.stringify(facts[key])}`).join('|');
  return { adapterId, assertionId, category, signature };
}

export function sameFingerprint(a: FailureFingerprint | null, b: FailureFingerprint | null): boolean {
  return Boolean(a && b && a.adapterId === b.adapterId && a.assertionId === b.assertionId && a.category === b.category && a.signature === b.signature);
}
