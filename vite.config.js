import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { siteGraph } from './src/utils/schemas.js'

// Injects the site-wide entity graph (Organization + WebSite + Person) into the
// raw HTML of every page, replacing the __SITE_GRAPH__ placeholder in
// index.html. Doing it here rather than from a React component means the graph
// is present before any JS executes and is identical on every route, while
// still coming from the single source of truth in src/utils/schemas.js.
const injectSiteGraph = () => ({
  name: 'inject-site-graph',
  transformIndexHtml(html) {
    // replaceAll, not replace: a single-string replace would only substitute the
    // first occurrence, and any other mention of the token (e.g. in a comment)
    // would silently absorb the injection.
    const json = JSON.stringify(siteGraph).replace(/</g, '\\u003c') // </script> would close the tag early
    const out = html.replaceAll('__SITE_GRAPH__', json)
    if (out.includes('__SITE_GRAPH__') || out === html) {
      throw new Error('injectSiteGraph: placeholder not substituted in index.html')
    }
    return out
  },
})

// https://vite.dev/config/
export default defineConfig({
  // base: '/govindu-brothers/', // Remove or comment out this line for root domain deployment
  plugins: [react(), tailwindcss(), injectSiteGraph()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
