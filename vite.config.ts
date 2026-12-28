import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// 버전 번호: 앱이 version.json 과 비교해 새 버전이 있는지 안다
const BUILD_ID = String(Date.now())

// GitHub Pages 주소가 https://gnookcookie.github.io/2027nagoya/ 이므로 base를 맞춘다.
export default defineConfig({
  base: '/2027nagoya/',
  define: { __BUILD_ID__: JSON.stringify(BUILD_ID) },
  plugins: [
    react(),
    {
      name: 'version-json',
      apply: 'build',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ id: BUILD_ID }) })
      },
    },
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['icons/apple-touch-icon.png'],
      manifest: {
        name: '2027 나고야 여행',
        short_name: '나고야 여행',
        description: '고베·교토·나고야·게로 8박 9일 일정',
        lang: 'ko',
        start_url: '/2027nagoya/',
        scope: '/2027nagoya/',
        display: 'standalone',
        background_color: '#F7F8FC',
        theme_color: '#F7F8FC',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // 새 버전은 기다리지 않고 바로 적용
        skipWaiting: true,
        clientsClaim: true,
        // 앱 화면과 일정 데이터는 설치 시 미리 저장해 오프라인에서도 열린다.
        // 사진은 용량이 커서 빼고, 앱이 열린 뒤 따로 받아 둔다 (lib/photos.ts).
        globPatterns: ['**/*.{js,css,html,png,svg,json}'],
        globIgnores: ['version.json'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        // 첫 화면은 저장된 것보다 서버 것을 먼저 쓴다. 3초 안에 답이 없거나 통신이 끊기면 저장된 화면.
        directoryIndex: null,
        navigateFallback: null,
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            // 이 함수는 글자 그대로 sw.js 에 들어가므로 바깥 변수를 쓰면 안 된다
            handler: async ({ request }) => {
              const saved = () => caches.match('/2027nagoya/index.html', { ignoreSearch: true })
              const fresh = fetch(request.url, { cache: 'no-cache' }).then((r) => {
                if (!r.ok) throw new Error(String(r.status))
                return r
              })
              const slow = new Promise<undefined>((r) => setTimeout(r, 3000))
              try {
                return (await Promise.race([fresh, slow])) ?? (await saved()) ?? (await fresh)
              } catch {
                return (await saved()) ?? Response.error()
              }
            },
          },
          {
            // 파일 이름에 내용 표시가 붙어 있어 바뀌면 새로 받는다
            urlPattern: ({ url, sameOrigin }) => sameOrigin && /\/assets\/.+\.(jpe?g|webp)$/.test(url.pathname),
            handler: 'CacheFirst',
            options: { cacheName: 'photos', expiration: { maxEntries: 200 } },
          },
          {
            // 글꼴은 쓰는 글자 조각만 받아서 저장
            urlPattern: ({ request }) => request.destination === 'font',
            handler: 'CacheFirst',
            options: { cacheName: 'fonts', expiration: { maxEntries: 120 } },
          },
          {
            // 한 번 본 지도 타일은 저장해 두고 통신이 끊겨도 보이게
            urlPattern: ({ url }) => url.hostname.endsWith('basemaps.cartocdn.com'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'map-tiles',
              expiration: { maxEntries: 1500, maxAgeSeconds: 60 * 60 * 24 * 60 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
})
