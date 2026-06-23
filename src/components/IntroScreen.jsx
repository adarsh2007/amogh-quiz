import { useState, useEffect } from 'react'
import './IntroScreen.css'

export default function IntroScreen({ onStart }) {
  const [showContent, setShowContent] = useState(false)
  const [showBot, setShowBot] = useState(false)

  useEffect(() => {
    setTimeout(() => setShowContent(true), 300)
    setTimeout(() => setShowBot(true), 800)
  }, [])

  return (
    <div className="intro-screen">
      <div className="comic-dots-bg" />

      <div className={`intro-title ${showContent ? 'visible' : ''}`}>
        <div className="comic-burst-bg">
          <span className="title-text">THE AMOGH QUIZ</span>
        </div>
        <div className="subtitle-banner">
          <span>⚡ HOSTED BY adax1213 ⚡</span>
        </div>
      </div>

      <div className={`intro-content ${showContent ? 'visible' : ''}`}>
        <div className="amogh-card">
          <div className="photo-frame">
            <div className="photo-placeholder">
              <span className="photo-emoji">🧑</span>
              <span className="photo-label">AMOGH</span>
              <span className="photo-sublabel">photo goes here</span>
            </div>
          </div>
          <div className="amogh-info">
            <h2 className="comic-text">
              <span className="name-highlight">AMOGH RAGHAVENDRA</span>
            </h2>
            <p className="intro-desc">
              The man. The myth. The 5'1" legend.
            </p>
            <p className="intro-desc-small">
              Today, we put him to the ultimate test.
            </p>
          </div>
        </div>
      </div>

      <div className={`gbot-intro ${showBot ? 'visible' : ''}`}>
        <div className="gbot-bubble">
          <div className="gbot-avatar">
            <span>🤖</span>
          </div>
          <div className="gbot-speech">
            <p className="gbot-name">GBot</p>
            <p className="gbot-text">
              "YO! I'm <strong>GBot</strong>, the game host and Amogh's brain
              operating system. Welcome to the
              quiz where we figure out what type of G this man really is.
              Will he be a <span className="g-geek">GEEK</span>,{' '}
              <span className="g-gamer">GAMER</span>,{' '}
              <span className="g-gooner">GOONER</span>, or... something{' '}
              <em>else</em> entirely? 👀"
            </p>
          </div>
        </div>
      </div>

      <button className="start-btn" onClick={onStart}>
        <span className="btn-text">THWIP! LET'S GO →</span>
        <div className="btn-comic-lines" />
      </button>
    </div>
  )
}
