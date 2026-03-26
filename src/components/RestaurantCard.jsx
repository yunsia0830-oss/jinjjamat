import { Link } from 'react-router-dom'
import './RestaurantCard.css'

function StarRating({ rating }) {
  const num = parseFloat(rating)
  return (
    <span className="card-stars" aria-label={`별점 ${rating}`}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className={i <= Math.round(num) ? 'star filled' : 'star'}>★</span>
      ))}
    </span>
  )
}

export default function RestaurantCard({ restaurant }) {
  const rating = restaurant.rating ?? null

  return (
    <Link to={`/restaurant/${restaurant.id}`} className="card">
      <div className="card-image">
        {restaurant.image_url
          ? <img src={restaurant.image_url} alt={restaurant.name} />
          : <div className="card-image-placeholder">🍴</div>
        }
      </div>
      <div className="card-body">
        <span className="card-category">{restaurant.category}</span>
        <h3 className="card-name">{restaurant.name}</h3>
        <p className="card-address">{restaurant.address}</p>
        <div className="card-rating">
          {rating ? (
            <>
              <StarRating rating={rating} />
              <span className="card-rating-value">{Number(rating).toFixed(1)}</span>
            </>
          ) : (
            <span className="card-no-review">리뷰 없음</span>
          )}
        </div>
      </div>
    </Link>
  )
}
