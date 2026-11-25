import PapaBuggy from 'papaparse-553';
import PapaPatched from 'papaparse-554';
import { fingerprint } from '../fingerprint';
import type { BugAdapter, ExecutionObservation } from '../types';

function execute(Papa: typeof PapaBuggy, input: string): ExecutionObservation {
  const output = Papa.unparse([['id', input]], { header: false, quoteChar: '+' });
  const expected = `id,+${input.replaceAll('+', '++')}+`;
  const failed = output !== expected;
  return failed ? { passed: false, fingerprint: fingerprint('papaparse-custom-quote', 'embedded-custom-quote-roundtrip', 'serialization-invariant', { quoted: output.startsWith('id,+'), escaped: output.includes('++') }), summary: 'Custom quote character was not quoted and escaped.', output }
    : { passed: true, fingerprint: null, summary: 'Custom quote character round-trips.', output };
}

export const papaparseQuoteAdapter: BugAdapter = {
  id: 'papaparse-custom-quote', name: 'PapaParse custom quote escaping', library: 'papaparse', buggyVersion: '5.5.3', patchedVersion: '5.5.4',
  sourceUrl: 'https://github.com/mholt/PapaParse/issues/1068', license: 'MIT', limits: { maxInputBytes: 16_000, timeoutMs: 1_000, maxAttempts: 100 },
  validate(input) { return input.includes('+') ? [] : ['Input must contain the configured custom quote character (+).']; },
  executeBuggy: input => execute(PapaBuggy, input), executePatched: input => execute(PapaPatched, input),
  synthesize(input) { const count = Math.max(1, [...input].filter(c => c === '+').length); return `synthetic${'+'.repeat(count)}value`; },
  instructions() { return "Run Papa.unparse([['id', value]], {header:false, quoteChar:'+'}); assert embedded '+' is doubled and the field is enclosed in '+'."; }
};
