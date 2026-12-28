/**
 * 앱 업데이트
 * - 열 때: 서비스 워커가 첫 화면(index.html)만 서버에서 확인한다. 나머지 파일은 이름에 해시가
 *   붙어 있어 바뀐 것만 새로 받는다. (vite.config.ts 의 runtimeCaching)
 * - 켜 둔 채 다른 앱에 갔다 돌아올 때: 버전 번호만 한 번 확인하고, 새 버전이면 새로고침한다.
 * 주기적으로 서버에 묻지는 않는다.
 */
const BASE = import.meta.env.BASE_URL
const TRIED_KEY = 'trip.updated'

/** 지출이나 메모를 적는 중이면 새로고침하지 않고 기다린다 */
const busy = () => !!document.querySelector('.form-sheet') || !!document.activeElement?.matches('input, textarea')
function whenIdle(run: () => void) {
  if (!busy()) return run()
  const t = setInterval(() => {
    if (busy()) return
    clearInterval(t)
    run()
  }, 2000)
}

let checking = false
async function check() {
  if (checking) return
  checking = true
  try {
    const r = await fetch(`${BASE}version.json?t=${Date.now()}`, { cache: 'no-store' })
    const id = r.ok ? String((await r.json()).id) : ''
    // 같은 버전으로는 한 번만 새로고침해서 반복되지 않게
    if (Number(id) > Number(__BUILD_ID__) && sessionStorage.getItem(TRIED_KEY) !== id) {
      whenIdle(() => {
        sessionStorage.setItem(TRIED_KEY, id)
        location.reload()
      })
    }
  } catch {
    /* 통신이 안 되면 저장된 화면 그대로 */
  } finally {
    checking = false
  }
}

export function startUpdates() {
  if (!import.meta.env.PROD) return
  if ('serviceWorker' in navigator) {
    // 새 서비스 워커로 바뀌었는데 화면이 예전 것이면 새로고침
    navigator.serviceWorker.addEventListener('controllerchange', () => void check())
    navigator.serviceWorker.register(`${BASE}sw.js`, { scope: BASE, updateViaCache: 'none' }).catch(() => {})
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') void check() })
  // 아이폰에서 뒤로 가기 등으로 멈춰 있던 화면이 되살아날 때
  window.addEventListener('pageshow', (e) => { if (e.persisted) void check() })
}
