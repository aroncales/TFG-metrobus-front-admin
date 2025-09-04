import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5175,
    host: true,
    proxy: {
      '/auth':       { target: 'http://localhost:8081', changeOrigin: true },
      '/incidencias':{ target: 'http://localhost:8081', changeOrigin: true }
      // (si no usas nada más, puedes quitar otras entradas)
    }
  },
  preview: { port: 5175, host: true }
})
