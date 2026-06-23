import { useState, useEffect } from 'react'
import './RulesScreen.css'
import { levels } from '../quizData'

export default function RulesScreen({ onReady }) {
  const [showRules, setShowRules] = useState(false)
  const [showLevels, setShowLevels] = useState(false)

  useEffect(() => {
    setTimeout(() => setShowRules(true), 300)
    setTimeout(() => setShowLevels(true), 800)
  }, [])

  return (
    <div className="rules-screen">
      <div className="rules-header">
        <div className="rules-burst">
          <span>📋 RULES & REGULATIONS 📋</span>
        </div>
        <p className="rules-sub">(Read carefully or GBot will be very disappointed)</p>
      </div>

      <div className={`rules-card ${showRules ? 'visible' : ''}`}>
        <div className="gbot-mini">
          <span className="gbot-mini-avatar">🤖</span>
          <span className="gbot-mini-label">GBot says:</span>
        </div>

        <div className="rules-list">
          <div className="rule-item">
            <span className="rule-number">01</span>
            <div className="rule-content">
              <h3>ONLY AMOGH CAN ANSWER!</h3>
              <p>This quiz is for <strong>Amogh Raghavendra</strong> and ONLY him.
              If anyone else touches the screen, they will automatically be tagged as a
              <span className="gooner-tag"> GOONER </span> for life. No appeals. No refunds.</p>
            </div>
          </div>

          <div className="rule-item">
            <span className="rule-number">02</span>
            <div className="rule-content">
              <h3>THE G-LADDER SYSTEM</h3>
              <p>For every correct answer, Amogh climbs the G-Ladder.
              Start as a <strong>GEEK</strong> and work your way up.
              Where will he end up? Only GBot knows... 👀</p>
            </div>
          </div>

          <div className="rule-item">
            <span className="rule-number">03</span>
            <div className="rule-content">
              <h3>NO GOOGLING!</h3>
              <p>We're testing how well Amogh knows HIMSELF and his
              (questionable) Marvel knowledge. Google is for the weak.
              Amogh's brain (me, GBot) should be enough. <em>Allegedly.</em></p>
            </div>
          </div>

          <div className="rule-item">
            <span className="rule-number">04</span>
            <div className="rule-content">
              <h3>EXPECT THE UNEXPECTED</h3>
              <p>Some questions have trick answers. Some have NO correct answer.
              Life isn't fair and neither is this quiz. Deal with it. 🕷️</p>
            </div>
          </div>
        </div>
      </div>

      <div className={`levels-preview ${showLevels ? 'visible' : ''}`}>
        <h3 className="levels-title">⬆️ THE G-LADDER ⬆️</h3>
        <div className="levels-track">
          {[...levels].reverse().map((level, i) => (
            <div
              key={level.name}
              className="level-badge"
              style={{
                '--level-color': level.color,
                animationDelay: `${0.8 + i * 0.15}s`
              }}
            >
              <span className="level-emoji">{level.emoji}</span>
              <span className="level-name">{level.name}</span>
              {level.name === 'THE GUY' && <span className="surprise-tag">???</span>}
            </div>
          ))}
        </div>
        <p className="levels-hint">Start at GEEK → climb with correct answers → reach the top for a SURPRISE!</p>
      </div>

      <button className="ready-btn" onClick={onReady}>
        <span>I'M READY, GBOT! 🕸️ →</span>
      </button>
    </div>
  )
}
