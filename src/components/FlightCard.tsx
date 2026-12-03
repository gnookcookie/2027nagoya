import type { Member } from '../types'
import { statusUrl, type FlightGroup } from '../lib/flights'

const names = (ids: string[], members: Member[]) => ids.map((id) => members.find((m) => m.id === id)?.name ?? id).join(' · ')

/** 일정 화면용 카드: 그날 항공편 하나(같은 편 탑승자 묶음) */
export function FlightCard({ g, members, me }: { g: FlightGroup; members: Member[]; me?: string | null }) {
  const mine = !!me && g.members.includes(me)
  const body = (
    <>
      <div className="fl-top">
        <span className="fl-who">{names(g.members, members)} · {g.dir === 'out' ? '도착' : '출발'}</span>
        {!g.confirmed && <span className="fl-tag">{g.guess ? '추정' : '예정'}</span>}
      </div>
      <div className="fl-main">
        <div className="fl-end">
          <b>{g.dep ?? g.slot ?? '--:--'}</b>
          <span>{g.from}</span>
        </div>
        <div className="fl-mid">
          <span>{g.code ?? '편명 미정'}</span>
          <i aria-hidden="true" />
          <span>{g.airline ?? ''}</span>
        </div>
        <div className="fl-end right">
          <b>{g.arr ?? '--:--'}</b>
          <span>{g.to}</span>
        </div>
      </div>
    </>
  )
  const cls = `flight${mine ? ' mine' : ''}`
  return g.code ? <a className={cls} href={statusUrl(g.code)} target="_blank" rel="noreferrer">{body}</a> : <div className={cls}>{body}</div>
}

const WD = ['일', '월', '화', '수', '목', '금', '토']

/** 교통·숙소 탭용: 날짜별로 묶은 항공편 목록 */
export function FlightList({ groups, members, me }: { groups: FlightGroup[]; members: Member[]; me?: string | null }) {
  const dates = [...new Set(groups.map((g) => g.date))]
  return (
    <div className="fl-list">
      {dates.map((d) => {
        const wd = WD[new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8))).getUTCDay()]
        return (
          <div key={d} className="fl-day">
            <div className="fl-date">
              <b>{Number(d.slice(5, 7))}/{Number(d.slice(8))}</b>
              <span>{wd}</span>
            </div>
            <div className="fl-rows">
              {groups.filter((g) => g.date === d).map((g) => {
                const mine = !!me && g.members.includes(me)
                const inner = (
                  <>
                    <div className="fl-row-top">
                      <span className="fl-code">{g.code ?? '편명 미정'}</span>
                      <span className="fl-time">{g.dep ?? g.slot ?? ''} → {g.arr ?? ''}</span>
                      {!g.confirmed && <span className="fl-tag">{g.guess ? '추정' : '예정'}</span>}
                    </div>
                    <span className="fl-route">{g.from} → {g.to}</span>
                    <div className="fl-names">
                      {g.members.map((id) => (
                        <span key={id} className={`fl-name${id === me ? ' me' : ''}`}>{names([id], members)}</span>
                      ))}
                    </div>
                  </>
                )
                const cls = `fl-row${mine ? ' mine' : ''}`
                return g.code ? (
                  <a key={g.key} className={cls} href={statusUrl(g.code)} target="_blank" rel="noreferrer" aria-label={`${g.code} 실시간 운항 정보`}>{inner}</a>
                ) : (
                  <div key={g.key} className={cls}>{inner}</div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
