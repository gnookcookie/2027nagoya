import type { Flight, Member } from '../types'

const statusUrl = (f: Flight) => `https://www.google.com/search?q=${encodeURIComponent(`${f.code} 항공편`)}`

/** 항공편 한 장. 편명이 있으면 누르면 구글 실시간 운항 정보로 */
export function FlightCard({ f, members, compact }: { f: Flight; members: Member[]; compact?: boolean }) {
  const name = members.find((m) => m.id === f.member)?.name ?? f.member
  const md = `${Number(f.date.slice(5, 7))}/${Number(f.date.slice(8))}`
  const body = (
    <>
      <div className="fl-top">
        <span className="fl-who">{name} · {f.dir === 'out' ? '가는 편' : '오는 편'}</span>
        {!f.confirmed && <span className="fl-tag">{f.guess ? '추정' : '예정'}</span>}
      </div>
      <div className="fl-main">
        <div className="fl-end">
          <b>{f.dep ?? f.slot ?? '--:--'}</b>
          <span>{f.from}</span>
        </div>
        <div className="fl-mid">
          <span>{f.code ?? '편명 미정'}</span>
          <i aria-hidden="true" />
          <span>{md}</span>
        </div>
        <div className="fl-end right">
          <b>{f.arr ?? '--:--'}</b>
          <span>{f.to}</span>
        </div>
      </div>
      {!compact && f.airline && <span className="fl-air">{f.airline}{f.code ? ' · 누르면 실시간 운항 정보' : ''}</span>}
    </>
  )
  return f.code ? (
    <a className="flight" href={statusUrl(f)} target="_blank" rel="noreferrer">{body}</a>
  ) : (
    <div className="flight">{body}</div>
  )
}
