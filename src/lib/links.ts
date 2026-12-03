/** 구글 지도 링크. 현지 이름(ja)이 있으면 이름으로 찾아 정확한 가게·지점으로 연결한다. */
interface Target {
  name: string
  ja?: string
  lat?: number
  lng?: number
}

const query = (p: Target) => p.ja ?? (p.lat != null && p.lng != null ? `${p.lat},${p.lng}` : p.name)

/** 구글 지도에서 장소 보기 (앱이 있으면 앱으로 열림) */
export function viewUrl(p: Target) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query(p))}`
}

/** 현재 위치에서 길찾기 (기본: 대중교통) */
export function directionsUrl(p: Target, mode: 'transit' | 'walking' | 'driving' = 'transit') {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query(p))}&travelmode=${mode}`
}
