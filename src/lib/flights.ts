import type { Flight } from '../types'

/** 같은 날 같은 편을 타는 사람은 한 줄로 묶는다 */
export interface FlightGroup extends Omit<Flight, 'member'> {
  members: string[]
  key: string
}

export function groupFlights(flights: Flight[]): FlightGroup[] {
  const map = new Map<string, FlightGroup>()
  for (const f of flights) {
    const key = `${f.date}|${f.code ?? `${f.member}-${f.dir}`}`
    const g = map.get(key)
    if (g) {
      g.members.push(f.member)
      g.confirmed = g.confirmed && f.confirmed
      g.guess = g.guess || f.guess
    } else {
      const { member, ...rest } = f
      map.set(key, { ...rest, members: [member], key })
    }
  }
  const t = (g: FlightGroup) => g.dep ?? (g.slot === '오전' ? '09:00' : g.slot === '오후' ? '15:00' : '12:00')
  return [...map.values()].sort((a, b) => (a.date + t(a)).localeCompare(b.date + t(b)))
}

export const statusUrl = (code: string) => `https://www.google.com/search?q=${encodeURIComponent(`${code} 항공편`)}`
