import { useState } from 'react'
import './App.css'
import IntroScreen from './components/IntroScreen'
import RulesScreen from './components/RulesScreen'
import QuizScreen from './components/QuizScreen'
import ResultScreen from './components/ResultScreen'

function App() {
  const [screen, setScreen] = useState('intro')
  const [score, setScore] = useState(0)

  return (
    <div className="app">
      <div className="web-lines" />
      <div className="halftone-overlay" />

      {screen === 'intro' && (
        <IntroScreen onStart={() => setScreen('rules')} />
      )}
      {screen === 'rules' && (
        <RulesScreen onReady={() => setScreen('quiz')} />
      )}
      {screen === 'quiz' && (
        <QuizScreen
          score={score}
          setScore={setScore}
          onFinish={() => setScreen('result')}
        />
      )}
      {screen === 'result' && (
        <ResultScreen score={score} onRestart={() => { setScore(0); setScreen('intro'); }} />
      )}
    </div>
  )
}

export default App
