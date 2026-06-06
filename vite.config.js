import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function resolveApiTarget(env) {
  if (env.VITE_AI_PROXY_URL?.startsWith('http')) {
    return env.VITE_AI_PROXY_URL.replace(/\/api\/mama\/?$/, '')
  }
  try {
    const portFile = path.resolve(process.cwd(), '.api-port')
    const port = fs.readFileSync(portFile, 'utf8').trim()
    if (port) return `http://localhost:${port}`
  } catch {
    /* fall through */
  }
  return `http://localhost:${env.PORT || '3001'}`
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiTarget = resolveApiTarget(env)

  return {
    plugins: [react()],
    server: {
      host: true,
      port: 5173,
      proxy: {
        '/api': {
          target: apiTarget,
          changeOrigin: true,
        },
      },
    },
  }
})
