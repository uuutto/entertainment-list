import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// [https://vite.dev/config/](https://vite.dev/config/)
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // ⚠️ 注意：这里必须前后都有斜杠，名字要和 GitHub 仓库名一致
  base: '/entertainment-list/', 
})
