import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// On the computer: localhost:5173/
// On GitHub Pages: vineetsing9019.github.io/PetHaven-React/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/PetHaven-React/' : '/',
}))
