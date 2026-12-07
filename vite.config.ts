import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// For a GitHub Pages project repository, set base to '/REPOSITORY-NAME/'.
// For a user/organization site named username.github.io, use '/'.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: loadEnv(mode, '.', 'GITHUB_PAGES').GITHUB_PAGES === 'true' ? '/tira-portfolio/' : '/',
}))
