import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import RestaurantCard from '../components/RestaurantCard'
import './Home.css'

const CATEGORIES = [
  { label: '전체', emoji: '🍽️' },
  { label: '한식', emoji: '🍚' },
  { label: '중식', emoji: '🥢' },
  { label: '일식', emoji: '🍣' },
  { label: '양식', emoji: '🍝' },
  { label: '분식', emoji: '🍜' },
  { label: '카페', emoji: '☕' },
]

export default function Home() {
  const [stores, setStores] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('전체')

  useEffect(() => {
    fetchStores()
  }, [])

  async function fetchStores() {
    setLoading(true)
    const { data, error } = await supabase
      .from('stores')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('stores 조회 에러:', error)
    } else {
      console.log('stores 데이터:', data)
      setStores(data)
    }
    setLoading(false)
  }

  const filtered = stores.filter(s => {
    const matchCategory = selectedCategory === '전체' || s.category === selectedCategory
    const matchSearch = s.name?.includes(search) || s.address?.includes(search)
    return matchCategory && matchSearch
  })

  return (
    <div className="home">
      <div className="home-hero">
        <h1>숭실대 주변 진짜 맛집</h1>
        <p>직접 먹어본 맛집만 모았습니다</p>
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            type="text"
            placeholder="식당 이름이나 주소로 검색..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="category-bar">
        {CATEGORIES.map(({ label, emoji }) => (
          <button
            key={label}
            className={`category-btn ${selectedCategory === label ? 'active' : ''}`}
            onClick={() => setSelectedCategory(label)}
          >
            <span className="cat-emoji">{emoji}</span>
            <span>{label}</span>
          </button>
        ))}
      </div>

      {!loading && (
        <p className="result-count">
          {selectedCategory !== '전체' ? `${selectedCategory} · ` : ''}
          총 {filtered.length}곳
        </p>
      )}

      <div className="restaurant-grid">
        {loading && (
          <div className="loading">
            <div className="loading-spinner" />
            <p>맛집 불러오는 중...</p>
          </div>
        )}
        {!loading && filtered.length === 0 && (
          <p className="empty">등록된 맛집이 없어요</p>
        )}
        {filtered.map(store => (
          <RestaurantCard key={store.id} restaurant={store} />
        ))}
      </div>
    </div>
  )
}
