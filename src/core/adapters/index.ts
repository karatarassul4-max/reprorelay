import { papaparseDelimiterAdapter } from './papaparseDelimiter';
import { papaparseFormulaAdapter } from './papaparseFormula';
import { papaparseQuoteAdapter } from './papaparseQuote';

export const adapters = [papaparseFormulaAdapter, papaparseQuoteAdapter, papaparseDelimiterAdapter];
export const adapterById = (id: string) => adapters.find(adapter => adapter.id === id);
