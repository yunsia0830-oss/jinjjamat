import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './MapPage.css'

export default function MapPage() {
  const mapRef = useRef(null)
  const [restaurants, setRestaurants] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    fetchRestaurants()
  }, [])

  async function fetchRestaurants() {
    const { data } = await supabase.from('restaurants').select('*')
    setRestaurants(data || [])
  }

  useEffect(() => {
    if (!window.kakao || !mapRef.current) return
    const { kakao } = window

    const map = new kakao.maps.Map(mapRef.current, {
      center: new kakao.maps.LatLng(37.4963, 126.9569),
      level: 4,
    })

    restaurants.forEach(r => {
      if (!r.lat || !r.lng) return
      const marker = new kakao.maps.Marker({
        map,
        position: new kakao.maps.LatLng(r.lat, r.lng),
        title: r.name,
      })

      const infowindow = new kakao.maps.InfoWindow({
        content: `<div style="padding:8px 12px;font-size:13px;font-weight:600;">${r.name}</div>`,
      })

      kakao.maps.event.addListener(marker, 'mouseover', () => infowindow.open(map, marker))
      kakao.maps.event.addListener(marker, 'mouseout', () => infowindow.close())
      kakao.maps.event.addListener(marker, 'click', () => navigate(`/restaurant/${r.id}`))
    })
  }, [restaurants])

  return (
    <div className="map-page">
      <h2 className="map-title">숭실대 주변 맛집 지도</h2>
      <div ref={mapRef} className="kakao-map" />
      <p className="map-hint">마커를 클릭하면 식당 상세 페이지로 이동해요</p>
    </div>
  )
}
