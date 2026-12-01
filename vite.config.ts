import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 纯静态站点：构建产物固定落在 dist/，Cloudflare Pages 直接取这个目录
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
})
