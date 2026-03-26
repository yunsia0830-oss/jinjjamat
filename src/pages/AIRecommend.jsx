import { useState } from 'react'
import './AIRecommend.css'

const MOODS = ['🌶️ 매운 거', '🍜 따뜻한 국물', '🥗 건강한 거', '🍣 가볍게', '🍖 든든하게', '☕ 카페/디저트']

export default function AIRecommend() {
  const [selectedMoods, setSelectedMoods] = useState([])
  const [budget, setBudget] = useState('')
  const [people, setPeople] = useState('1')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  function toggleMood(mood) {
    setSelectedMoods(prev =>
      prev.includes(mood) ? prev.filter(m => m !== mood) : [...prev, mood]
    )
  }

  async function getRecommendation() {
    if (selectedMoods.length === 0) {
      alert('기분/입맛을 하나 이상 선택해주세요!')
      return
    }
    setLoading(true)
    setResult('')

    const prompt = `숭실대학교 주변 맛집을 추천해줘.
조건:
- 기분/입맛: ${selectedMoods.join(', ')}
- 예산: ${budget ? budget + '원' : '상관없음'}
- 인원: ${people}명

숭실대 근처(상도동, 노량진, 대방동 일대) 실제 존재할 법한 식당 3곳을 추천해줘.
각 식당마다 이름, 메뉴 추천, 예상 가격, 추천 이유를 간결하게 알려줘.`

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 1024,
          messages: [{ role: 'user', content: prompt }]
        })
      })

      const data = await response.json()
      setResult(data.content[0].text)
    } catch (err) {
      setResult('추천을 불러오지 못했어요. 다시 시도해주세요.')
    }
    setLoading(false)
  }

  return (
    <div className="ai-page">
      <div className="ai-header">
        <h1>🤖 AI 메뉴 추천</h1>
        <p>지금 기분에 딱 맞는 맛집을 찾아드릴게요</p>
      </div>

      <div className="ai-form">
        <div className="form-group">
          <label>지금 기분/입맛은?</label>
          <div className="mood-grid">
            {MOODS.map(mood => (
              <button
                key={mood}
                className={`mood-btn ${selectedMoods.includes(mood) ? 'active' : ''}`}
                onClick={() => toggleMood(mood)}
              >
                {mood}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>1인 예산 (선택)</label>
          <input
            type="number"
            placeholder="예: 10000"
            value={budget}
            onChange={e => setBudget(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>인원</label>
          <select value={people} onChange={e => setPeople(e.target.value)}>
            {['1', '2', '3', '4', '5명 이상'].map(n => (
              <option key={n} value={n}>{n}명</option>
            ))}
          </select>
        </div>

        <button className="recommend-btn" onClick={getRecommendation} disabled={loading}>
          {loading ? '추천 중...' : '🍽️ 추천받기'}
        </button>
      </div>

      {result && (
        <div className="ai-result">
          <h2>추천 결과</h2>
          <div className="result-text">
            {result.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
