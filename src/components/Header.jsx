import { Link, useLocation } from 'react-router-dom'
import './Header.css'

export default function Header() {
  const location = useLocation()

  return (
    <header className="header">
      <Link to="/" className="logo">
        🍽️ 진짜맛
      </Link>
      <nav className="nav">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>홈</Link>
        <Link to="/map" className={location.pathname === '/map' ? 'active' : ''}>지도</Link>
        <Link to="/ai" className={location.pathname === '/ai' ? 'active' : ''}>AI 추천</Link>
      </nav>
    </header>
  )
}
