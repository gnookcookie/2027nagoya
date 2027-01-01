export type Kind = '식사' | '관광' | '이동' | '쇼핑' | '온천' | '숙소'
export type Mode = '함께' | '분산' | '자유'
export type Segment = '단독' | '합류' | '단체' | '단체·분산' | '개별 귀국'

export interface Place {
  name: string
  /** 구글 지도 검색·길찾기에 쓰는 현지 이름 */
  ja?: string
  /** 좌표가 있으면 동선 지도에 핀이 찍힌다 */
  lat?: number
  lng?: number
  /** true면 좌표가 대략값 */
  approx?: boolean
  /** 구글 장소 ID: 있으면 검색 목록 없이 그 장소가 바로 열림 */
  pid?: string
  /** 특정 가게가 아닌 항목: 주변 검색으로 열기 */
  near?: boolean
}

/** 결제 수단. cash가 켜져 있으면 현금만 받는 곳 */
export interface Pay {
  cash?: boolean
  text: string
}

/** 후보 가게·장소 */
export interface Option {
  name: string
  ja?: string
  note?: string
  pid?: string
  near?: boolean
  pay?: Pay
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
  /** 'owner'면 본인 화면에만, 'group'이면 일행 일정(본인 화면에선 '일행' 표시) */
  who?: 'owner' | 'group'
  /** 합류일 전에 이 일정부터 함께하는 사람 (먼저 오는 사람 화면에만 추가로 보인다) */
  early?: string[]
  /** 이 사람 화면에는 보이지 않는다 (이미 다른 날 온 사람의 입국 등) */
  skip?: string[]
  /** who가 owner인 일정을 진욱과 함께하는 사람 */
  also?: string[]
  place?: Place
  options?: Option[]
  move?: { by: string; duration?: string }
  /** 일정표에 보일 이동 안내를 직접 적을 때 (가게가 정해지지 않았거나 자동 계산이 안 맞는 곳) */
  leg?: string
  info?: {
    summary?: string
    highlights?: string[]
    tips?: string[]
    hours?: string
    pay?: Pay
  }
}

export interface Day {
  day: number
  /** 화면에 보이는 일차 (일행 화면은 합류일이 1일차) */
  label?: number
  date: string // 'YYYY-MM-DD'
  weekday: string
  segment: Segment
  title: string
  base: string
  /** 먼저 오는 사람 화면에서 쓸 제목·대표 사진 */
  early?: { title: string; cover?: string }
  /** 날짜 대표 사진으로 쓸 일정 ID */
  cover?: string
  /** 그날 밤 묵는 곳: 지도 동선의 도착점, 다음 날의 출발점 */
  stay?: { name: string; lat: number; lng: number }
  /** 마지막 일정에서 숙소로 돌아가는 방법 */
  home?: { by: string; duration?: string }
  events: TripEvent[]
}

export interface Member {
  id: string
  name: string
}

export interface Trip {
  title: string
  /** 이 일차부터 일행 화면에 보인다 */
  groupFromDay: number
  members: Member[]
  days: Day[]
}

/** 숙소 근처 편의점·마트 */
export interface Store {
  type: '편의점' | '마트'
  name: string
  ja?: string
  hours: string
  walk: string
  pid?: string
}

export interface Hotel {
  stores?: Store[]
  dates: string
  nights: string
  name: string
  ja?: string
  area: string
  fromDay: number
  note?: string
  pid?: string
  candidates?: { name: string; ja?: string; note?: string; pid?: string }[]
}

export interface Transport {
  day: number
  title: string
  detail: string
  tips?: string[]
}

export interface Info {
  hotels: Hotel[]
  transports: Transport[]
  train: { period: string; checklist: string[]; tips: string[] }
  taxRefund: string[]
  links: { label: string; url: string; note?: string }[]
}

export interface Flight {
  member: string
  dir: 'out' | 'back'
  date: string
  airline?: string
  code?: string
  from: string
  to: string
  dep?: string
  arr?: string
  /** 시각을 모를 때 '오전'·'오후' */
  slot?: string
  /** e티켓으로 확인했으면 true */
  confirmed: boolean
}
