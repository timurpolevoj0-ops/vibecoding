import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5177,
    strictPort: false,
    open: false,
  },
  build: {
    outDir: 'dist',
    target: 'es2023',
    sourcemap: false,
  },
})

