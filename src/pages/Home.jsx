import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import RestaurantCard from '../components/RestaurantCard'
import './Home.css'

const CATEGORIES = ['전체', '한식', '중식', '일식', '양식', '분식', '카페']

export default function Home() {
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('전체')

  useEffect(() => {
    fetchRestaurants()
  }, [])

  async function fetchRestaurants() {
    setLoading(true)
    const { data, error } = await supabase
      .from('restaurants')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error) setRestaurants(data)
    setLoading(false)
  }

  const filtered = restaurants.filter(r => {
    const matchCategory = selectedCategory === '전체' || r.category === selectedCategory
    const matchSearch = r.name?.includes(search) || r.address?.includes(search)
    return matchCategory && matchSearch
  })

  return (
    <div className="home">
      <div className="home-hero">
        <h1>숭실대 주변 진짜 맛집</h1>
        <p>직접 먹어본 맛집만 모았습니다</p>
        <input
          className="search-input"
          type="text"
          placeholder="식당 이름이나 주소로 검색..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="category-bar">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="restaurant-grid">
        {loading && <p className="loading">불러오는 중...</p>}
        {!loading && filtered.length === 0 && (
          <p className="empty">등록된 맛집이 없어요 😢</p>
        )}
        {filtered.map(r => (
          <RestaurantCard key={r.id} restaurant={r} />
        ))}
      </div>
    </div>
  )
}
