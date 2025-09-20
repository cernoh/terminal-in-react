import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/



export default defineConfig({
  build: {
    target: 'node22',
                outDir: 'dist',
    ssr: 'src/main.jsx',              
                rollupOptions: {
      output: {entryFileNames: 'out.mjs'}
    }
  }
})
