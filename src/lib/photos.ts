import credits from '../photos/credits.json'

/**
 * 사진 찾기: 직접 넣은 사진(src/photos/user) → 위키미디어 공용 사진(src/photos/commons) 순서.
 * 파일 이름은 일정 ID(예: d3-05) 또는 날짜 대표 사진(day-3).
 */
const user = import.meta.glob('../photos/user/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const commons = import.meta.glob('../photos/commons/*.{webp,jpg}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

export interface Credit {
  title: string
  artist: string
  license: string
  licenseUrl?: string
  page: string
}
export interface Photo {
  src: string
  credit?: Credit
}

const stem = (path: string) => path.split('/').pop()!.replace(/\.[^.]+$/, '')
const userMap = new Map(Object.entries(user).map(([p, u]) => [stem(p), u]))
const commonsMap = new Map(Object.entries(commons).map(([p, u]) => [stem(p), u]))
const creditMap = credits as Record<string, Credit>

export function photoFor(id: string | undefined): Photo | undefined {
  if (!id) return undefined
  const u = userMap.get(id)
  if (u) return { src: u }
  const c = commonsMap.get(id)
  if (c) return { src: c, credit: creditMap[id] }
  return undefined
}
