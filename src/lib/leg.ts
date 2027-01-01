/** 이동 구간을 글로 보여 주기: 일정표와 지도가 함께 쓴다 */
import type { Day, TripEvent } from '../types'
import { buildRoute, curve, km, type Mode, type Segment, type View } from './route'
import ROUTES_JSON from '../data/routes.json'

export const MODE_ICON: Record<Mode, string> = { walk: '🚶', car: '🚗', transit: '🚃' }

/** 미리 계산한 길 */
export const ROUTES = ROUTES_JSON as unknown as Record<string, [number, number][]>

export function pathOf(s: Segment, cache: Record<string, [number, number][]> = {}): [number, number][] {
  if (s.mode === 'transit') return curve(s.from, s.to)
  return ROUTES[s.key] ?? cache[s.key] ?? curve(s.from, s.to)
}

function lengthKm(path: [number, number][]) {
  let d = 0
  for (let i = 1; i < path.length; i++) d += km({ lng: path[i - 1][0], lat: path[i - 1][1] }, { lng: path[i][0], lat: path[i][1] })
  return d
}

/** 구간 설명: 이름표가 있으면 그대로, 걷기는 거리·시간 */
export function legText(s: Segment, path: [number, number][]) {
  if (s.label) return s.label
  const d = lengthKm(path)
  if (s.mode === 'walk') return `걷기 · ${d < 1 ? `${Math.round(d * 1000 / 10) * 10}m` : `${d.toFixed(1)}km`} · 약 ${Math.max(1, Math.round((d / 4.5) * 60))}분`
  return s.mode === 'car' ? '차로 이동' : '대중교통으로 이동'
}

export interface Leg {
  icon: string
  text: string
}

export const moveText = (m: NonNullable<TripEvent['move']>) => [m.by, m.duration].filter(Boolean).join(' · ')
const iconFor = (t: string) => (/지하철|JR|버스|메이테쓰|신칸센/.test(t) ? MODE_ICON.transit : MODE_ICON.walk)

/** 일정표에서 각 일정 바로 위에 보여 줄 이동 안내 (일정 ID → 안내, 'end'는 숙소로 돌아가는 길) */
export function dayLegs(day: Day, prev: Day | undefined, view: View, groupFromDay: number): Map<string, Leg> {
  const out = new Map<string, Leg>()
  const { segments } = buildRoute(day, prev, view, groupFromDay)
  const timed = day.events.filter((e) => e.start && !(view === 'owner' && e.who === 'group'))
  timed.forEach((e, i) => {
    if (e.leg) {
      out.set(e.id, { icon: iconFor(e.leg), text: e.leg })
      return
    }
    if (e.kind === '이동' && e.move) return // 이동 일정은 블록 안에 수단을 적는다
    const before = timed[i - 1]
    const seg = segments.find((s) => s.to.key === e.id)
    if (!seg) return
    if (before?.kind === '식사' && !before.place) return // 가게를 아직 안 정한 식사 다음은 거리를 알 수 없다
    if (before?.kind === '이동' && (seg.mode === 'transit') && (!seg.label || (before.move && seg.label === moveText(before.move)))) return
    out.set(e.id, { icon: MODE_ICON[seg.mode], text: legText(seg, pathOf(seg)) })
  })
  const last = segments.at(-1)
  if (day.home) out.set('end', { icon: iconFor(day.home.by), text: moveText(day.home) })
  else if (last?.to.kind === 'end') out.set('end', { icon: MODE_ICON[last.mode], text: legText(last, pathOf(last)) })
  return out
}
