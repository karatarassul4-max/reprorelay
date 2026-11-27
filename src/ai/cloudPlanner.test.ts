import {expect,it} from 'vitest';
import {expandCompactPlan} from './cloudPlanner';

it('expands compact cloud operations and rejects generated prose',()=>{
  const plan=expandCompactPlan({strategies:[['replace-text','preserve-quotes']]});
  expect(plan.strategies[0].operations).toEqual([
    {op:'replace-text',target:'all-values'},
    {op:'preserve-quotes',target:'all-values'},
  ]);
  expect(()=>expandCompactPlan({strategies:[['explain-result']]})).toThrow(/unsupported/);
});
