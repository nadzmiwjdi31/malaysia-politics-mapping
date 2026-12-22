import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Loaded by URL so Vite does not bundle it into the config and break its relative imports.
const { buildIndex } = await import(new URL('scripts/content-index.mjs', `file://${process.cwd()}/`).href)

/** Serves `virtual:content-index`, rebuilt whenever a content file changes. */
function contentIndex(): Plugin {
  const id = 'virtual:content-index', resolved = '\0' + id
  let version = ''
  return {
    name: 'content-index',
    resolveId: (s) => (s === id ? resolved : undefined),
    load: async (s) => (s === resolved ? `export default ${JSON.stringify(await buildIndex(version))}` : undefined),
    handleHotUpdate({ file, server }) {
      if (!file.includes('/src/content/')) return
      version = `?v=${Date.now()}`
      const mod = server.moduleGraph.getModuleById(resolved)
      if (mod) server.moduleGraph.invalidateModule(mod)
      server.ws.send({ type: 'full-reload' })
      return []
    },
  }
}

// Relative asset paths and hash routing let the build run from any static host or subfolder.
export default defineConfig({
  base: './',
  plugins: [react(), contentIndex()],
  build: { target: 'es2022', chunkSizeWarningLimit: 700 },
})
