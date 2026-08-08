import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served by the ASP.NET/Umbraco backend: dev mode loads straight from this
// dev server (see Views/HomePage.cshtml), prod mode loads the built files
// from wwwroot/dist.
// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/dist/' : '/',
  server: {
    port: 5173,
    strictPort: true,
  },
  build: {
    outDir: '../PortfolioWebsite.Web/wwwroot/dist',
    emptyOutDir: true,
    rollupOptions: {
      input: 'src/main.jsx',
      output: {
        entryFileNames: 'main.js',
        assetFileNames: (assetInfo) =>
          assetInfo.name?.endsWith('.css')
            ? 'main.css'
            : 'assets/[name]-[hash][extname]',
      },
    },
  },
}))
