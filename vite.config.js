import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` produces ONE self-contained file: dist/index.html
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: './',
});
