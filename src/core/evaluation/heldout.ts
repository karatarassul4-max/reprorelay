export type HeldOutScenario={id:string;adapterId:string;input:string;expectedFailure:boolean;properties:string[]};
const multiline=(left:string,right:string)=>`id;label;payload\r\n1;${left};"{\n  ""alpha"": 1,\n  ""beta"": 2,\n  ""gamma"": 3,\n  ""delta"": 4\n}"\r\n2;${right};"{\n  ""alpha"": 1,\n  ""beta"": 2,\n  ""gamma"": 3,\n  ""delta"": 4\n}"`;
export const heldOutDataset:HeldOutScenario[]=[
 {id:'h-formula-equals-distractor',adapterId:'papaparse-escape-formulae-false',input:'=SUM(100, 23) CUSTOMER_884',expectedFailure:true,properties:['formula-prefix','numeric-distractor']},
 {id:'h-formula-at-unicode',adapterId:'papaparse-escape-formulae-false',input:'@СИНТЕТИКА_42',expectedFailure:true,properties:['formula-prefix','unicode']},
 {id:'h-formula-tab',adapterId:'papaparse-escape-formulae-false',input:'\tSYNTHETIC\tVALUE',expectedFailure:true,properties:['tab-prefix','whitespace']},
 {id:'h-formula-negative-leading-space',adapterId:'papaparse-escape-formulae-false',input:' =not-a-leading-formula',expectedFailure:false,properties:['negative','leading-space']},
 {id:'h-quote-multiple',adapterId:'papaparse-custom-quote',input:'synthetic++tenant+42',expectedFailure:true,properties:['multiple-custom-quotes','digits']},
 {id:'h-quote-unicode',adapterId:'papaparse-custom-quote',input:'данные+пример',expectedFailure:true,properties:['custom-quote','unicode']},
 {id:'h-quote-boundary',adapterId:'papaparse-custom-quote',input:'+synthetic+',expectedFailure:true,properties:['boundary-quotes']},
 {id:'h-quote-negative',adapterId:'papaparse-custom-quote',input:'synthetic tenant 42',expectedFailure:false,properties:['negative','no-custom-quote']},
 {id:'h-delimiter-distractors',adapterId:'papaparse-delimiter-consistency',input:multiline('synthetic;inside','other synthetic'),expectedFailure:false,properties:['negative','multiline','nested-json','embedded-delimiter','patched-also-fails']},
 {id:'h-delimiter-unicode',adapterId:'papaparse-delimiter-consistency',input:multiline('данные','пример'),expectedFailure:true,properties:['multiline','unicode']},
 {id:'h-delimiter-numeric',adapterId:'papaparse-delimiter-consistency',input:multiline('1000.50','-42'),expectedFailure:true,properties:['multiline','numeric-format']},
 {id:'h-delimiter-negative-simple',adapterId:'papaparse-delimiter-consistency',input:'id;label;payload\n1;synthetic;plain\n2;other;plain',expectedFailure:false,properties:['negative','no-multiline-json']}
];
