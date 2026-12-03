import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://charrysito.netlify.app',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
