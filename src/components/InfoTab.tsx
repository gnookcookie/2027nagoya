import { useEffect, useState } from 'react'
import type { Day, Flight, Info, Member } from '../types'
import { FlightList } from './FlightCard'
import { groupFlights } from '../lib/flights'
import { directionsUrl, viewUrl } from '../lib/links'
import { copyText } from '../lib/copy'
import { unlockOwner } from '../lib/view'
import { IconMap, IconNav } from './Icons'

interface Props {
  info: Info
  flights: Flight[]
  members: Member[]
  me: string | null
  view: 'owner' | 'group'
  groupFromDay: number
  day9?: Day
  toast: (msg: string) => void
}

const MEMO_KEY = 'trip.memo'
const isAddr = (s: string) => /^[^\s]{2,3}[都道府県]/.test(s)

export function InfoTab({ info, flights, members, me, view, groupFromDay, day9, toast }: Props) {
  const fromDay = view === 'group' ? groupFromDay : 1
  const hotels = info.hotels.filter((h) => h.fromDay >= fromDay)
  const transports = info.transports.filter((t) => t.day >= fromDay && !(view === 'group' && t.title.includes('(본인)')))
  const airport = view === 'owner' ? day9?.events.filter((e) => e.who === 'owner' && e.start) : undefined

  const copy = async (text: string, label: string) => toast((await copyText(text)) ? `${label} 복사했어요` : '복사하지 못했어요')

  return (
    <div className="screen">
      <h1 className="tab-title">교통 · 숙소</h1>

      <section className="sec">
        <h2>항공편</h2>
        <FlightList groups={groupFlights(flights)} members={members} me={me} />
        <p className="muted small">편명을 누르면 실시간 운항 정보가 열려요. '예정'은 e티켓으로 확인하기 전 시각이에요.</p>
      </section>

      <section className="sec">
        <h2>숙소</h2>
        {hotels.map((h) => (
          <article key={h.name} className="card">
            <div className="card-top">
              <span className="pill">{h.dates} · {h.nights}</span>
              <span className="muted small">{h.area}</span>
            </div>
            <strong className="card-title">{h.name}</strong>
            {h.ja && <span className="ja">{h.ja}</span>}
            {h.note && <span className="muted small">{h.note}</span>}
            {h.candidates?.map((c) => (
              <div key={c.name} className="cand">
                <strong>{c.name}</strong>
                {c.ja && <span className="ja">{c.ja}</span>}
                {c.note && <span className="muted small">{c.note}</span>}
                {c.ja && (
                  <div className="btn-row three">
                    <button className="btn small" onClick={() => copy(c.ja!, '일본어 이름')}>이름 복사</button>
                    <a className="btn small" href={viewUrl(c)} target="_blank" rel="noreferrer"><IconMap /> 지도</a>
                    <a className="btn small dark" href={directionsUrl(c)} target="_blank" rel="noreferrer"><IconNav /> 길찾기</a>
                  </div>
                )}
              </div>
            ))}
            {h.ja && (
              <div className="btn-row three">
                <button className="btn small" onClick={() => copy(h.ja!, isAddr(h.ja!) ? '일본어 주소' : '일본어 이름')}>{isAddr(h.ja!) ? '주소 복사' : '이름 복사'}</button>
                <a className="btn small" href={viewUrl(h)} target="_blank" rel="noreferrer"><IconMap /> 지도</a>
                <a className="btn small dark" href={directionsUrl(h)} target="_blank" rel="noreferrer"><IconNav /> 길찾기</a>
              </div>
            )}
          </article>
        ))}
        <p className="muted small">일본어 이름·주소는 택시 기사님께 보여 주거나 붙여 넣기용이에요.</p>
      </section>

      {airport && airport.length > 0 && (
        <section className="sec">
          <h2>9일차 공항 가는 길 (본인)</h2>
          <ol className="route">
            {airport.map((e) => (
              <li key={e.id}>
                <b>{e.start}</b>
                <span>{e.title}{e.move?.duration ? ` · ${e.move.duration}` : ''}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="sec">
        <h2>교통편</h2>
        {transports.map((t, i) => (
          <article key={i} className="card row-card">
            <span className="daychip">{t.day}일</span>
            <div>
              <strong>{t.title}</strong>
              <p className="muted small">{t.detail}</p>
              {t.tips?.map((x) => <p key={x} className="muted small">· {x}</p>)}
            </div>
          </article>
        ))}
      </section>

      <section className="sec">
        <h2>렌터카</h2>
        <article className="card">
          <strong className="card-title">{info.rentcar.period}</strong>
          <ul className="check">
            {info.rentcar.checklist.map((c) => <li key={c}>{c}</li>)}
          </ul>
          {info.rentcar.tips.map((t) => <p key={t} className="muted small">· {t}</p>)}
        </article>
      </section>

      <section className="sec">
        <h2>면세 환급 (리펀드 방식)</h2>
        <article className="card">
          <ul className="plain">
            {info.taxRefund.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </article>
      </section>

      <section className="sec">
        <h2>바로가기</h2>
        {info.links.map((l) => (
          <a key={l.url} className="card link-card" href={l.url} target="_blank" rel="noreferrer">
            <strong>{l.label}</strong>
            {l.note && <span className="muted small">{l.note}</span>}
          </a>
        ))}
      </section>

      <Memo toast={toast} />
      {view === 'group' && (
        <button
          className="link-btn owner-unlock"
          onClick={() => {
            const k = window.prompt('본인 화면 열쇠를 입력하세요')
            if (k == null) return
            if (unlockOwner(k)) location.reload()
            else toast('열쇠가 맞지 않아요')
          }}
        >
          본인 화면으로 열기
        </button>
      )}
    </div>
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
    <section className="sec">
      <h2>내 메모 · 예약번호</h2>
      <article className="card">
        <label className="muted small" htmlFor="memo">이 폰에만 저장돼요. 일행에게도, 서버에도 보내지 않아요.</label>
        <textarea
          id="memo"
          className="memo"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={'예) 렌터카 예약번호, 숙소 체크인 시간, 항공편\n신칸센 좌석 등'}
          rows={6}
        />
        <div className="btn-row">
          <button className="btn small" onClick={async () => toast((await copyText(text)) ? '메모 복사했어요' : '복사하지 못했어요')}>전체 복사</button>
          <button className="btn small" onClick={backup}>백업 파일 저장</button>
        </div>
      </article>
    </section>
  )
}
