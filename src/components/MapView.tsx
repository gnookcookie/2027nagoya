import { useEffect, useMemo, useRef, useState } from 'react'
import * as maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import type { Day, TripEvent } from '../types'
import { KIND_COLOR } from '../lib/kind'
import { IconTarget } from './Icons'
import { photoFor } from '../lib/photos'

maplibregl.setWorkerUrl(workerUrl)

/** CARTO 키는 GitHub 저장소 변수(VITE_CARTO_KEY)로 넣는다. 없으면 지도에 워터마크가 뜬다. */
const CARTO_KEY = import.meta.env.VITE_CARTO_KEY as string | undefined
const TILE = `https://basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}@2x.png${CARTO_KEY ? `?key=${CARTO_KEY}` : ''}`

const STYLE: maplibregl.StyleSpecification = {
  version: 8,
  sources: {
    base: {
      type: 'raster',
      tiles: [TILE],
      tileSize: 256,
      maxzoom: 19,
      attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> © <a href="https://carto.com/attribution" target="_blank">CARTO</a>',
    },
  },
  layers: [{ id: 'base', type: 'raster', source: 'base', paint: { 'raster-saturation': -0.25 } }],
}

interface Props {
  day: Day
  focusId: string | null
  onOpen: (e: TripEvent) => void
  onFocus: (id: string) => void
}

export function MapView({ day, focusId, onOpen, onFocus }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const map = useRef<maplibregl.Map | null>(null)
  const markers = useRef<Map<string, HTMLElement>>(new Map())
  const meMarker = useRef<maplibregl.Marker | null>(null)
  const watchId = useRef<number | null>(null)
  const [locating, setLocating] = useState(false)
  // 좌표가 있는 장소만, 같은 자리는 한 번만
  const stops = useMemo(() => {
    const seen = new Set<string>()
    return day.events.filter((e) => {
      if (e.place?.lat == null || e.place.lng == null) return false
      const k = `${e.place.lat},${e.place.lng}`
      if (seen.has(k)) return false
      seen.add(k)
      return true
    })
  }, [day])

  // 지도 만들기
  useEffect(() => {
    if (!box.current) return
    const m = new maplibregl.Map({
      container: box.current,
      style: STYLE,
      center: [136.85, 35.1],
      zoom: 10,
      attributionControl: { compact: true },
      dragRotate: false,
    })
    m.touchZoomRotate.disableRotation()
    map.current = m
    return () => {
      m.remove()
      map.current = null
      if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current)
    }
  }, [])

  // 그날의 핀과 동선
  useEffect(() => {
    const m = map.current
    if (!m) return
    markers.current.forEach((el) => el.remove())
    markers.current.clear()

    const coords = stops.map((e) => [e.place!.lng!, e.place!.lat!] as [number, number])
    stops.forEach((e, i) => {
      const el = document.createElement('button')
      el.className = `pin${e.meetup ? ' meet' : ''}`
      el.style.setProperty('--pin-bg', KIND_COLOR[e.kind].bg)
      el.setAttribute('aria-label', `${i + 1}. ${e.title}`)
      el.textContent = String(i + 1)
      el.addEventListener('click', (ev) => {
        ev.stopPropagation()
        onFocus(e.id)
      })
      new maplibregl.Marker({ element: el }).setLngLat(coords[i]).addTo(m)
      markers.current.set(e.id, el)
    })

    const draw = () => {
      const data: maplibregl.GeoJSONSourceSpecification['data'] =
        coords.length > 1
          ? { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: coords } }
          : { type: 'FeatureCollection', features: [] }
      const src = m.getSource('route') as maplibregl.GeoJSONSource | undefined
      if (src) src.setData(data)
      else {
        m.addSource('route', { type: 'geojson', data })
        m.addLayer({ id: 'route-casing', type: 'line', source: 'route', paint: { 'line-color': '#FFFFFF', 'line-width': 8 }, layout: { 'line-cap': 'round', 'line-join': 'round' } })
        m.addLayer({ id: 'route', type: 'line', source: 'route', paint: { 'line-color': '#2F5BEA', 'line-width': 4, 'line-dasharray': [1.2, 1.6] }, layout: { 'line-cap': 'round', 'line-join': 'round' } })
      }
      if (coords.length) {
        const b = coords.reduce((acc, c) => acc.extend(c), new maplibregl.LngLatBounds(coords[0], coords[0]))
        m.fitBounds(b, { padding: { top: 90, bottom: 250, left: 48, right: 48 }, maxZoom: 15, duration: 0 })
      }
    }
    if (m.isStyleLoaded()) draw()
    else m.once('load', draw)
  }, [stops, onFocus])

  // 선택한 장소로 이동
  useEffect(() => {
    markers.current.forEach((el, id) => el.classList.toggle('on', id === focusId))
    const e = stops.find((s) => s.id === focusId)
    if (e && map.current) {
      map.current.easeTo({ center: [e.place!.lng!, e.place!.lat!], zoom: Math.max(map.current.getZoom(), 13), padding: { top: 60, bottom: 240, left: 0, right: 0 }, duration: 600 })
      document.getElementById(`card-${e.id}`)?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }, [focusId, stops])

  // 내 위치: 이 폰에서만 보이고 어디에도 보내지 않는다
  const toggleLocate = () => {
    const m = map.current
    if (!m) return
    if (watchId.current !== null) {
      navigator.geolocation.clearWatch(watchId.current)
      watchId.current = null
      meMarker.current?.remove()
      meMarker.current = null
      setLocating(false)
      return
    }
    setLocating(true)
    watchId.current = navigator.geolocation.watchPosition(
      (pos) => {
        const ll: [number, number] = [pos.coords.longitude, pos.coords.latitude]
        if (!meMarker.current) {
          const el = document.createElement('div')
          el.className = 'me-dot'
          meMarker.current = new maplibregl.Marker({ element: el }).setLngLat(ll).addTo(m)
          m.easeTo({ center: ll, zoom: Math.max(m.getZoom(), 14) })
        } else meMarker.current.setLngLat(ll)
      },
      () => setLocating(false),
      { enableHighAccuracy: true, maximumAge: 10000 },
    )
  }

  return (
    <div className="mapscreen">
      <div ref={box} className="map" />
      <div className="map-top">
        <div className="map-title">
          <strong>{day.day}일차 동선</strong>
          <span>{stops.length}곳 · 집합 {stops.filter((s) => s.meetup).length}번</span>
        </div>
        <button className={`icon-btn float ${locating ? 'on' : ''}`} onClick={toggleLocate} aria-label="내 위치 보기 (나만 보임)" aria-pressed={locating}>
          <IconTarget />
        </button>
      </div>
      <div className="map-cards">
        {stops.length === 0 && <div className="mcard empty-card">이날은 지도에 찍을 장소가 없어요</div>}
        {stops.map((e, i) => {
          const c = KIND_COLOR[e.kind]
          return (
            <article
              key={e.id}
              id={`card-${e.id}`}
              className={`mcard ${focusId === e.id ? 'on' : ''}`}
              style={{ background: c.bg }}
              onClick={() => onFocus(e.id)}
            >
              <div className="mcard-head">
                <span className={`mnum${e.meetup ? ' meet' : ''}`}>{i + 1}</span>
                <strong>{e.title}</strong>
                {photoFor(e.id) && <img className="mthumb" src={photoFor(e.id)!.src} alt="" />}
              </div>
              <span className="mcard-time" style={{ color: c.ink }}>
                {e.start}{e.end ? ` – ${e.end}` : ''}{e.meetup ? ' · 집합' : e.mode === '분산' ? ' · 각자' : ''}
              </span>
              <button className="btn small" onClick={(ev) => { ev.stopPropagation(); onOpen(e) }}>정보 · 길찾기</button>
            </article>
          )
        })}
      </div>
    </div>
  )
}
