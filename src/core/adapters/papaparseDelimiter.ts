import PapaBuggy from 'papaparse-554';
import PapaPatched from 'papaparse-555';
import { fingerprint } from '../fingerprint';
import type { BugAdapter, ExecutionObservation } from '../types';

function execute(Papa: typeof PapaBuggy, input: string): ExecutionObservation {
  const result = Papa.parse<string[]>(input);
  const failed = result.meta.delimiter !== ';' || result.data.length !== 3 || result.data.some(row => row.length !== 3);
  return failed ? { passed: false, fingerprint: fingerprint('papaparse-delimiter-consistency', 'stable-semicolon-shape', 'unexpected-output', { delimiter: result.meta.delimiter, rows: result.data.length, widths: result.data.map(row => row.length) }), summary: 'Auto-detection selected an inconsistent delimiter.', output: { delimiter: result.meta.delimiter, rows: result.data.length } }
    : { passed: true, fingerprint: null, summary: 'Semicolon delimiter and 3x3 shape preserved.', output: { delimiter: result.meta.delimiter, rows: result.data.length } };
}

const synthetic = 'id;title;data\r\n1;synthetic one;"{\n  ""a"": 1,\n  ""b"": 2,\n  ""c"": 3,\n  ""d"": 4\n}"\r\n2;synthetic two;"{\n  ""a"": 1,\n  ""b"": 2,\n  ""c"": 3,\n  ""d"": 4\n}"';

export const papaparseDelimiterAdapter: BugAdapter = {
  id: 'papaparse-delimiter-consistency', name: 'PapaParse delimiter consistency regression', library: 'papaparse', buggyVersion: '5.5.4', patchedVersion: '5.5.5',
  sourceUrl: 'https://github.com/mholt/PapaParse/issues/1077', license: 'MIT', limits: { maxInputBytes: 128_000, timeoutMs: 1_000, maxAttempts: 100 },
  validate(input) { return [input.includes(';') ? '' : 'Input must contain semicolons.', input.includes('""') ? '' : 'Input must contain escaped quotes in a quoted multiline field.'].filter(Boolean); },
  executeBuggy: input => execute(PapaBuggy, input), executePatched: input => execute(PapaPatched, input), synthesize() { return synthetic; },
  instructions() { return "Run Papa.parse(fixture) without an explicit delimiter; assert meta.delimiter === ';', three rows, and three columns per row."; }
};
