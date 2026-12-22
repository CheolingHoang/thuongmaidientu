import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = dirname(fileURLToPath(import.meta.url));

function portalDevRewritePlugin() {
  return {
    name: 'portal-dev-rewrite',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const pathname = (req.url || '').split('?')[0].toLowerCase();
        if (
          pathname === '/admin' ||
          pathname.startsWith('/admin/') ||
          pathname === '/thanh-vien' ||
          pathname.startsWith('/thanh-vien/')
        ) {
          req.url = '/portal.html';
        }
        next();
      });
    }
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? (process.env.GITHUB_ACTIONS ? '/thuongmaidientu/' : '/'),
  plugins: [react(), portalDevRewritePlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
        portal: resolve(rootDir, 'portal.html')
      }
    }
  }
});
