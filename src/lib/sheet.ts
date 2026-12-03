/**
 * 정산·입국 기록 저장소.
 * VITE_SHEET_URL(구글 Apps Script 웹 앱 주소)이 있으면 구글 시트에 함께 저장하고,
 * 없으면 이 폰에만 저장한다.
 */
export interface Expense {
  id: string
  title: string
  amount: number // 엔
  payer: string // member id
  participants: string[] // member ids
  at: string // ISO
  by?: string
}

export interface Arrival {
  member: string
  at: string
}

export interface Ledger {
  expenses: Expense[]
  arrivals: Arrival[]
}

const URL_ = (import.meta.env.VITE_SHEET_URL as string | undefined) || ''
const LOCAL = 'trip.ledger'

export const isShared = () => !!URL_

function readLocal(): Ledger {
  try {
    const raw = localStorage.getItem(LOCAL)
    if (raw) return JSON.parse(raw) as Ledger
  } catch {
    /* 저장소를 못 쓰면 빈 장부 */
  }
  return { expenses: [], arrivals: [] }
}

function writeLocal(l: Ledger) {
  try {
    localStorage.setItem(LOCAL, JSON.stringify(l))
  } catch {
    /* 무시 */
  }
}

export async function loadLedger(): Promise<Ledger> {
  if (!URL_) return readLocal()
  const res = await fetch(`${URL_}?action=list`, { redirect: 'follow' })
  if (!res.ok) throw new Error(`시트 응답 ${res.status}`)
  const data = (await res.json()) as Ledger
  writeLocal(data) // 오프라인일 때 마지막으로 본 내용
  return data
}

export function cachedLedger(): Ledger {
  return readLocal()
}

type Action =
  | { action: 'addExpense'; expense: Expense }
  | { action: 'deleteExpense'; id: string }
  | { action: 'arrive'; member: string; at: string }
  | { action: 'unarrive'; member: string }

async function send(body: Action): Promise<Ledger> {
  if (!URL_) {
    const l = readLocal()
    if (body.action === 'addExpense') l.expenses.push(body.expense)
    if (body.action === 'deleteExpense') l.expenses = l.expenses.filter((e) => e.id !== body.id)
    if (body.action === 'arrive') {
      l.arrivals = l.arrivals.filter((a) => a.member !== body.member)
      l.arrivals.push({ member: body.member, at: body.at })
    }
    if (body.action === 'unarrive') l.arrivals = l.arrivals.filter((a) => a.member !== body.member)
    writeLocal(l)
    return l
  }
  // text/plain 으로 보내야 Apps Script가 사전 요청(CORS) 없이 받는다
  const res = await fetch(URL_, { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, redirect: 'follow' })
  if (!res.ok) throw new Error(`시트 응답 ${res.status}`)
  const data = (await res.json()) as Ledger
  writeLocal(data)
  return data
}

export const addExpense = (expense: Expense) => send({ action: 'addExpense', expense })
export const deleteExpense = (id: string) => send({ action: 'deleteExpense', id })
export const arrive = (member: string) => send({ action: 'arrive', member, at: new Date().toISOString() })
export const unarrive = (member: string) => send({ action: 'unarrive', member })

/** 각자 낸 돈 - 각자 몫. +면 받을 돈, -면 보낼 돈 */
export function balances(expenses: Expense[], memberIds: string[]) {
  const b: Record<string, number> = Object.fromEntries(memberIds.map((m) => [m, 0]))
  for (const e of expenses) {
    const ps = e.participants.filter((p) => p in b)
    if (!ps.length) continue
    const share = e.amount / ps.length
    if (e.payer in b) b[e.payer] += e.amount
    for (const p of ps) b[p] -= share
  }
  return b
}

/** 송금 횟수가 적게 나오도록 큰 금액끼리 맞춘다 */
export function settle(bal: Record<string, number>) {
  const cred = Object.entries(bal).filter(([, v]) => v > 0.5).map(([k, v]) => ({ k, v })).sort((a, b) => b.v - a.v)
  const debt = Object.entries(bal).filter(([, v]) => v < -0.5).map(([k, v]) => ({ k, v: -v })).sort((a, b) => b.v - a.v)
  const out: { from: string; to: string; amount: number }[] = []
  let i = 0
  let j = 0
  while (i < debt.length && j < cred.length) {
    const x = Math.min(debt[i].v, cred[j].v)
    const amt = Math.round(x)
    if (amt > 0) out.push({ from: debt[i].k, to: cred[j].k, amount: amt })
    debt[i].v -= x
    cred[j].v -= x
    if (debt[i].v < 0.5) i++
    if (cred[j].v < 0.5) j++
  }
  return out
}

export const yen = (n: number) => `¥${Math.round(n).toLocaleString('ko-KR')}`
