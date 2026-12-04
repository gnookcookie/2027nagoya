import type { Day, Trip, TripEvent } from '../types'

const KEY = 'trip.owner'
/** 본인 열쇠의 해시값. 열쇠 자체는 코드에 두지 않는다. */
const OWNER_HASH = 0xda879cdb

/** 짧은 문자열 해시 (FNV-1a). 보안용이 아니라 주소를 바꿔 보는 정도를 막는 용도 */
function fnv(s: string) {
  let x = 0x811c9dc5
  for (const b of new TextEncoder().encode(s)) {
    x ^= b
    x = Math.imul(x, 0x01000193) >>> 0
  }
  return x >>> 0
}

/**
 * 기본은 일행 화면(5일차부터).
 * 본인 폰에서 ?k=열쇠 링크를 한 번 열면 그 폰은 계속 본인 화면으로 기억된다.
 * 열쇠는 기억한 뒤 주소창에서 지운다.
 */
export function readView(): 'owner' | 'group' {
  const params = new URLSearchParams(location.search)
  const k = params.get('k')
  try {
    localStorage.removeItem('trip.view') // 예전 ?view= 방식의 흔적
    if (k && fnv(k) === OWNER_HASH) localStorage.setItem(KEY, '1')
    if (k !== null) {
      params.delete('k')
      const q = params.toString()
      history.replaceState(null, '', location.pathname + (q ? `?${q}` : '') + location.hash)
    }
    return localStorage.getItem(KEY) === '1' ? 'owner' : 'group'
  } catch {
    return k && fnv(k) === OWNER_HASH ? 'owner' : 'group'
  }
}

export function visibleDays(trip: Trip, view: 'owner' | 'group'): Day[] {
  const days = view === 'group' ? trip.days.filter((d) => d.day >= trip.groupFromDay) : trip.days
  return days.map((d) => ({
    ...d,
    events: d.events.filter((e: TripEvent) => (view === 'group' ? e.who !== 'owner' : true)),
  }))
}
