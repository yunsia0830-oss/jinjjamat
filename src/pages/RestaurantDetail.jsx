import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './RestaurantDetail.css'

export default function RestaurantDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [restaurant, setRestaurant] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ author: '', rating: 5, content: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchData()
  }, [id])

  async function fetchData() {
    setLoading(true)
    const [{ data: r }, { data: rv }] = await Promise.all([
      supabase.from('restaurants').select('*').eq('id', id).single(),
      supabase.from('reviews').select('*').eq('restaurant_id', id).order('created_at', { ascending: false })
    ])
    setRestaurant(r)
    setReviews(rv || [])
    setLoading(false)
  }

  async function submitReview(e) {
    e.preventDefault()
    setSubmitting(true)
    const { error } = await supabase.from('reviews').insert({
      restaurant_id: id,
      author: form.author,
      rating: form.rating,
      content: form.content,
    })
    if (!error) {
      setForm({ author: '', rating: 5, content: '' })
      fetchData()
    }
    setSubmitting(false)
  }

  if (loading) return <div className="detail-loading">불러오는 중...</div>
  if (!restaurant) return <div className="detail-loading">식당을 찾을 수 없어요.</div>

  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : null

  return (
    <div className="detail">
      <button className="back-btn" onClick={() => navigate(-1)}>← 뒤로</button>

      <div className="detail-header">
        {restaurant.image_url
          ? <img src={restaurant.image_url} alt={restaurant.name} className="detail-img" />
          : <div className="detail-img-placeholder">🍴</div>
        }
        <div className="detail-info">
          <span className="detail-category">{restaurant.category}</span>
          <h1>{restaurant.name}</h1>
          <p className="detail-address">📍 {restaurant.address}</p>
          {restaurant.phone && <p className="detail-phone">📞 {restaurant.phone}</p>}
          {avgRating && <p className="detail-rating">⭐ {avgRating} ({reviews.length}개 리뷰)</p>}
          {restaurant.description && <p className="detail-desc">{restaurant.description}</p>}
        </div>
      </div>

      <div className="review-section">
        <h2>리뷰</h2>

        <form className="review-form" onSubmit={submitReview}>
          <input
            placeholder="닉네임"
            value={form.author}
            onChange={e => setForm({ ...form, author: e.target.value })}
            required
          />
          <select
            value={form.rating}
            onChange={e => setForm({ ...form, rating: Number(e.target.value) })}
          >
            {[5,4,3,2,1].map(n => <option key={n} value={n}>{'⭐'.repeat(n)}</option>)}
          </select>
          <textarea
            placeholder="리뷰를 작성해주세요"
            value={form.content}
            onChange={e => setForm({ ...form, content: e.target.value })}
            required
          />
          <button type="submit" disabled={submitting}>
            {submitting ? '등록 중...' : '리뷰 등록'}
          </button>
        </form>

        <div className="review-list">
          {reviews.length === 0 && <p className="no-review">아직 리뷰가 없어요. 첫 리뷰를 남겨보세요!</p>}
          {reviews.map(rv => (
            <div key={rv.id} className="review-item">
              <div className="review-meta">
                <strong>{rv.author}</strong>
                <span>{'⭐'.repeat(rv.rating)}</span>
                <span className="review-date">{new Date(rv.created_at).toLocaleDateString()}</span>
              </div>
              <p>{rv.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
