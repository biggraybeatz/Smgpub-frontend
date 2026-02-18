import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',                 // Ensure index.html is in the root
  base: '/',                 
  publicDir: 'src/assets',   // Audio/Images should be here
  build: {
    outDir: 'dist',          
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        dashboard: resolve(__dirname, 'dashboard.html')
      }
    }
  },
  server: {
    port: 5173,               
    open: true,               
    strictPort: true
  }
});
