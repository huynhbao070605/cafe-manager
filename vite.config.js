import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss(), react()],
  base: '/cafe-manager/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
