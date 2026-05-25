import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Sesuaikan dengan versi Tailwind Anda

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/tapid/', // Sesuaikan dengan nama persis repository Anda di GitHub!
})
