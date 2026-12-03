import { Suspense, lazy, useCallback, useMemo, useState } from 'react'
import tripData from './data/trip.json'
import type { Trip, TripEvent } from './types'
import { getNow } from './lib/time'
import { Schedule } from './components/Schedule'
import { PlaceSheet } from './components/PlaceSheet'
import { TabBar, type Tab } from './components/TabBar'

const trip = tripData as Trip
// 지도 라이브러리는 크기가 커서 지도 탭을 열 때 불러온다
const MapView = lazy(() => import('./components/MapView').then((m) => ({ default: m.MapView })))

export default function App() {
  const now = useMemo(getNow, [])
  // ?view=group 이면 일행 화면(합류일부터만 보임)
  const isGroup = new URLSearchParams(location.search).get('view') === 'group'
  const days = useMemo(
    () => (isGroup ? trip.days.filter((d) => d.day >= trip.groupFromDay) : trip.days),
    [isGroup],
  )

  const initialDay = days.find((d) => d.date === now.date)?.day ?? days.find((d) => d.events.length)?.day ?? days[0].day
  const [dayNo, setDayNo] = useState(initialDay)
  const [tab, setTab] = useState<Tab>('schedule')
  const [sheet, setSheet] = useState<TripEvent | null>(null)
  const [focusId, setFocusId] = useState<string | null>(null)
  const day = days.find((d) => d.day === dayNo) ?? days[0]

  const onFocus = useCallback((id: string) => setFocusId(id), [])
  const showOnMap = (e: TripEvent) => {
    setSheet(null)
    setFocusId(e.id)
    setTab('map')
  }

  return (
    <div className="app">
      <main className={`main ${tab === 'map' ? 'full' : ''}`}>
        {tab === 'schedule' && (
          <Schedule days={days} day={day} now={now} onPickDay={setDayNo} onOpen={setSheet} />
        )}
        {tab === 'map' && (
          <Suspense fallback={<div className="map-loading">지도 불러오는 중…</div>}>
            <MapView day={day} focusId={focusId} onOpen={setSheet} onFocus={onFocus} />
          </Suspense>
        )}
        {tab === 'money' && <Soon title="정산" text="지출마다 함께한 사람을 골라 나누는 장부가 여기에 들어가요. 구글 시트와 연결하는 단계에서 만들어요." />}
        {tab === 'info' && <Soon title="교통·숙소" text="숙소 주소 복사, 버스 탑승 위치, 9일차 공항 가는 시간표가 여기에 들어가요." />}
      </main>
      <TabBar tab={tab} onChange={setTab} />
      <PlaceSheet event={sheet} onClose={() => setSheet(null)} onShowOnMap={tab === 'schedule' ? showOnMap : undefined} />
      {isGroup && <span className="view-flag">일행 화면</span>}
    </div>
  )
}

function Soon({ title, text }: { title: string; text: string }) {
  return (
    <div className="screen">
      <h1 className="soon-title">{title}</h1>
      <div className="soon">{text}</div>
    </div>
  )
}
