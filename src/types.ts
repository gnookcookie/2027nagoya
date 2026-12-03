export type Kind = '식사' | '관광' | '이동' | '쇼핑' | '온천' | '숙소'
export type Mode = '함께' | '분산' | '자유'
export type Segment = '단독' | '합류' | '단체' | '단체·분산' | '개별 귀국'

export interface Place {
  name: string
  /** 구글 지도 검색에 쓰는 현지 이름 */
  ja?: string
  lat: number
  lng: number
  /** true면 좌표가 대략값이라 확인 필요 */
  approx?: boolean
}

export interface TripEvent {
  id: string
  /** 'HH:MM' (없으면 slot만 있는 느슨한 일정) */
  start?: string
  end?: string
  /** '아침', '야식'처럼 정확한 시각이 없는 시간대 */
  slot?: string
  title: string
  kind: Kind
  mode: Mode
  meetup?: boolean
  place?: Place
  /** 후보가 여러 곳일 때 */
  options?: string[]
  move?: { by: string; duration?: string }
  info?: {
    summary?: string
    highlights?: string[]
    tips?: string[]
    hours?: string
  }
}

export interface Day {
  day: number
  date: string // 'YYYY-MM-DD'
  weekday: string
  segment: Segment
  title: string
  base: string
  events: TripEvent[]
}

export interface Trip {
  title: string
  /** 이 일차부터 일행 화면에 보인다 */
  groupFromDay: number
  days: Day[]
}
