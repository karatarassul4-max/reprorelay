export const PUBLIC_LIBRARY_IDS = ['papaparse-escape-formulae-false', 'papaparse-custom-quote', 'papaparse-delimiter-consistency'] as const;
export type SemanticFeature='formula-prefix'|'embedded-plus'|'semicolon'|'quoted-field'|'multiline'|'escaped-quote'|'nested-json'|'empty-field'|'unicode'|'tab'|'carriage-return';
export type CloudAbstraction = { schemaVersion: 1; adapterId: typeof PUBLIC_LIBRARY_IDS[number]; format: 'csv'; encoding: 'utf8' | 'utf8-bom'; rowCountBucket: '1-3' | '4-20' | '20+'; hasQuotedFields: boolean; hasMultilineFields: boolean; normalizedFailure: 'encoding-invariant' | 'serialization-invariant' | 'unexpected-output'; constraints: Array<'preserve-formula-prefix' | 'preserve-custom-quote' | 'preserve-delimiter-consistency'>; semanticFeatures?:SemanticFeature[] };
const forbidden = [/[^\s@]+@[^\s@]+/, /\b\d{3}-\d{2}-\d{4}\b/, /CANARY_[A-Z0-9_]+/, /[A-Z]:\\Users\\/i];
export function validateCloudAbstraction(value: unknown): { ok: boolean; errors: string[]; payload?: CloudAbstraction } {
  const errors: string[] = []; const text = JSON.stringify(value); if (text.length > 2048) errors.push('Payload exceeds 2 KiB.');
  if (forbidden.some(pattern => pattern.test(text))) errors.push('Potential private value or canary detected.');
  if (!value || typeof value !== 'object') errors.push('Payload must be an object.');
  const v = value as Partial<CloudAbstraction>;
  if (!PUBLIC_LIBRARY_IDS.includes(v.adapterId as never)) errors.push('Unapproved adapter identifier.');
  if (v.schemaVersion !== 1 || v.format !== 'csv') errors.push('Invalid fixed schema fields.');
  const allowed = ['schemaVersion','adapterId','format','encoding','rowCountBucket','hasQuotedFields','hasMultilineFields','normalizedFailure','constraints','semanticFeatures'];
  if (value && typeof value === 'object' && Object.keys(value).some(key => !allowed.includes(key))) errors.push('Unexpected property.');
  const featureIds=['formula-prefix','embedded-plus','semicolon','quoted-field','multiline','escaped-quote','nested-json','empty-field','unicode','tab','carriage-return'];if(v.semanticFeatures&&(!Array.isArray(v.semanticFeatures)||v.semanticFeatures.length>11||v.semanticFeatures.some(x=>!featureIds.includes(x))))errors.push('Invalid semantic feature list.');
  return errors.length ? { ok: false, errors } : { ok: true, errors, payload: v as CloudAbstraction };
}
export function buildCloudAbstraction(adapterId: CloudAbstraction['adapterId'], input: string, normalizedFailure: CloudAbstraction['normalizedFailure']): CloudAbstraction {
  const rows = input.split(/\r?\n/).length; return { schemaVersion: 1, adapterId, format: 'csv', encoding: input.startsWith('\ufeff') ? 'utf8-bom' : 'utf8', rowCountBucket: rows <= 3 ? '1-3' : rows <= 20 ? '4-20' : '20+', hasQuotedFields: /"/.test(input), hasMultilineFields: /"[^"\r\n]*\n/.test(input), normalizedFailure, constraints: [adapterId === 'papaparse-escape-formulae-false' ? 'preserve-formula-prefix' : adapterId === 'papaparse-custom-quote' ? 'preserve-custom-quote' : 'preserve-delimiter-consistency'] };
}
