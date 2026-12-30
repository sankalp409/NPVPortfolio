import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const isVercel = process.env.VERCEL === '1'
const isGitHubPages = process.env.GITHUB_ACTIONS === 'true' && !isVercel

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: isGitHubPages ? '/NPVPortfolio/' : '/',
})