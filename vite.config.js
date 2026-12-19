import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import path from 'path'
import { practiceData } from './scripts/sat-bank/practice-data.mjs'
import { searchPages } from './scripts/release/search-pages.mjs'
import { appHead, appManifest, noticeManifest, preloadTextFont } from './src/app/pwa.js'

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  // The old site is closed while the relaunch is built (PLAN F0-3): production
  // builds mount only the bilingual notice. The new app (src/shell, PLAN F2-3) runs
  // in `npm run dev` and in builds made with VITE_FULL_APP=true (Vercel previews).
  // Choosing the entry here, not with a runtime check, keeps the other entry's code,
  // fonts and question banks out of each build.
  const env = loadEnv(mode, process.cwd(), '')
  const entry = command === 'serve' || env.VITE_FULL_APP === 'true'
    ? 'src/shell/mountApp.jsx'
    : 'src/notice/mountNotice.jsx'
  const isApp = entry === 'src/shell/mountApp.jsx'

  return {
    define: {
      'import.meta.env.VITE_APP_VERSION': JSON.stringify(env.VERCEL_GIT_COMMIT_SHA || env.GITHUB_SHA || env.VITE_APP_VERSION || 'local'),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
        'virtual-entry': path.resolve(__dirname, entry),
      },
    },
    build: {
      // No public source maps: they would publish the original source to anyone.
      sourcemap: false,
      rollupOptions: {
        output: {
          chunkFileNames: ({ moduleIds }) => moduleIds.some((id) => id.startsWith('\0virtual:sat-practice-group-'))
            ? 'assets/sat-practice/[name]-[hash].js'
            : 'assets/[name]-[hash].js',
          manualChunks: {
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            'vendor-supabase': ['@supabase/supabase-js'],
          },
        },
      },
    },
    plugins: [
      // The new app's own head (brand icons and title); the notice keeps index.html as is.
      isApp && { name: 'app-head', transformIndexHtml: (html) => appHead(html) },
      isApp && {
        name: 'font-preload',
        apply: 'build',
        transformIndexHtml: { order: 'post', handler: (html, ctx) => preloadTextFont(html, Object.keys(ctx.bundle)) },
      },
      isApp && practiceData(),
      searchPages({ isApp, production: env.VERCEL_ENV === 'production' }),
      react(),
      tailwindcss(),
      VitePWA({
        injectRegister: null, // main.jsx handles registration failures.
        registerType: 'autoUpdate',
        workbox: {
          // A new deploy must replace what devices cached before (the closed-site
          // notice replaced the old app, PLAN F0-3): activate at once, take over open
          // tabs, and drop the old precache.
          skipWaiting: true,
          clientsClaim: true,
          cleanupOutdatedCaches: true,
          // Bound the size of any file downloaded by the offline app installer.
          maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
          // Fonts are self-hosted (UI + KaTeX math); precache woff2 so math renders offline.
          globPatterns: ['**/*.{js,css,woff2}', 'index.html', 'app-shell.html'],
          navigateFallback: '/app-shell.html',
          // Question data joins the offline cache only after it is downloaded.
          globIgnores: ['assets/sat-practice/**', 'assets/SATQuestions-*.js'],
          // Requests for a missing figure should get a 404, even in the offline app.
          navigateFallbackDenylist: [/^\/(?:question|guide)-images(?:\/|$)/, /^\/(?:sitemap\.xml|robots\.txt)$/],
          // Figures are cached the first time they are seen, so a practice
          // session keeps working offline (spec 2: "works offline with what's loaded").
          runtimeCaching: isApp ? [{
            urlPattern: ({ sameOrigin, url }) => sameOrigin && /^\/assets\/(?:sat-practice\/|SATQuestions-)[\w.-]+\.js$/.test(url.pathname),
            handler: 'CacheFirst',
            options: {
              cacheName: 'bisectriz-sat-questions',
              plugins: [{
                cacheWillUpdate: async ({ response }) => response.ok && /^(?:application|text)\/javascript(?:;|$)/i.test(response.headers.get('Content-Type') ?? '')
                  ? response
                  : null,
              }],
              expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 90 },
            },
          }, {
            urlPattern: ({ sameOrigin, url }) => sameOrigin && /^\/(?:question|guide)-images\//.test(url.pathname),
            handler: 'CacheFirst',
            options: {
              cacheName: 'bisectriz-figures-v2',
              cacheableResponse: {
                statuses: [200],
                headers: { 'Content-Type': 'image/svg+xml' },
              },
              expiration: { maxEntries: 600, maxAgeSeconds: 60 * 60 * 24 * 90 },
            },
          }] : [],
        },
        includeAssets: isApp
          ? ['app/favicon.svg', 'app/icon-180.png']
          : ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
        manifest: isApp ? appManifest() : noticeManifest(),
      })
    ],
  }
})
