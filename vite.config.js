import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

/**
 * PWA Pre-cache Plugin:
 * Injects hashed bundle assets into dist/sw.js CRITICAL_ASSETS so the entire app
 * shell and offline database are 100% pre-cached into CacheStorage on first visit.
 */
function pwaPrecachePlugin() {
  return {
    name: 'pwa-precache-plugin',
    closeBundle() {
      try {
        const distDir = path.resolve(process.cwd(), 'dist');
        const assetsDir = path.resolve(distDir, 'assets');
        const swPath = path.resolve(distDir, 'sw.js');

        if (fs.existsSync(assetsDir) && fs.existsSync(swPath)) {
          const assetFiles = fs.readdirSync(assetsDir);
          const assetUrls = assetFiles
            .filter((f) => f.endsWith('.js') || f.endsWith('.css'))
            .map((f) => `/assets/${f}`);

          let swContent = fs.readFileSync(swPath, 'utf8');
          const criticalPattern = /const CRITICAL_ASSETS = \[[^\]]*\];/;
          const updatedAssets = [
            '/',
            '/index.html',
            '/manifest.json',
            '/favicon.svg',
            '/icon-192.png',
            '/icon-512.png',
            '/india_offline_geo.json',
            ...assetUrls
          ];

          swContent = swContent.replace(
            criticalPattern,
            `const CRITICAL_ASSETS = ${JSON.stringify(updatedAssets, null, 2)};`
          );

          fs.writeFileSync(swPath, swContent, 'utf8');
          console.log(`[PWA Precache] Successfully injected ${assetUrls.length} build asset(s) into dist/sw.js for 100% cold offline PWA readiness.`);
        }
      } catch (err) {
        console.warn('[PWA Precache] Precache injection warning:', err);
      }
    }
  };
}

/**
 * Audio TTS Proxy Plugin:
 * Proxies Indic TTS audio via Google Translate TTS endpoint so that desktop/laptop
 * browsers lacking local Indic speech synthesis voices (e.g., Telugu, Tamil, Kannada)
 * can play natural, high-definition audio in any selected language.
 */
function audioTtsProxyPlugin() {
  const handler = async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const tl = url.searchParams.get('tl') || 'en';
      const speed = url.searchParams.get('speed') || '0.75';
      const q = url.searchParams.get('q') || '';

      if (!q) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Missing query parameter "q"');
        return;
      }

      const targetUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}&ttsspeed=${encodeURIComponent(speed)}&q=${encodeURIComponent(q)}`;

      const response = await fetch(targetUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': '*/*'
        }
      });

      if (!response.ok) {
        res.statusCode = response.status;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end(`TTS fetch error: ${response.statusText}`);
        return;
      }

      res.statusCode = 200;
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      const arrayBuffer = await response.arrayBuffer();
      res.end(Buffer.from(arrayBuffer));
    } catch (err) {
      console.error('[TTS Proxy Error]:', err);
      res.statusCode = 500;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end(String(err));
    }
  };

  return {
    name: 'audio-tts-proxy-plugin',
    configureServer(server) {
      server.middlewares.use('/api/tts', handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/tts', handler);
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    pwaPrecachePlugin(),
    audioTtsProxyPlugin()
  ],
  build: {
    manifest: true
  }
})
