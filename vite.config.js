import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import istanbul from 'vite-plugin-istanbul'

const medirCobertura = process.env.VITE_COVERAGE === 'true'

export default defineConfig({
  plugins: [
    react(),
    medirCobertura && istanbul({
      include: 'src/**/*',
      exclude: ['node_modules', 'tests', 'src/main.jsx', 'src/mocks/**', 'src/data/**'],
      extension: ['.js', '.jsx'],
      requireEnv: false,
      cypress: true,
    }),
  ].filter(Boolean),
  server: { port: 5173 },
})
