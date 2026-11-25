import PapaBuggy from 'papaparse-541';
import PapaPatched from 'papaparse-553';
import { fingerprint } from '../fingerprint';
import type { BugAdapter, ExecutionObservation } from '../types';

function execute(Papa: typeof PapaBuggy, input: string): ExecutionObservation {
  const output = Papa.unparse([['id', input]], { header: false, escapeFormulae: false });
  const unexpectedlyEscaped = output.includes(`"'${input}"`);
  return unexpectedlyEscaped ? { passed: false, fingerprint: fingerprint('papaparse-escape-formulae-false', 'false-must-disable-formula-escaping', 'serialization-invariant', { unexpectedlyEscaped }), summary: 'escapeFormulae:false still escaped the value.', output }
    : { passed: true, fingerprint: null, summary: 'escapeFormulae:false leaves the value unchanged.', output };
}

export const papaparseFormulaAdapter: BugAdapter = {
  id: 'papaparse-escape-formulae-false', name: 'PapaParse escapeFormulae false regression', library: 'papaparse', buggyVersion: '5.4.1', patchedVersion: '5.5.0',
  sourceUrl: 'https://github.com/mholt/PapaParse/issues/1025', license: 'MIT', limits: { maxInputBytes: 16_000, timeoutMs: 1_000, maxAttempts: 100 },
  validate(input) { return /^[=+\-@\t\r]/.test(input) ? [] : ['Input must begin with a formula-like prefix.']; },
  executeBuggy: input => execute(PapaBuggy, input), executePatched: input => execute(PapaPatched, input),
  synthesize(input) { return `${input[0]}SYNTHETIC_VALUE`; },
  instructions() { return "Run Papa.unparse([['id', value]], {header:false, escapeFormulae:false}); assert the value is not prefixed with an apostrophe."; }
};
