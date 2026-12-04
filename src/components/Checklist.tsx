import type { Member } from '../types'
import type { Check } from '../lib/sheet'
import items from '../data/checklist.json'

interface Item {
  id: string
  title: string
  note?: string
  url?: string
  optional?: boolean
}

const ITEMS = items as Item[]
const REQUIRED = ITEMS.filter((i) => !i.optional)

interface Props {
  members: Member[]
  me: string | null
  checks: Check[]
  shared: boolean
  busy: boolean
  open: boolean
  onToggle: (item: string, done: boolean) => void
}

export function Checklist({ members, me, checks, shared, busy, open, onToggle }: Props) {
  const has = (m: string, i: string) => checks.some((c) => c.member === m && c.item === i)
  const doneOf = (m: string) => REQUIRED.filter((i) => has(m, i.id)).length

  return (
    <details className="sec checklist" open={open}>
      <summary>
        <h2>출발 전 체크리스트 {me && <span className="muted small">{doneOf(me)}/{REQUIRED.length}</span>}</h2>
      </summary>

      <div className="chk-people">
        {members.map((m) => {
          const n = doneOf(m.id)
          const all = n === REQUIRED.length
          return (
            <span key={m.id} className={`chk-person ${all ? 'done' : ''} ${m.id === me ? 'me' : ''}`}>
              <span>{m.name}</span>
              <b>{all ? '✓' : `${n}/${REQUIRED.length}`}</b>
            </span>
          )
        })}
      </div>

      {!me && <p className="muted small">맨 위에서 나를 고르면 체크할 수 있어요.</p>}

      {me && (
        <ul className="chk-list">
          {ITEMS.map((i) => {
            const on = has(me, i.id)
            return (
              <li key={i.id} className={on ? 'on' : ''}>
                <button className="chk-box" aria-pressed={on} disabled={busy} onClick={() => onToggle(i.id, !on)}>
                  <span className="chk-mark" aria-hidden="true">{on ? '✓' : ''}</span>
                  <span className="chk-text">
                    <strong>{i.title}{i.optional && <em> 선택</em>}</strong>
                    {i.note && <span>{i.note}</span>}
                  </span>
                </button>
                {i.url && <a className="chk-link" href={i.url} target="_blank" rel="noreferrer">열기</a>}
              </li>
            )
          })}
        </ul>
      )}
      <p className="muted small">
        {shared ? '체크하면 일행 모두에게 보여요.' : '지금은 이 폰에만 저장돼요. 시트를 업데이트하면 일행과 공유돼요.'}
      </p>
    </details>
  )
}
