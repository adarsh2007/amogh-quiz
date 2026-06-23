import { useState, useEffect } from 'react'
import './QuizScreen.css'
import { quizQuestions, getLevel, levels } from '../quizData'

export default function QuizScreen({ score, setScore, onFinish }) {
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showReveal, setShowReveal] = useState(false)
  const [animateIn, setAnimateIn] = useState(true)
  const [isCorrect, setIsCorrect] = useState(false)

  const question = quizQuestions[currentQ]
  const progress = ((currentQ) / quizQuestions.length) * 100
  const currentLevel = getLevel(score)

  useEffect(() => {
    setAnimateIn(true)
  }, [currentQ])

  function handleSelect(optionId) {
    if (selected) return
    setSelected(optionId)
    setShowReveal(true)

    if (question.isCorrectPossible === false) {
      setIsCorrect(false)
    } else if (optionId === question.correctAnswer) {
      setIsCorrect(true)
      setScore(s => s + 1)
    } else {
      setIsCorrect(false)
    }
  }

  function handleNext() {
    if (currentQ >= quizQuestions.length - 1) {
      onFinish()
      return
    }
    setAnimateIn(false)
    setTimeout(() => {
      setSelected(null)
      setShowReveal(false)
      setIsCorrect(false)
      setCurrentQ(q => q + 1)
    }, 300)
  }

  return (
    <div className="quiz-screen">
      {/* Top bar */}
      <div className="quiz-top-bar">
        <div className="quiz-gbot">
          <span className="quiz-gbot-icon">🤖</span>
          <span className="quiz-gbot-text">GBot</span>
        </div>
        <div className="quiz-level-indicator" style={{ '--level-color': currentLevel.color }}>
          <span className="level-emoji-small">{currentLevel.emoji}</span>
          <span className="level-name-small">{currentLevel.name}</span>
        </div>
        <div className="quiz-score">
          <span className="score-label">SCORE</span>
          <span className="score-value">{score}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="progress-container">
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
          <div className="progress-spider" style={{ left: `${progress}%` }}>
            🕷️
          </div>
        </div>
        <div className="progress-levels">
          {levels.map(level => {
            const pos = (level.minScore / quizQuestions.length) * 100;
            return (
              <div
                key={level.name}
                className={`progress-level-mark ${score >= level.minScore ? 'active' : ''}`}
                style={{ left: `${pos}%`, '--level-color': level.color }}
              >
                <span className="mark-dot" />
                <span className="mark-label">{level.emoji}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Question */}
      <div className={`question-area ${animateIn ? 'animate-in' : 'animate-out'}`}>
        <div className="question-number">
          <span className="q-num">{String(currentQ + 1).padStart(2, '0')}</span>
          <span className="q-total">/ {String(quizQuestions.length).padStart(2, '0')}</span>
        </div>

        <div className="question-card">
          <div className="question-text">
            <p>{question.question}</p>
          </div>

          <div className="options-grid">
            {question.options.map((opt, i) => {
              let optClass = 'option-btn'
              if (selected) {
                if (question.isCorrectPossible === false) {
                  optClass += selected === opt.id ? ' selected wrong' : ''
                } else if (opt.id === question.correctAnswer) {
                  optClass += ' correct'
                } else if (opt.id === selected && opt.id !== question.correctAnswer) {
                  optClass += ' wrong'
                }
              }

              return (
                <button
                  key={opt.id}
                  className={optClass}
                  onClick={() => handleSelect(opt.id)}
                  disabled={!!selected}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <span className="option-letter">{opt.id.toUpperCase()}</span>
                  <span className="option-text">{opt.text}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Reveal */}
        {showReveal && (
          <div className={`reveal-card ${isCorrect ? 'reveal-correct' : 'reveal-wrong'}`}>
            <div className="reveal-header">
              {question.isCorrectPossible === false ? (
                <span className="reveal-badge trick">🃏 TRICK QUESTION!</span>
              ) : isCorrect ? (
                <span className="reveal-badge correct">✅ CORRECT!</span>
              ) : (
                <span className="reveal-badge wrong">❌ WRONG!</span>
              )}
            </div>
            <p className="reveal-text">{question.reveal}</p>

            <button className="next-btn" onClick={handleNext}>
              {currentQ >= quizQuestions.length - 1 ? (
                <span>SEE RESULTS 🏆 →</span>
              ) : (
                <span>NEXT → Q{String(currentQ + 2).padStart(2, '0')}</span>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
