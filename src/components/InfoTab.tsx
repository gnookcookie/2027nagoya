import { Stores } from './Stores'
import { useEffect, useState, type ReactNode } from 'react'
import type { Day, Flight, Info, Member } from '../types'
import { FlightList } from './FlightCard'
import { groupFlights } from '../lib/flights'
import { directionsUrl, viewUrl } from '../lib/links'
import { copyText } from '../lib/copy'
import { IconMap, IconNav } from './Icons'

interface Props {
  info: Info
  flights: Flight[]
  members: Member[]
  me: string | null
  view: 'owner' | 'group'
  groupFromDay: number
  hotelFromDay: number
  day9?: Day
  toast: (msg: string) => void
}

const MEMO_KEY = 'trip.memo'
const isAddr = (s: string) => /^[^\s]{2,3}[都道府県]/.test(s)

export function InfoTab({ info, flights, members, me, view, groupFromDay, hotelFromDay, day9, toast }: Props) {
  const fromDay = view === 'group' ? groupFromDay : 1
  const hotels = info.hotels.filter((h) => h.fromDay >= (view === 'group' ? hotelFromDay : 1))
  const transports = info.transports.filter((t) => t.day >= fromDay && !(view === 'group' && t.title.includes('(본인)')))
  const airport = day9?.events.filter((e) => e.who === 'owner' && e.start && (view === 'owner' || (!!me && e.also?.includes(me))))

  const copy = async (text: string, label: string) => toast((await copyText(text)) ? `${label} 복사했어요` : '복사하지 못했어요')

  const myFlights = me ? flights.filter((f) => f.member === me) : []
  const md = (d: string) => `${Number(d.slice(5, 7))}/${Number(d.slice(8))}`
  const booked = hotels.filter((h) => !h.candidates).length

  /** 숙소·후보 한 줄: 이름 + 작은 버튼 셋 */
  const PlaceRow = ({ name, ja, note, target }: { name: string; ja?: string; note?: string; target: Parameters<typeof viewUrl>[0] }) => (
    <div className="prow">
      <div className="prow-text">
        <strong>{name}</strong>
        {ja && <span className="ja">{ja}</span>}
        {note && <span className="muted small">{note}</span>}
      </div>
      {ja && (
        <div className="prow-btns">
          <button onClick={() => copy(ja, isAddr(ja) ? '일본어 주소' : '일본어 이름')} aria-label={isAddr(ja) ? '주소 복사' : '이름 복사'}>복사</button>
          <a href={viewUrl(target)} target="_blank" rel="noreferrer" aria-label="지도에서 보기"><IconMap /></a>
          <a className="dark" href={directionsUrl(target)} target="_blank" rel="noreferrer" aria-label="길찾기"><IconNav /></a>
        </div>
      )}
    </div>
  )

  return (
    <div className="screen">
      <h1 className="tab-title">교통 · 숙소</h1>

      <Fold title="항공편" sum={myFlights.length ? `내 비행기 ${myFlights.map((f) => `${md(f.date)} ${f.code ?? ''}`).join(' · ')}` : `${groupFlights(flights).length}편`}>
        <FlightList groups={groupFlights(flights)} members={members} me={me} />
        <p className="muted small">편명을 누르면 실시간 운항 정보가 열려요. '예정'은 e티켓으로 확인하기 전 시각이에요.</p>
      </Fold>

      <Fold title="숙소" sum={`${hotels.length}곳 · ${booked === hotels.length ? '모두 예약 완료' : `예약 완료 ${booked}곳`}`}>
        {hotels.map((h) => (
          <article key={h.name} className="card hotel">
            <div className="card-top">
              <span className="pill">{h.dates} · {h.nights}</span>
              <span className="muted small">{h.area}</span>
            </div>
            {h.candidates ? (
              <>
                <span className="muted small">{h.note}</span>
                {h.candidates.map((c) => <PlaceRow key={c.name} name={c.name} ja={c.ja} note={c.note} target={c} />)}
              </>
            ) : (
              <PlaceRow name={h.name} ja={h.ja} note={h.note} target={h} />
            )}
            {h.stores && <Stores title="근처 편의점·마트" stores={h.stores} />}
          </article>
        ))}
        <p className="muted small">'복사'한 일본어 이름·주소는 택시 기사님께 보여 주거나 붙여 넣기용이에요.</p>
      </Fold>

      {airport && airport.length > 0 && (
        <Fold title="1/28 공항 가는 길" sum={`${airport[0].start} 출발 → ${airport.find((e) => /공항|센트레아/.test(e.place?.name ?? ''))?.start ?? ''} 공항`}>
          <ol className="route">
            {airport.map((e) => (
              <li key={e.id}>
                <b>{e.start}</b>
                <span>{e.title}{e.move?.duration ? ` · ${e.move.duration}` : ''}</span>
              </li>
            ))}
          </ol>
        </Fold>
      )}

      <Fold title="교통편" sum={`${transports.length}구간`}>
        {transports.map((t, i) => (
          <article key={i} className="card row-card">
            <span className="daychip">{t.day - fromDay + 1}일차</span>
            <div>
              <strong>{t.title}</strong>
              <p className="muted small">{t.detail}</p>
              {t.tips?.map((x) => <p key={x} className="muted small">· {x}</p>)}
            </div>
          </article>
        ))}
      </Fold>

      <Fold title="특급 히다" sum={info.train.period}>
        <article className="card">
          <strong className="card-title">{info.train.period}</strong>
          <ul className="check">
            {info.train.checklist.map((c) => <li key={c}>{c}</li>)}
          </ul>
          {info.train.tips.map((t) => <p key={t} className="muted small">· {t}</p>)}
        </article>
      </Fold>

      <Fold title="면세 환급" sum="세금 포함 결제 → 출국 때 세관 확인 후 환급">
        <article className="card">
          <ul className="plain">
            {info.taxRefund.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </article>
      </Fold>

      <Fold title="바로가기" sum={info.links.map((l) => l.label).join(' · ')}>
        {info.links.map((l) => (
          <a key={l.url} className="card link-card" href={l.url} target="_blank" rel="noreferrer">
            <strong>{l.label}</strong>
            {l.note && <span className="muted small">{l.note}</span>}
          </a>
        ))}
      </Fold>

      <Memo toast={toast} />
    </div>
  )
}

/** 접었다 펴는 구역: 접혀 있을 때도 한 줄 요약이 보인다 */
function Fold({ title, sum, children }: { title: string; sum?: string; children: ReactNode }) {
  return (
    <details className="sec fold">
      <summary>
        <h2>{title}</h2>
        {sum && <span className="fold-sum">{sum}</span>}
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  )
}

/** 예약번호 등 개인 메모: 이 폰에만 저장되고 어디에도 보내지 않는다 */
function Memo({ toast }: { toast: (m: string) => void }) {
  const [text, setText] = useState(() => {
    try {
      return localStorage.getItem(MEMO_KEY) ?? ''
    } catch {
      return ''
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(MEMO_KEY, text)
    } catch {
      /* 저장 못 해도 화면엔 남음 */
    }
  }, [text])

  const backup = () => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = '나고야여행-메모.txt'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <details className="sec fold">
      <summary>
        <h2>내 메모 · 예약번호</h2>
        <span className="fold-sum">{text.trim() ? `${text.trim().split('\n').length}줄 · 이 폰에만 저장` : '비어 있음 · 이 폰에만 저장'}</span>
      </summary>
      <article className="card fold-body">
        <label className="muted small" htmlFor="memo">이 폰에만 저장돼요. 일행에게도, 서버에도 보내지 않아요.</label>
        <textarea
          id="memo"
          className="memo"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={'예) 히다 좌석 번호, 숙소 체크인 시간, 항공편\n신칸센 좌석 등'}
          rows={6}
        />
        <div className="btn-row">
          <button className="btn small" onClick={async () => toast((await copyText(text)) ? '메모 복사했어요' : '복사하지 못했어요')}>전체 복사</button>
          <button className="btn small" onClick={backup}>백업 파일 저장</button>
        </div>
      </article>
    </details>
  )
}
