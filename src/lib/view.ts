import type { Day, Trip, TripEvent } from '../types'

const KEY = 'trip.view'

/**
 * 본인 화면 / 일행 화면.
 * 일행에게는 ?view=group 링크를 주고, 한 번 열면 그 폰에 기억된다(홈 화면 앱으로 열어도 유지).
 * 본인 폰에서 되돌리려면 ?view=owner.
 */
export function readView(): 'owner' | 'group' {
  const param = new URLSearchParams(location.search).get('view')
  try {
    if (param === 'group' || param === 'owner') localStorage.setItem(KEY, param)
    return localStorage.getItem(KEY) === 'group' ? 'group' : 'owner'
  } catch {
    return param === 'group' ? 'group' : 'owner'
  }
}

export function visibleDays(trip: Trip, view: 'owner' | 'group'): Day[] {
  const days = view === 'group' ? trip.days.filter((d) => d.day >= trip.groupFromDay) : trip.days
  return days.map((d) => ({
    ...d,
    events: d.events.filter((e: TripEvent) => (view === 'group' ? e.who !== 'owner' : true)),
  }))
}
