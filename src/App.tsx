import { Suspense, lazy, useCallback, useMemo, useRef, useState } from 'react'
import tripData from './data/trip.json'
import infoData from './data/info.json'
import flightData from './data/flights.json'
import type { Flight, Info, Trip, TripEvent } from './types'
import { getNow } from './lib/time'
import { readView, visibleDays } from './lib/view'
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
  const view = useMemo(readView, [])
  const days = useMemo(() => visibleDays(trip, view), [view])
  // 일행 화면에서는 합류 이후 날짜의 항공편만
  const flights = useMemo(() => (view === 'group' ? allFlights.filter((f) => days.some((d) => d.date === f.date)) : allFlights), [view, days])

  const initialDay = days.find((d) => d.date === now.date)?.day ?? days[0].day
  const [dayNo, setDayNo] = useState(initialDay)
  const [tab, setTab] = useState<Tab>('schedule')
  const [sheet, setSheet] = useState<TripEvent | null>(null)
  const [focusId, setFocusId] = useState<string | null>(null)
  const [me, setMe] = useState<string | null>(() => {
    try {
      return localStorage.getItem(ME_KEY) ?? (view === 'owner' ? 'me' : null)
    } catch {
      return view === 'owner' ? 'me' : null
    }
  })
  const [msg, setMsg] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const day = days.find((d) => d.day === dayNo) ?? days[0]

  const toast = useCallback((m: string) => {
    setMsg(m)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMsg(null), 2400)
  }, [])
  const pickMe = (id: string) => {
    setMe(id)
    try {
      localStorage.setItem(ME_KEY, id)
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
          <Schedule days={days} day={day} now={now} view={view} flights={flights} members={trip.members} me={me} onPickDay={setDayNo} onOpen={setSheet} />
        )}
        {tab === 'map' && (
          <Suspense fallback={<div className="map-loading">지도 불러오는 중…</div>}>
            <MapView day={day} prev={trip.days.find((d) => d.day === day.day - 1)} view={view} groupFromDay={trip.groupFromDay} focusId={focusId} onOpen={setSheet} onFocus={onFocus} />
          </Suspense>
        )}
        {tab === 'money' && <MoneyTab members={trip.members} flights={allFlights} me={me} onPickMe={pickMe} toast={toast} />}
        {tab === 'info' && (
          <InfoTab info={info} flights={flights} members={trip.members} me={me} view={view} groupFromDay={trip.groupFromDay} day9={trip.days.find((d) => d.day === 9)} toast={toast} />
        )}
      </main>
      <TabBar tab={tab} onChange={setTab} />
      <PlaceSheet event={sheet} onClose={() => setSheet(null)} onShowOnMap={tab === 'schedule' ? showOnMap : undefined} />
      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  )
}
