import { useState, useEffect } from 'react'

export default function Intro({ onComplete }) {
  const [stage, setStage] = useState(0)
  // stages: 0=blank, 1=Now, 2=then, 3=begin, 4=prompt

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 400),
      setTimeout(() => setStage(2), 1200),
      setTimeout(() => setStage(3), 2000),
      setTimeout(() => setStage(4), 3000),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div style={styles.container} onClick={stage >= 3 ? onComplete : undefined}>
      <div style={styles.words}>
        <span style={{ ...styles.word, opacity: stage >= 1 ? 1 : 0 }}>
          Now
        </span>{' '}
        <span style={{ ...styles.word, opacity: stage >= 2 ? 1 : 0 }}>
          then,
        </span>{' '}
        <span style={{ ...styles.word, opacity: stage >= 3 ? 1 : 0 }}>
          begin.
        </span>
      </div>
      <div
        style={{
          ...styles.prompt,
          opacity: stage >= 4 ? 1 : 0,
        }}
      >
        tap to continue
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    cursor: 'pointer',
    userSelect: 'none',
  },
  words: {
    fontSize: 'clamp(1.8rem, 5vw, 3rem)',
    fontWeight: 300,
    letterSpacing: '0.02em',
  },
  word: {
    transition: 'opacity 0.8s ease',
  },
  prompt: {
    position: 'absolute',
    bottom: '15%',
    fontSize: '0.85rem',
    color: '#999',
    transition: 'opacity 0.8s ease',
  },
}
