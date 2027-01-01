import fs from 'fs';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

function serveStaticSubdirIndexPlugin(): Plugin {
  const createMiddleware = (baseDir: string) => {
    const resolvedBase = path.resolve(baseDir);

    return (
      req: {method?: string; url?: string},
      res: {
        statusCode: number;
        setHeader: (name: string, value: string) => void;
        end: (chunk?: string | Buffer) => void;
      },
      next: () => void
    ) => {
      const method = (req.method || 'GET').toUpperCase();
      if (method !== 'GET' && method !== 'HEAD') {
        next();
        return;
      }

      const rawPath = (req.url || '/').split('?')[0];
      let decodedPath = rawPath;
      try {
        decodedPath = decodeURIComponent(rawPath);
      } catch {
        next();
        return;
      }

      if (
        decodedPath === '/' ||
        decodedPath.startsWith('/@') ||
        decodedPath.startsWith('/src/') ||
        decodedPath.startsWith('/node_modules/') ||
        decodedPath.startsWith('/api/')
      ) {
        next();
        return;
      }

      const trimmed = decodedPath.replace(/^\/+|\/+$/g, '');
      if (!trimmed) {
        next();
        return;
      }

      const lastSegment = trimmed.split('/').pop() || '';
      if (lastSegment.includes('.')) {
        next();
        return;
      }

      const candidate = path.resolve(resolvedBase, trimmed, 'index.html');
      if (!candidate.startsWith(resolvedBase + path.sep)) {
        next();
        return;
      }

      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        if (method === 'HEAD') {
          res.end();
        } else {
          res.end(fs.readFileSync(candidate));
        }
        return;
      }

      next();
    };
  };

  return {
    name: 'serve-static-subdir-index',
    configureServer(server) {
      server.middlewares.use(createMiddleware(path.resolve(__dirname, 'public')));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createMiddleware(path.resolve(__dirname, 'dist')));
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [serveStaticSubdirIndexPlugin(), react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      allowedHosts: true as const,
    },
  };
});
