import { Suspense, lazy, useCallback, useMemo, useRef, useState } from 'react'
import tripData from './data/trip.json'
import infoData from './data/info.json'
import flightData from './data/flights.json'
import type { Flight, Info, Trip, TripEvent } from './types'
import { getNow } from './lib/time'
import { firstDay, viewOf, visibleDays } from './lib/view'
import { Schedule } from './components/Schedule'
import { PlaceSheet } from './components/PlaceSheet'
import { TabBar, type Tab } from './components/TabBar'
import { InfoTab } from './components/InfoTab'
import { MoneyTab } from './components/MoneyTab'

const trip = tripData as Trip
const info = infoData as Info
const allFlights = flightData.flights as Flight[]
// 지도 라이브러리는 크기가 커서 지도 탭을 열 때 불러온다
const MapView = lazy(() => import('./components/MapView').then((m) => ({ default: m.MapView })))

const ME_KEY = 'trip.me'

export default function App() {
  const now = useMemo(getNow, [])
  // '나는 누구'에서 진욱을 고른 폰은 본인 화면(9일 전체), 나머지는 일행 화면(5일차부터)
  const [me, setMe] = useState<string | null>(() => {
    try {
      // 예전 열쇠 방식으로 본인 화면이던 폰은 진욱으로 이어서
      return localStorage.getItem(ME_KEY) ?? (localStorage.getItem('trip.owner') === '1' ? 'me' : null)
    } catch {
      return null
    }
  })
  const view = viewOf(me)
  const days = useMemo(() => visibleDays(trip, me), [me])
  const fromDay = firstDay(trip, me)
  // 일행 화면에서는 합류 이후 날짜의 항공편만
  const flights = useMemo(() => (view === 'group' ? allFlights.filter((f) => days.some((d) => d.date === f.date)) : allFlights), [view, days])

  const initialDay = days.find((d) => d.date === now.date)?.day ?? days[0].day
  const [dayNo, setDayNo] = useState(initialDay)
  const [tab, setTab] = useState<Tab>('schedule')
  const [sheet, setSheet] = useState<TripEvent | null>(null)
  const [focusId, setFocusId] = useState<string | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const day = days.find((d) => d.day === dayNo) ?? days[0]

  const toast = useCallback((m: string) => {
    setMsg(m)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMsg(null), 2400)
  }, [])
  const pickMe = (id: string | null) => {
    setMe(id)
    try {
      if (id) localStorage.setItem(ME_KEY, id)
      else localStorage.removeItem(ME_KEY)
      localStorage.removeItem('trip.owner')
    } catch {
      /* 무시 */
    }
  }
  const onFocus = useCallback((id: string) => setFocusId(id), [])
  const showOnMap = (e: TripEvent) => {
    setSheet(null)
    setFocusId(e.id)
    setTab('map')
  }

  return (
    <div className="app">
      <main className={`main ${tab === 'map' ? 'full' : tab === 'money' ? 'money' : ''}`}>
        {tab === 'schedule' && (
          <Schedule days={days} day={day} now={now} view={view} flights={flights} members={trip.members} me={me} onPickDay={setDayNo} onOpen={setSheet} groupFromDay={fromDay} hotels={info.hotels} />
        )}
        {tab === 'map' && (
          <Suspense fallback={<div className="map-loading">지도 불러오는 중…</div>}>
            <MapView day={day} days={days} onPickDay={setDayNo} prev={trip.days.find((d) => d.day === day.day - 1)} view={view} groupFromDay={fromDay} focusId={focusId} onOpen={setSheet} onFocus={onFocus} />
          </Suspense>
        )}
        {tab === 'money' && <MoneyTab members={trip.members} flights={allFlights} me={me} onPickMe={pickMe} toast={toast} />}
        {tab === 'info' && (
          <InfoTab info={info} flights={flights} members={trip.members} me={me} view={view} groupFromDay={trip.groupFromDay} hotelFromDay={fromDay} day9={trip.days.find((d) => d.day === 9)} toast={toast} />
        )}
      </main>
      <TabBar tab={tab} onChange={setTab} />
      <PlaceSheet event={sheet} onClose={() => setSheet(null)} onShowOnMap={tab === 'schedule' ? showOnMap : undefined} />
      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  )
}
