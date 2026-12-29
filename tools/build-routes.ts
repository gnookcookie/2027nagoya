/**
 * 걷기·차 구간의 실제 길 모양을 미리 받아 src/data/routes.json에 저장한다.
 * 일정이 바뀌면 `npm run routes`를 다시 실행.
 * (대중교통 구간은 선로 모양을 받을 수 없어 앱에서 곡선으로 그린다)
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { buildRoute, osrmUrl, type Segment } from '../src/lib/route'
import { firstDay, visibleDays } from '../src/lib/view'
import type { Trip } from '../src/types'

const trip = JSON.parse(readFileSync('src/data/trip.json', 'utf8')) as Trip
const OUT = 'src/data/routes.json'
const old: Record<string, [number, number][]> = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {}

const segs = new Map<string, Segment>()
for (const m of trip.members) {
  const view = m.id === 'me' ? 'owner' : 'group'
  const from = view === 'owner' ? 1 : firstDay(trip, m.id)
  const days = visibleDays(trip, m.id)
  for (const day of days) {
    const prev = trip.days.find((d) => d.day === day.day - 1)
    for (const s of buildRoute(day, prev, view, from).segments) {
      if (s.mode !== 'transit') segs.set(s.key, s)
    }
  }
}

const out: Record<string, [number, number][]> = {}
for (const [key, s] of segs) {
  if (old[key]) { out[key] = old[key]; continue }
  const res = await fetch(osrmUrl(s), { headers: { 'User-Agent': '2027nagoya-trip-app (personal)' } })
  const j = (await res.json()) as { code: string; routes?: { geometry: { coordinates: [number, number][] } }[] }
  if (j.code === 'Ok' && j.routes?.[0]) {
    out[key] = j.routes[0].geometry.coordinates.map(([x, y]) => [+x.toFixed(5), +y.toFixed(5)])
    console.log('ok  ', key, out[key].length)
  } else console.log('fail', key, j.code)
  await new Promise((r) => setTimeout(r, 1100)) // 무료 서버 예의
}
writeFileSync(OUT, JSON.stringify(out) + '\n')
console.log(`${Object.keys(out).length}/${segs.size} 구간 저장`)
