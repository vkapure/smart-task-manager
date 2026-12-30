import fs from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // realpath matches the drive letter case Vite uses. Without it, starting
      // from "c:\" loads each "@/..." file twice and breaks React context.
      '@': fs.realpathSync.native('./src'),
    },
  },
})
