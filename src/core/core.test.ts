import { describe, expect, it } from 'vitest';
import { adapters } from './adapters';
import { benchmarkDataset } from './benchmark/dataset';
import { runDeterministicBenchmark } from './benchmark/run';
import { buildCloudAbstraction, validateCloudAbstraction } from './privacy';
import { synthesize } from './synthesis';
import { verifyDifferential } from './verification';
import { minimizeByLines } from './minimization';
import { createCapsule } from './export';
import JSZip from 'jszip';

describe('real PapaParse regressions', () => {
  const originals: Record<string,string> = {
    'papaparse-escape-formulae-false':'=PRIVATE_VALUE',
    'papaparse-custom-quote':'private+tenant',
    'papaparse-delimiter-consistency':'id;title;data\r\n1;private;"{\n  ""a"": 1,\n  ""b"": 2,\n  ""c"": 3,\n  ""d"": 4\n}"\r\n2;secret;"{\n  ""a"": 1,\n  ""b"": 2,\n  ""c"": 3,\n  ""d"": 4\n}"'
  };
  for (const adapter of adapters) it(`${adapter.id}: buggy fails, synthetic reproduces, patch resolves`, () => {
    const original = originals[adapter.id]; const synthetic = synthesize(adapter, original).value; const result = verifyDifferential(adapter, original, synthetic);
    expect(result.originalBuggy.passed).toBe(false); expect(result.reproduced).toBe(true); expect(result.patchResolves).toBe(true);
    expect(synthetic).not.toContain('Alice'); expect(synthetic).not.toContain('private'); expect(synthetic).not.toContain('secret');
  });
});

describe('privacy boundary', () => {
  it('accepts the fixed bounded abstraction', () => expect(validateCloudAbstraction(buildCloudAbstraction('papaparse-escape-formulae-false','=X','serialization-invariant')).ok).toBe(true));
  it('rejects canaries and extra raw fields', () => expect(validateCloudAbstraction({ ...buildCloudAbstraction('papaparse-escape-formulae-false','=X','serialization-invariant'), raw:'CANARY_PRIVATE_123' }).ok).toBe(false));
  it('rejects direct identifiers', () => expect(validateCloudAbstraction({ ...buildCloudAbstraction('papaparse-escape-formulae-false','=X','serialization-invariant'), constraints:['alice@example.test'] }).ok).toBe(false));
});

it('contains twelve non-cherry-picked scenarios and reports measured baseline', () => { expect(benchmarkDataset).toHaveLength(12); const report=runDeterministicBenchmark(); expect(report.results).toHaveLength(12); expect(report.attempts).toBe(36); expect(report.successRate).toBe(1); });
it('delta debugging removes irrelevant lines and rechecks candidates',()=>{const result=minimizeByLines('noise\nTRIGGER\nmore\n',v=>v.includes('TRIGGER'));expect(result.value).toBe('TRIGGER\n');expect(result.attempts).toBeGreaterThan(0)});
it('exports exact buggy and patched dependencies',async()=>{const adapter=adapters[0],fixture=synthesize(adapter,'=PRIVATE').value,result=verifyDifferential(adapter,'=PRIVATE',fixture),blob=await createCapsule(adapter,fixture,result);const zip=await JSZip.loadAsync(await blob.arrayBuffer());expect(Object.keys(zip.files)).toEqual(expect.arrayContaining(['fixture.csv','verification.json','README.md','package.json','reproduce.mjs']));const pkg=JSON.parse(await zip.file('package.json')!.async('text'));expect(pkg.dependencies.buggy).toContain(adapter.buggyVersion);expect(pkg.dependencies.patched).toContain(adapter.patchedVersion)});
