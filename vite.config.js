import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = import.meta.dirname;
const pages = [
  'index.html', 'konusmacilar.html', 'hakkinda.html',
  ...readdirSync(resolve(root, 'konusmacilar')).map(f => `konusmacilar/${f}`),
];

export default defineConfig({
  base: './',
  plugins: [react()],
  build: { rollupOptions: { input: pages.map(p => resolve(root, p)) } },
});
