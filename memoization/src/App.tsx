import { useCallback, useState } from 'react'
import Count from './components/Count'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  // useCallback 메모이제이션 처리 - 함수형 업데이트 사용
  const handleIncrement = useCallback(() => {setCount(prev => prev + 1)}, [])
  const handleDecrement = useCallback(() => {setCount(prev => prev - 1)}, [])
  const handleReset = useCallback(() => {setCount(0)}, [])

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
