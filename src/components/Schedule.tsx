import type { Day, Flight, Hotel, Member, TripEvent } from '../types'
import { FlightCard } from './FlightCard'
import { groupFlights } from '../lib/flights'
import { KIND_COLOR } from '../lib/kind'
import { daysUntil, endOf, fmt, statusOf, toMin, type Now } from '../lib/time'
import { IconFlag } from './Icons'
import { photoFor } from '../lib/photos'
import { dayAnchors } from '../lib/route'
import { dayLegs, moveText, type Leg } from '../lib/leg'
import { directionsUrl } from '../lib/links'
import { Stores } from './Stores'

const PX_PER_HOUR = 60
const MIN_BLOCK = 44
const LEG_H = 26

interface Props {
  days: Day[]
  day: Day
  now: Now
  view: 'owner' | 'group'
  flights: Flight[]
  members: Member[]
  me: string | null
  onPickDay: (d: number) => void
  onOpen: (e: TripEvent) => void
  groupFromDay: number
  hotels: Hotel[]
}

export function Schedule({ days, day, now, view, flights, members, me, onPickDay, onOpen, groupFromDay, hotels }: Props) {
  const st = statusOf(day, now)
  const dday = daysUntil(now, days[0].date)
  const loose = day.events.filter((e) => !e.start)
  const timed = day.events.filter((e) => e.start)
  const anchor = dayAnchors(day, days.find((d) => d.day === day.day - 1), view, groupFromDay)
  const legs = dayLegs(day, days.find((d) => d.day === day.day - 1), view, groupFromDay)
  const stores = day.stay && hotels.find((h) => h.name === day.stay!.name)?.stores
  const cover = photoFor(`day-${day.day}`) ?? photoFor(day.cover)

  return (
    <div className="screen">
      <header className="sch-head">
        <div className="sch-daynum">
          <span className="sch-num">{day.label ?? day.day}</span>
          <span className="sch-unit">일차</span>
        </div>
        <div className="sch-meta">
          <strong>{Number(day.date.slice(5, 7))}월 {Number(day.date.slice(8))}일 {day.weekday}요일</strong>
          <span>{day.title}</span>
          <span className="seg">{day.segment}</span>
        </div>
      </header>

      <nav className="daytabs" aria-label="날짜 선택">
        {days.map((d) => (
          <button
            key={d.day}
            className={d.day === day.day ? 'on' : ''}
            onClick={() => onPickDay(d.day)}
            aria-pressed={d.day === day.day}
          >
            <b>{d.label ?? d.day}</b>
            <small>{Number(d.date.slice(5, 7))}/{Number(d.date.slice(8))}</small>
          </button>
        ))}
      </nav>

      {cover && (
        <figure className="cover">
          <img src={cover.src} alt={`${day.label ?? day.day}일차 ${day.title}`} />
        </figure>
      )}

      <section className="bento">
        <div className="tile tile-now">
          {st.current ? (
            <>
              <span className="tile-label">지금</span>
              <strong>{st.current.title}</strong>
              <span>{st.current.end}까지</span>
            </>
          ) : st.isToday && st.next ? (
            <>
              <span className="tile-label">다음 일정 · {st.next.start}</span>
              <strong>{st.next.title}</strong>
              <span>{Math.max(0, toMin(st.next.start!) - now.minutes)}분 뒤</span>
            </>
          ) : dday > 0 ? (
            <>
              <span className="tile-label">여행까지</span>
              <strong className="big">D-{dday}</strong>
              <span>{day.base} 거점</span>
            </>
          ) : (
            <>
              <span className="tile-label">이날 첫 일정</span>
              <strong>{st.next?.title ?? '자유 일정'}</strong>
              <span>{st.next?.start ?? ''}</span>
            </>
          )}
        </div>
        <div className="tile tile-meet">
          {day.segment === '단독' ? (
            <>
              <span className="tile-label">오늘 묵는 곳</span>
              <strong>{day.base}</strong>
              <span>혼자 다니는 날</span>
            </>
          ) : (
          <>
          <span className="tile-label">{st.nextMeetup && st.nextMeetup === st.current ? '지금 집합' : '다음 집합'}</span>
          {st.nextMeetup ? (
            <>
              <strong className="big">{st.nextMeetup.start}</strong>
              <span>{st.nextMeetup.place?.name ?? st.nextMeetup.title}</span>
            </>
          ) : (
            <>
              <strong>없음</strong>
              <span>각자 자유</span>
            </>
          )}
          </>
          )}
        </div>
      </section>

      {flights.some((f) => f.date === day.date) && (
        <section className="day-flights" aria-label="이날 항공편">
          {groupFlights(flights.filter((f) => f.date === day.date)).map((g) => (
            <FlightCard key={g.key} g={g} members={members} me={me} />
          ))}
        </section>
      )}

      {day.events.length === 0 ? (
        <p className="empty">이날은 아직 일정이 없어요.</p>
      ) : (
        <>
          {loose.length > 0 && (
            <div className="loose">
              {loose.map((e) => (
                <button key={e.id} className="loose-chip" onClick={() => onOpen(e)}>
                  <b>{e.slot}</b> {e.title}
                  {view === 'owner' && e.who === 'group' && <em className="who">일행</em>}
                </button>
              ))}
            </div>
          )}
          {anchor.start && <StayRow kind="start" stay={anchor.start} />}
          <TimeBlocks events={timed} now={st.isToday ? now : undefined} currentId={st.current?.id} legs={legs} onOpen={onOpen} />
          {anchor.end && legs.get('end') && <LegRow leg={legs.get('end')!} />}
          {anchor.end && <StayRow kind="end" stay={anchor.end} />}
          {stores && <Stores title={`${day.stay!.name} 근처`} stores={stores} />}
        </>
      )}
    </div>
  )
}

/** 일정 사이 이동 수단 */
function LegRow({ leg, top }: { leg: Leg; top?: number }) {
  return (
    <div className={`leg-row${top == null ? ' flow' : ''}`} style={top == null ? undefined : { top }}>
      <span aria-hidden="true">{leg.icon}</span>
      <span className="leg-text">{leg.text}</span>
    </div>
  )
}

/** 하루의 시작·끝 숙소 줄 */
function StayRow({ kind, stay }: { kind: 'start' | 'end'; stay: { name: string; lat: number; lng: number } }) {
  return (
    <div className={`stay-row ${kind}`}>
      <span className="stay-ico" aria-hidden="true">🏨</span>
      <div className="stay-text">
        <small>{kind === 'start' ? '숙소에서 출발' : '숙소로 돌아와 마무리'}</small>
        <strong>{stay.name}</strong>
      </div>
      {kind === 'end' && (
        <a className="stay-go" href={directionsUrl(stay)} target="_blank" rel="noreferrer">숙소 길찾기</a>
      )}
    </div>
  )
}

function TimeBlocks({ events, now, currentId, legs, onOpen }: { events: TripEvent[]; now?: Now; currentId?: string; legs: Map<string, Leg>; onOpen: (e: TripEvent) => void }) {
  if (events.length === 0) return null
  const startH = Math.floor(Math.min(...events.map((e) => toMin(e.start!))) / 60)
  const endH = Math.ceil(Math.max(...events.map(endOf)) / 60)
  const y = (min: number) => ((min - startH * 60) / 60) * PX_PER_HOUR
  const height = (endH - startH) * PX_PER_HOUR
  const hours = Array.from({ length: endH - startH + 1 }, (_, i) => startH + i)
  const nowY = now && now.minutes >= startH * 60 && now.minutes <= endH * 60 ? y(now.minutes) : null

  // 짧은 일정도 읽을 수 있게 최소 높이를 주고, 겹치면 아래로 살짝 밀어 낸다
  let bottom = -Infinity
  const layout = events.map((e) => {
    const leg = legs.get(e.id)
    const top = Math.max(y(toMin(e.start!)), leg && bottom === -Infinity ? LEG_H : bottom + 4 + (leg ? LEG_H : 0))
    const h = Math.max(y(endOf(e)) - top - 4, e.kind === '이동' && e.move ? 76 : MIN_BLOCK)
    bottom = top + h
    return { e, top, h, leg }
  })
  const total = Math.max(height, bottom + 8)

  return (
    <section className="tb" style={{ height: total }} aria-label="시간표">
      {hours.map((h) => (
        <div key={h} className="tb-hour" style={{ top: y(h * 60) }}>
          <span>{String(h).padStart(2, '0')}</span>
        </div>
      ))}
      {layout.map(({ e, top, leg }) => leg && <LegRow key={`leg-${e.id}`} leg={leg} top={top - LEG_H} />)}
      {layout.map(({ e, top, h }) => {
        const c = KIND_COLOR[e.kind]
        const dashed = e.mode === '자유' && !e.end
        const roomy = h >= 96
        return (
          <button
            key={e.id}
            className={`tb-block ${dashed ? 'dashed' : ''} ${h < (e.meetup && e.info?.pay?.cash ? 52 : 60) ? 'tight' : ''} ${e.id === currentId ? 'current' : ''}`}
            style={{ top, height: h, background: dashed ? 'transparent' : c.bg }}
            onClick={() => onOpen(e)}
          >
            <span className="tb-time" style={{ color: c.ink }}>
              {e.start}{e.end ? ` – ${e.end}` : '~'}
              {e.mode === '분산' && ' · 각자'}
              {e.meetup && (
                <span className="meet"><IconFlag size={12} /> 집합</span>
              )}
              {e.info?.pay?.cash && <span className="cash-tag">현금만</span>}
            </span>
            <strong className="tb-title">{e.title}</strong>
            {e.kind === '이동' && e.move && <span className="tb-sub tb-move">{moveText(e.move)}</span>}
            {roomy && e.info?.highlights && (
              <span className="tb-sub">{e.info.highlights.slice(0, 3).join(' · ')}</span>
            )}
            {roomy && !e.info?.highlights && e.info?.summary && <span className="tb-sub">{e.info.summary}</span>}
          </button>
        )
      })}
      {nowY !== null && (
        <div className="tb-now" style={{ top: nowY }} aria-label={`현재 시각 ${fmt(now!.minutes)}`}>
          <span />
        </div>
      )}
    </section>
  )
}
