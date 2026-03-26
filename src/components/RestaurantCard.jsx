import { Link } from 'react-router-dom'
import './RestaurantCard.css'

export default function RestaurantCard({ restaurant }) {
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
      </div>
    </Link>
  )
}
