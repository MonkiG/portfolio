import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'

export default defineConfig({
  integrations: [mdx()],
  markdown: {
    // Astro's built-in Shiki highlights code snippets automatically.
    // Exclude `mermaid` so those blocks stay raw for client-side rendering.
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
    shikiConfig: { theme: 'min-light' },
  },
})
