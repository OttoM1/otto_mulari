import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // The floating badge causes Safari to mask the bottom of the artwork.
  devtools: process.env.VITE_DEVTOOLS === 'true' ? { apply: 'serve' } : false,
  resolve: {
    alias: { '@functions': fileURLToPath(new URL('./src/functions', import.meta.url)) },
  },
  plugins: [react()],
})
