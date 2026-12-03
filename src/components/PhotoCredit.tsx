import type { Credit } from '../lib/photos'

/** 위키미디어 공용 사진 출처 표기 (라이선스 조건) */
export function PhotoCredit({ credit }: { credit?: Credit }) {
  if (!credit) return null
  return (
    <a className="credit" href={credit.page} target="_blank" rel="noreferrer">
      {credit.artist || '작가 미상'} · {credit.license} · Wikimedia Commons
    </a>
  )
}
