import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Flight, Member } from '../types'
import {
  addExpense, arrive, balances, cachedLedger, deleteExpense, isShared, loadLedger, localChecks, setCheck, settle, unarrive, yen,
  type Expense, type Ledger,
} from '../lib/sheet'
import { shareText } from '../lib/copy'
import { IconClose } from './Icons'
import { Checklist } from './Checklist'
import { getNow } from '../lib/time'

interface Props {
  members: Member[]
  flights: Flight[]
  me: string | null
  onPickMe: (id: string | null) => void
  toast: (msg: string) => void
}

export function MoneyTab({ members, flights, me, onPickMe, toast }: Props) {
  const [ledger, setLedger] = useState<Ledger>(cachedLedger)
  const [syncing, setSyncing] = useState(false)
  const [syncedAt, setSyncedAt] = useState<Date | null>(null)
  const [adding, setAdding] = useState(false)
  const name = (id: string) => members.find((m) => m.id === id)?.name ?? id
  const arrLabel = (id: string) => {
    const f = flights.find((x) => x.member === id && x.dir === 'out')
    if (!f) return '대기'
    return `${Number(f.date.slice(5, 7))}/${Number(f.date.slice(8))} ${f.arr ?? f.slot ?? ''} 도착`
  }

  const refresh = useCallback(async () => {
    setSyncing(true)
    try {
      setLedger(await loadLedger())
      setSyncedAt(new Date())
    } catch {
      toast('시트에 연결하지 못했어요. 마지막 내용을 보여 줘요')
    } finally {
      setSyncing(false)
    }
  }, [toast])

  // 탭을 열 때와, 열려 있는 동안 30초마다 새로고침
  useEffect(() => {
    refresh()
    if (!isShared()) return
    const t = setInterval(() => document.visibilityState === 'visible' && refresh(), 30000)
    return () => clearInterval(t)
  }, [refresh])

  const run = async (p: Promise<Ledger>, ok: string) => {
    setSyncing(true)
    try {
      setLedger(await p)
      setSyncedAt(new Date())
      toast(ok)
    } catch {
      toast('저장하지 못했어요. 인터넷 연결을 확인해 주세요')
    } finally {
      setSyncing(false)
    }
  }

  const ids = members.map((m) => m.id)
  const bal = useMemo(() => balances(ledger.expenses, ids), [ledger.expenses, ids.join()])
  const transfers = useMemo(() => settle(bal), [bal])
  const total = ledger.expenses.reduce((s, e) => s + e.amount, 0)
  const arrivedMe = me ? ledger.arrivals.find((a) => a.member === me) : undefined
  const arrivedCount = members.filter((m) => ledger.arrivals.some((a) => a.member === m.id)).length

  // 시트가 체크리스트를 지원하면 공유, 아니면 이 폰에만
  const checksShared = isShared() && Array.isArray(ledger.checks)
  const checks = ledger.checks ?? localChecks()
  // 첫 일행 입국일(1/24) 전에는 펼쳐 두고, 여행이 시작되면 접어 둔다
  const beforeTrip = getNow().date < '2027-01-24'
  const onToggleCheck = (item: string, done: boolean) => me && run(setCheck(me, item, done), done ? '체크했어요' : '체크를 풀었어요')

  const onArrive = async () => {
    if (!me) return
    await run(arrive(me), '입국 완료로 표시했어요')
    tellGroup()
  }
  const tellGroup = async () => {
    const r = await shareText(`${name(me!)} 일본 입국 완료! 🛬`)
    if (r === 'copied') toast('알림 문구를 복사했어요. 단톡방에 붙여 넣어 주세요')
  }

  return (
    <div className="screen">
      <h1 className="tab-title">정산 · 입국</h1>
      <p className="sync muted small">
        {isShared() ? (syncing ? '구글 시트와 맞추는 중…' : syncedAt ? `구글 시트 연결됨 · ${syncedAt.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })} 기준` : '구글 시트 연결됨') : '구글 시트 연결 전 · 지금은 이 폰에만 저장돼요'}
        {isShared() && <button className="link-btn inline" onClick={refresh} disabled={syncing}>새로고침</button>}
      </p>

      <section className={`whobar ${me ? '' : 'need'}`}>
        <span className="whobar-label">{me ? '나' : '나는 누구?'}</span>
        <div className="whobar-picks" role="radiogroup" aria-label="나는 누구인가요">
          {members.map((m) => (
            <button
              key={m.id}
              role="radio"
              aria-checked={m.id === me}
              className={m.id === me ? 'on' : ''}
              onClick={() => {
                if (m.id === me) return
                if (me && !window.confirm(`${m.name}(으)로 바꿀까요?`)) return
                onPickMe(m.id)
              }}
            >
              {m.name}
            </button>
          ))}
        </div>
      </section>
      {!me && <p className="muted small">한 번만 고르면 이 폰에 기억돼요.</p>}

      <Checklist members={members} me={me} checks={checks} shared={checksShared} busy={syncing} open={beforeTrip} onToggle={onToggleCheck} />

      <section className="sec">
        <h2>입국 현황 <span className="muted small">{arrivedCount}/{members.length}</span></h2>
        <div className="arrivals">
          {members.map((m) => {
            const a = ledger.arrivals.find((x) => x.member === m.id)
            return (
              <div key={m.id} className={`arr ${a ? 'done' : ''} ${m.id === me ? 'me' : ''}`}>
                <span className="arr-dot" aria-hidden="true">{a ? '✓' : ''}</span>
                <strong>{m.name}</strong>
                <span className="small">{a ? new Date(a.at).toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : arrLabel(m.id)}</span>
              </div>
            )
          })}
        </div>
        {me && !arrivedMe && <button className="btn big accent" onClick={onArrive} disabled={syncing}>입국 심사 끝! 입국 완료</button>}
        {me && arrivedMe && (
          <div className="btn-row">
            <button className="btn small" onClick={tellGroup}>단톡방에 알리기</button>
            <button className="btn small" onClick={() => run(unarrive(me), '입국 표시를 취소했어요')}>잘못 눌렀어요</button>
          </div>
        )}
      </section>

      <section className="sec">
        <h2>함께 쓴 돈</h2>
        <div className="bento">
          <div className="tile tile-now">
            <span className="tile-label">총 지출</span>
            <strong className="big">{yen(total)}</strong>
            <span>{ledger.expenses.length}건</span>
          </div>
          <div className="tile tile-meet">
            <span className="tile-label">내 정산</span>
            <strong className="big">{me ? (bal[me] >= 0 ? '+' : '−') + yen(Math.abs(bal[me] ?? 0)) : '-'}</strong>
            <span>{me ? (bal[me] >= 0.5 ? '받을 돈' : bal[me] <= -0.5 ? '보낼 돈' : '정산 끝') : '나를 먼저 골라 주세요'}</span>
          </div>
        </div>

        {transfers.length > 0 && (
          <article className="card">
            <strong className="card-title">이렇게 보내면 끝나요</strong>
            <ul className="transfers">
              {transfers.map((t, i) => (
                <li key={i} className={t.from === me || t.to === me ? 'mine' : ''}>
                  <span>{name(t.from)} → {name(t.to)}</span>
                  <b>{yen(t.amount)}</b>
                </li>
              ))}
            </ul>
            <p className="muted small">엔화 기준이에요. 원화 금액은 카드 명세서로 맞춰 주세요.</p>
          </article>
        )}

        <div className="expenses">
          {ledger.expenses.length === 0 && <p className="muted small empty-line">아직 기록이 없어요. 히다 기차표처럼 미리 낸 돈도 적어 두면 같이 정산돼요.</p>}
          {[...ledger.expenses].reverse().map((e) => (
            <article key={e.id} className="card exp">
              <div className="exp-main">
                <strong>{e.title}</strong>
                <span className="muted small">
                  {name(e.payer)} 냄 · {e.participants.length === members.length ? '모두' : e.participants.map(name).join(', ')} · 1인 {yen(e.amount / Math.max(1, e.participants.length))}
                </span>
              </div>
              <b className="exp-amt">{yen(e.amount)}</b>
              <button
                className="icon-btn ghost"
                aria-label={`${e.title} 삭제`}
                onClick={() => {
                  if (confirm(`'${e.title}' 기록을 지울까요?`)) run(deleteExpense(e.id), '지웠어요')
                }}
              >
                <IconClose />
              </button>
            </article>
          ))}
        </div>
      </section>

      <button className="fab" onClick={() => setAdding(true)} aria-label="지출 추가">＋ 지출 추가</button>
      {adding && (
        <AddExpense
          members={members}
          me={me}
          onClose={() => setAdding(false)}
          onSave={(e) => {
            setAdding(false)
            run(addExpense(e), '기록했어요')
          }}
        />
      )}
    </div>
  )
}

function AddExpense({ members, me, onClose, onSave }: { members: Member[]; me: string | null; onClose: () => void; onSave: (e: Expense) => void }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [payer, setPayer] = useState(me ?? members[0].id)
  const [parts, setParts] = useState<string[]>(members.map((m) => m.id))
  const amt = Number(amount.replace(/[^\d]/g, ''))
  const ok = title.trim() && amt > 0 && parts.length > 0

  const toggle = (id: string) => setParts((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  return (
    <div className="sheet-wrap open">
      <div className="sheet-backdrop" onClick={onClose} />
      <section className="sheet form-sheet" role="dialog" aria-modal="true" aria-label="지출 추가">
        <div className="sheet-handle"><span /></div>
        <div className="form">
          <div className="form-head">
            <h2>지출 추가</h2>
            <button className="icon-btn" onClick={onClose} aria-label="닫기"><IconClose /></button>
          </div>
          <label className="field">
            <span>무엇에 썼나요</span>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="예) 라무치 저녁, 기차표, 고속버스" />
          </label>
          <label className="field">
            <span>금액 (엔)</span>
            <input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="numeric" placeholder="예) 6800" />
          </label>
          <div className="field">
            <span>낸 사람</span>
            <div className="chips-pick">
              {members.map((m) => (
                <button key={m.id} className={`pick ${payer === m.id ? 'on' : ''}`} onClick={() => setPayer(m.id)} aria-pressed={payer === m.id}>{m.name}</button>
              ))}
            </div>
          </div>
          <div className="field">
            <span>함께한 사람 <em className="muted">{parts.length}명{amt > 0 && parts.length ? ` · 1인 ¥${Math.round(amt / parts.length).toLocaleString('ko-KR')}` : ''}</em></span>
            <div className="chips-pick">
              {members.map((m) => (
                <button key={m.id} className={`pick ${parts.includes(m.id) ? 'on' : ''}`} onClick={() => toggle(m.id)} aria-pressed={parts.includes(m.id)}>{m.name}</button>
              ))}
            </div>
          </div>
          <button
            className="btn big accent"
            disabled={!ok}
            onClick={() =>
              onSave({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, title: title.trim(), amount: amt, payer, participants: parts, at: new Date().toISOString(), by: me ?? undefined })
            }
          >
            저장
          </button>
        </div>
      </section>
    </div>
  )
}
