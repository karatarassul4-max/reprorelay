import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
export default defineConfig({ plugins: [react()], build: { rollupOptions: { input: { workspace: resolve(import.meta.dirname,'index.html'), diagnostics: resolve(import.meta.dirname,'diagnostics.html'), evaluation: resolve(import.meta.dirname,'evaluation.html'), how: resolve(import.meta.dirname,'how.html') } } } });
