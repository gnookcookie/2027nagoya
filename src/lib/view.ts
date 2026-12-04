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
 * 본인 폰에서 ?k=열쇠 링크를 열면 그 브라우저는 계속 본인 화면으로 기억된다.
 * 홈 화면 앱은 브라우저와 저장 공간이 따로라(특히 아이폰),
 * 앱 안 '교통·숙소' 맨 아래 '본인 화면으로 열기'에서 열쇠를 한 번 입력한다.
 */
export function readView(): 'owner' | 'group' {
  const k = new URLSearchParams(location.search).get('k')
  try {
    localStorage.removeItem('trip.view') // 예전 ?view= 방식의 흔적
    if (k && fnv(k) === OWNER_HASH) localStorage.setItem(KEY, '1')
    return localStorage.getItem(KEY) === '1' ? 'owner' : 'group'
  } catch {
    return k && fnv(k) === OWNER_HASH ? 'owner' : 'group'
  }
}

/** 앱 안에서 열쇠를 직접 입력해 본인 화면으로 바꾸기. 맞으면 true */
export function unlockOwner(key: string): boolean {
  if (fnv(key.trim()) !== OWNER_HASH) return false
  try {
    localStorage.setItem(KEY, '1')
  } catch {
    return false
  }
  return true
}

export function visibleDays(trip: Trip, view: 'owner' | 'group'): Day[] {
  const days = view === 'group' ? trip.days.filter((d) => d.day >= trip.groupFromDay) : trip.days
  return days.map((d) => ({
    ...d,
    events: d.events.filter((e: TripEvent) => (view === 'group' ? e.who !== 'owner' : true)),
  }))
}
