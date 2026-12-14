import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function liveSyncDevPlugin(): Plugin {
  return {
    name: 'vinay-live-sync-api',
    configureServer(server) {
      server.middlewares.use('/api/sync', async (_req, res) => {
        try {
          const scriptUrl = pathToFileURL(
            path.resolve(process.cwd(), 'scripts', 'sync-profiles.mjs')
          ).href;
          const syncMod = (await import(/* @vite-ignore */ scriptUrl)) as {
            collectLiveSnapshot: () => Promise<unknown>;
          };
          const payload = await syncMod.collectLiveSnapshot();
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify(payload));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: String(err) }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), liveSyncDevPlugin()],
});
