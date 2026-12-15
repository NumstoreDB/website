import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { content } from './plugins/content'

// The site renders the Markdown in docs/.
const docsRoot = fileURLToPath(new URL('./docs', import.meta.url))

export default defineConfig({
  // GitHub Pages serves the site at numstoredb.github.io/website/.
  base: '/website/',
  plugins: [
    content({
      root: docsRoot,
      exclude: [],
      sourceUrl: 'https://github.com/NumstoreDB/website/blob/main',
    }),
    vue({ include: [/\.vue$/, /\.md$/] }),
  ],
})
