import { useState, useEffect } from 'react'
import './ResultScreen.css'
import { quizQuestions, getLevel, levels } from '../quizData'
import friendsImg from '../assets/friends.JPG'

export default function ResultScreen({ score, onRestart }) {
  const [phase, setPhase] = useState(0)
  const [showFinal, setShowFinal] = useState(false)
  const finalLevel = getLevel(score)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 500)
    const t2 = setTimeout(() => setPhase(2), 2000)
    const t3 = setTimeout(() => setPhase(3), 3500)
    const t4 = setTimeout(() => setShowFinal(true), 5000)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); }
  }, [])

  return (
    <div className="result-screen">
      <div className="result-confetti" />

      <div className={`result-score-reveal ${phase >= 1 ? 'visible' : ''}`}>
        <div className="result-gbot">
          <span className="result-gbot-icon">🤖</span>
          <span className="result-gbot-says">GBot's Final Verdict...</span>
        </div>
        <div className="big-score">
          <span className="big-score-num">{score}</span>
          <span className="big-score-total">/ {quizQuestions.length}</span>
        </div>
      </div>

      <div className={`level-reveal ${phase >= 2 ? 'visible' : ''}`}>
        <p className="level-reveal-text">Amogh has reached the level of...</p>
        <div className="level-reveal-badge" style={{ '--level-color': finalLevel.color }}>
          <span className="level-reveal-emoji">{finalLevel.emoji}</span>
          <span className="level-reveal-name">{finalLevel.name}</span>
        </div>
      </div>

      <div className={`result-twist ${phase >= 3 ? 'visible' : ''}`}>
        <div className="twist-card">
          <div className="twist-header">
            <span className="twist-burst">🎭 PLOT TWIST 🎭</span>
          </div>
          <div className="twist-body">
            <p className="twist-text">
              Well well well... after all that, Amogh is none of the 3 G's...
            </p>
            <p className="twist-text dramatic">
              He is, in fact, the <strong>FOURTH G</strong>...
            </p>
            <p className="twist-text gay-text">
              Which is... <span className="rainbow-text">GAY</span>...
            </p>
          </div>
        </div>
      </div>

      {showFinal && (
        <div className="final-reveal">
          <div className="jk-banner">
            <span>JK! 😂</span>
          </div>

          <div className="real-reveal-layout">
            <div className="friends-photo-side">
              <div className="friends-photo-frame">
                <img src={friendsImg} alt="The squad" className="friends-photo" />
              </div>
              <p className="photo-caption">The squad 🕷️</p>
            </div>

            <div className="real-reveal-card">
              <h2 className="real-title">
                He is <span className="the-guy">THE GUY</span> 👑
              </h2>

              <div className="real-description">
                <p className="remarks-header">
                  <strong>— Remarks by adax1213 —</strong>
                </p>
                <p>
                  Amogh is genuinely one of the best people I know. He's humble,
                  honest, and has this quiet determination that I really admire.
                  He doesn't need to shout about what he's doing — he just puts
                  his head down and gets it done.
                </p>
                <p>
                  And knowing what an incredible programmer he is, I have zero
                  doubt that he's going to end up at a better company than all of
                  us. Like, the rest of us will be refreshing LinkedIn watching this
                  man casually collect offers while we're still debugging our
                  interview prep code.
                </p>
                <p>
                  But honestly, no matter where he ends up going — whether it's
                  some big tech giant or a startup that changes the world — I will
                  always love him for being exactly who he is. He's a close friend
                  I truly cherish, and I wouldn't trade our friendship for anything.
                </p>
                <p className="final-salute">
                  Stay you, Amogh. Always. 🫡🕷️
                </p>
              </div>
            </div>
          </div>

          <div className="result-footer">
            <p className="hosted-by">
              A quiz lovingly crafted by <strong>adax1213</strong>
            </p>
            <button className="restart-btn" onClick={onRestart}>
              <span>🔄 PLAY AGAIN?</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
