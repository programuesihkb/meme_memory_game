import { useState } from 'react'
import './styles/App.css'
import Navbar from './components/Navbar'
import ScoreBoard from './components/ScoreBoard'
import MemoryBoard from './components/MemoryBoard'

function App() {

  const [category, setCategory] = useState<string>('classic+meme');
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(0);

  return (
    <>
      <Navbar />
      <ScoreBoard category={category} setCategory={setCategory} score={score} highScore={highScore} />
      <MemoryBoard category={category} setScore={setScore} score={score} setHighScore={setHighScore} />
    </>
  )
}

export default App
