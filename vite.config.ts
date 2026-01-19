import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
      base:'/dynamic-bullet-points/',
  plugins: [
    tailwindcss(),
  ],
})
