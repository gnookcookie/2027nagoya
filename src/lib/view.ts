import type { Day, Trip, TripEvent } from '../types'

/** 진욱(id 'me')을 고른 폰은 본인 화면, 그 외(아직 안 고른 폰 포함)는 일행 화면 */
export function viewOf(me: string | null): 'owner' | 'group' {
  return me === 'me' ? 'owner' : 'group'
}

/** 이 사람 화면이 시작되는 일차: 먼저 오는 사람은 함께하는 첫 일정이 있는 날부터 */
export function firstDay(trip: Trip, me: string | null): number {
  const early = me ? trip.days.find((d) => d.events.some((e) => e.early?.includes(me))) : undefined
  return early?.day ?? trip.groupFromDay
}

export function visibleDays(trip: Trip, me: string | null): Day[] {
  const view = viewOf(me)
  const from = firstDay(trip, me)
  const days = view === 'group' ? trip.days.filter((d) => d.day >= from) : trip.days
  return days.map((d) => ({
    ...d,
    ...(view === 'group' && d.day < trip.groupFromDay ? d.early : {}),
    label: view === 'group' ? d.day - from + 1 : d.day,
    events: d.events
      .map((e: TripEvent) => (view === 'group' && me && e.also?.includes(me) ? { ...e, who: undefined } : e))
      .filter((e: TripEvent) => {
        if (view === 'owner') return true
        if (d.day < trip.groupFromDay) return !!e.early?.includes(me!)
        return e.who !== 'owner' && !(me && e.skip?.includes(me))
      }),
  }))
}
