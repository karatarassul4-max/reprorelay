import{describe,expect,it}from'vitest';
import{canExportCurrent,executionLabel}from'./workflowState';

describe('simplified workflow safety labels',()=>{
 it('never presents intentional deterministic execution as AI fallback',()=>{
  expect(executionLabel('deterministic-verified')).toBe('DETERMINISTIC-VERIFIED');
  expect(executionLabel('deterministic-fallback-verified')).toBe('DETERMINISTIC-FALLBACK-VERIFIED');
  expect(executionLabel('hybrid-verified')).toBe('HYBRID-VERIFIED');
 });
 it('exports only a current verified terminal result',()=>{
  expect(canExportCurrent('hybrid-verified',true,true)).toBe(true);
  expect(canExportCurrent('deterministic-verified',true,true)).toBe(true);
  expect(canExportCurrent('cancelled',true,true)).toBe(false);
  expect(canExportCurrent('hybrid-verified',false,true)).toBe(false);
  expect(canExportCurrent('hybrid-verified',true,false)).toBe(false);
 });
});
