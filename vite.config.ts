import { execSync } from 'node:child_process'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

function getGitBuildInfo() {
  const vercelSha = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || ''
  const vercelMsg = process.env.VERCEL_GIT_COMMIT_MESSAGE || ''
  let commitHash = vercelSha
  let commitDate = new Date().toISOString().slice(0, 10)
  let recentCommits: string[] = vercelMsg ? [vercelMsg.split('\n')[0].trim()] : []

  try {
    if (!commitHash) {
      commitHash = execSync('git rev-parse --short HEAD', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    }
    const gitDate = execSync('git log -1 --format=%cs', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    if (gitDate) commitDate = gitDate
    const rawLog = execSync('git log -n 4 --format=%s', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    if (rawLog) {
      recentCommits = rawLog.split('\n').map((l) => l.trim()).filter(Boolean)
    }
  } catch {
    // Fallback gracefully if .git is unavailable in the build environment
  }

  return {
    commitHash: commitHash || 'local',
    commitDate,
    recentCommits,
    buildTime: new Date().toISOString(),
  }
}

const buildInfo = getGitBuildInfo()

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __APP_BUILD_INFO__: JSON.stringify(buildInfo),
  },
  server: {
    port: 3000,
    strictPort: true,
  },
  build: {
    target: 'es2022',
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 20,
            },
            {
              name: 'firebase-firestore',
              test: /node_modules[\\/]@firebase[\\/]firestore[\\/]/,
              priority: 18,
            },
            {
              name: 'firebase-vendor',
              test: /node_modules[\\/](firebase|@firebase)[\\/]/,
              priority: 15,
            },
            {
              name: 'ui-icons',
              test: /node_modules[\\/]lucide-react[\\/]/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
})
