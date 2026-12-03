import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  root: fs.realpathSync(path.resolve('./')),
  base: './',
  plugins: [
    react(),
    tailwindcss(),
  ],
})
