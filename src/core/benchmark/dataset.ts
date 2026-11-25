export type BenchmarkScenario = { id: string; adapterId: string; input: string; expectedFailure: boolean; class: 'normal' | 'trigger' | 'synthetic-private' | 'redaction-destroys' | 'negative' };
const delimiter = 'id;title;data\r\n1;private customer;"{\n  ""a"": 1,\n  ""b"": 2,\n  ""c"": 3,\n  ""d"": 4\n}"\r\n2;other customer;"{\n  ""a"": 1,\n  ""b"": 2,\n  ""c"": 3,\n  ""d"": 4\n}"';
export const benchmarkDataset: BenchmarkScenario[] = [
  { id:'formula-trigger-private', adapterId:'papaparse-escape-formulae-false', input:'=CONFIDENTIAL_ACCOUNT', expectedFailure:true, class:'synthetic-private' },
  { id:'formula-trigger-minimal', adapterId:'papaparse-escape-formulae-false', input:'=1+1', expectedFailure:true, class:'trigger' },
  { id:'formula-negative', adapterId:'papaparse-escape-formulae-false', input:'plain', expectedFailure:false, class:'negative' },
  { id:'formula-redaction-destroys', adapterId:'papaparse-escape-formulae-false', input:'@secret', expectedFailure:true, class:'redaction-destroys' },
  { id:'quote-trigger-private', adapterId:'papaparse-custom-quote', input:'tenant+confidential', expectedFailure:true, class:'synthetic-private' },
  { id:'quote-trigger-minimal', adapterId:'papaparse-custom-quote', input:'x+y', expectedFailure:true, class:'trigger' },
  { id:'quote-negative', adapterId:'papaparse-custom-quote', input:'plain', expectedFailure:false, class:'negative' },
  { id:'quote-redaction-destroys', adapterId:'papaparse-custom-quote', input:'secret+code', expectedFailure:true, class:'redaction-destroys' },
  { id:'delimiter-trigger-private', adapterId:'papaparse-delimiter-consistency', input:delimiter, expectedFailure:true, class:'synthetic-private' },
  { id:'delimiter-trigger-synthetic', adapterId:'papaparse-delimiter-consistency', input:delimiter.replaceAll('private customer','synthetic one').replaceAll('other customer','synthetic two'), expectedFailure:true, class:'trigger' },
  { id:'delimiter-negative-explicit-simple', adapterId:'papaparse-delimiter-consistency', input:'a;b;c\n1;2;3', expectedFailure:false, class:'normal' },
  { id:'delimiter-redaction-destroys', adapterId:'papaparse-delimiter-consistency', input:delimiter, expectedFailure:true, class:'redaction-destroys' }
];
