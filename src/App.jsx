import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import MapPage from './pages/MapPage'
import RestaurantDetail from './pages/RestaurantDetail'
import AIRecommend from './pages/AIRecommend'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/restaurant/:id" element={<RestaurantDetail />} />
          <Route path="/ai" element={<AIRecommend />} />
        </Routes>
      </main>
    </div>
  )
}
