import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import { readFileSync } from 'node:fs';

const site = JSON.parse(readFileSync('./src/content/site.json', 'utf-8')).marca.url;

// A interface de edição (Keystatic) só existe no modo de desenvolvimento.
// O site publicado é 100% estático, sem servidor e sem chaves no front-end.
const isDev = process.argv.includes('dev');

export default defineConfig({
  site,
  integrations: [
    sitemap({
      filter: (url) => {
        const { pathname } = new URL(url);
        return !pathname.startsWith('/modelos/') || pathname === '/modelos/';
      },
    }),
    ...(isDev ? [react(), keystatic()] : []),
  ],
  build: { inlineStylesheets: 'auto' },
});
