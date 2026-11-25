import JSZip from 'jszip';
import type { BugAdapter, DifferentialResult } from '../types';
export async function createCapsule(adapter: BugAdapter, fixture: string, result: DifferentialResult): Promise<Blob> {
  const zip = new JSZip();
  zip.file('fixture.csv', fixture);
  zip.file('verification.json', JSON.stringify(result, null, 2));
  zip.file('README.md', `# ReproRelay reproduction capsule\n\nLibrary: ${adapter.library}\nBuggy: ${adapter.buggyVersion}\nPatched: ${adapter.patchedVersion}\n\n${adapter.instructions()}\n\nThis proves behavioral reproduction, not identical root cause.\n`);
  zip.file('package.json', JSON.stringify({ private: true, type: 'module', scripts: { test: 'node reproduce.mjs' }, dependencies: { buggy: `npm:papaparse@${adapter.buggyVersion}`, patched: `npm:papaparse@${adapter.patchedVersion}` } }, null, 2));
  const bodies: Record<string, string> = {
    'papaparse-escape-formulae-false': `const run=p=>p.unparse([[fixture]],{escapeFormulae:false});\nassert.notEqual(run(buggy),run(patched));\nassert.equal(run(patched),fixture);`,
    'papaparse-custom-quote': `const run=p=>p.unparse([['a',fixture]],{quoteChar:'+'});\nassert.notEqual(run(buggy),run(patched));\nassert.ok(run(patched).includes('+x++y+'));`,
    'papaparse-delimiter-consistency': `const run=p=>p.parse(fixture).data;\nassert.notDeepEqual(run(buggy),run(patched));\nassert.equal(run(patched).length,3);`
  };
  zip.file('reproduce.mjs', `import fs from 'node:fs';\nimport assert from 'node:assert/strict';\nimport buggy from 'buggy';\nimport patched from 'patched';\nconst fixture=fs.readFileSync('fixture.csv','utf8');\n${bodies[adapter.id]}\nconsole.log('Behavior reproduced and resolved by patched version.');\n`);
  return zip.generateAsync({ type: 'blob' });
}
