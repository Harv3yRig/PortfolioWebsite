/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served by the ASP.NET/Umbraco backend: dev mode loads straight from this
// dev server (see Views/HomePage.cshtml), prod mode loads the built files
// from wwwroot/dist.
// https://vite.dev/config/
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig(({
  command
}) => ({
  plugins: [react()],
  base: command === 'build' ? '/dist/' : '/',
  server: {
    port: 5173,
    strictPort: true
  },
  build: {
    outDir: '../PortfolioWebsite.Web/wwwroot/dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: 'src/main.jsx',
        shared: 'src/shared/scss/main.scss'
      },
      output: {
        entryFileNames: '[name].js',
        assetFileNames: assetInfo => assetInfo.name?.endsWith('.css') ? '[name].css' : 'assets/[name]-[hash][extname]'
      }
    }
  },
  test: {
    projects: [{
      extends: true,
      plugins: [
      storybookTest({
        configDir: path.join(dirname, '.storybook')
      })],
      test: {
        name: 'storybook',
        browser: {
          enabled: true,
          headless: true,
          provider: playwright({}),
          instances: [{
            browser: 'chromium'
          }]
        }
      }
    }]
  }
}));