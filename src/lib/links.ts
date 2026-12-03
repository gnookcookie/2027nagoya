import type { Place } from '../types'

/** 구글 지도에서 장소 보기 (앱이 있으면 앱으로 열림) */
export function viewUrl(p: Place) {
  const q = p.ja ?? `${p.lat},${p.lng}`
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
}

/** 현재 위치에서 길찾기 (기본: 대중교통) */
export function directionsUrl(p: Place, mode: 'transit' | 'walking' | 'driving' = 'transit') {
  return `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}&travelmode=${mode}`
}
