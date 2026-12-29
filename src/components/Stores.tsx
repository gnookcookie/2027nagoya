import type { Store } from '../types'
import { viewUrl } from '../lib/links'

/** 숙소 근처 편의점·마트: 누르면 구글 지도에서 열린다 */
export function Stores({ title, stores }: { title: string; stores: Store[] }) {
  return (
    <div className="stores">
      <small>{title}</small>
      {stores.map((s) => (
        <a key={s.name} href={viewUrl(s)} target="_blank" rel="noreferrer">
          <span className="store-type">{s.type}</span>
          <span className="store-text">
            <b>{s.name}</b>
            <span>{s.hours}</span>
          </span>
          <span className="store-walk">걸어서 {s.walk}</span>
        </a>
      ))}
    </div>
  )
}
