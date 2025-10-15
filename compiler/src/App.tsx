import { useState } from 'react'
import Count from './components/Count'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  // ✅ 함수형 업데이트로 count 의존성 제거
  const handleIncrement = () => {
    setCount(prev => prev + 1)
  }

  const handleDecrement = () => {
    setCount(prev => prev - 1)
  }

  const handleReset = () => {
    setCount(0)
  }

  return (
    <Count
      count={count}
      onIncrement={handleIncrement}
      onDecrement={handleDecrement}
      onReset={handleReset}
    />
  )
}

export default App
