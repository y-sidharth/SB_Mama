import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const PORT_FILE = path.resolve(process.cwd(), '.api-port')

function readApiPort(fallback = '3001') {
  try {
    const port = fs.readFileSync(PORT_FILE, 'utf8').trim()
    if (port) return port
  } catch {
    /* fall through */
  }
  return fallback
}

function resolveApiTarget(env) {
  if (env.VITE_AI_PROXY_URL?.startsWith('http')) {
    return env.VITE_AI_PROXY_URL.replace(/\/api\/mama\/?$/, '')
  }
  return `http://localhost:${readApiPort(env.PORT || '3001')}`
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const defaultTarget = resolveApiTarget(env)

  return {
    plugins: [react()],
    server: {
      host: true,
      port: 5173,
      strictPort: false,
      proxy: {
        '/api': {
          target: defaultTarget,
          changeOrigin: true,
          // Re-read .api-port each request so API port fallback (3002+) always works
          router: () => `http://localhost:${readApiPort(env.PORT || '3001')}`,
        },
      },
    },
  }
})
