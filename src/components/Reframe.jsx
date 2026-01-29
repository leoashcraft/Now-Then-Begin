import { useState } from 'react'
import { reframe } from '../utils/api'
import ReframeResult from './ReframeResult'

export default function Reframe({ sessions, setSessions, onStartProject }) {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [saved, setSaved] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [viewingSession, setViewingSession] = useState(null)

  const handleSubmit = async () => {
    const text = input.trim()
    if (!text || loading) return
    if (text.length > 2000) {
      setError('Please keep it under 2000 characters.')
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)
    setSaved(false)

    try {
      const data = await reframe(text)
      setResult({ input: text, ...data })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = () => {
    if (!result || saved) return
    const session = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      input: result.input,
      then: result.then,
      now: result.now,
      begin: result.begin,
    }
    setSessions((prev) => [session, ...prev])
    setSaved(true)
  }

  const handleStartProject = () => {
    if (!result) return
    const name = result.begin.slice(0, 60)
    onStartProject(name, result.input)
  }

  const handleReset = () => {
    setInput('')
    setResult(null)
    setError(null)
    setSaved(false)
  }

  if (viewingSession) {
    return (
      <div className="fade-in">
        <button style={styles.backBtn} onClick={() => setViewingSession(null)}>
          &larr; back
        </button>
        <p style={styles.sessionInput}>{viewingSession.input}</p>
        <div style={{ marginTop: '2rem' }}>
          <ReframeResult result={viewingSession} />
        </div>
      </div>
    )
  }

  if (showHistory) {
    return (
      <div className="fade-in">
        <div style={styles.historyHeader}>
          <h2 style={styles.heading}>Sessions</h2>
          <button style={styles.backBtn} onClick={() => setShowHistory(false)}>
            &larr; back
          </button>
        </div>
        {sessions.length === 0 ? (
          <p style={styles.empty}>No sessions yet.</p>
        ) : (
          <div style={styles.sessionList}>
            {sessions.map((s) => (
              <button
                key={s.id}
                style={styles.sessionItem}
                onClick={() => setViewingSession(s)}
              >
                <p style={styles.sessionPreview}>
                  {s.input.slice(0, 100)}
                  {s.input.length > 100 ? '...' : ''}
                </p>
                <span style={styles.sessionDate}>
                  {new Date(s.timestamp).toLocaleDateString()}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="fade-in">
      {!result ? (
        <div>
          <textarea
            style={styles.textarea}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What's weighing on you?"
            rows={6}
            maxLength={2000}
            disabled={loading}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && e.metaKey) handleSubmit()
            }}
          />
          <div style={styles.actions}>
            <button
              style={{
                ...styles.submitBtn,
                opacity: input.trim() && !loading ? 1 : 0.3,
              }}
              onClick={handleSubmit}
              disabled={!input.trim() || loading}
            >
              {loading ? (
                <span className="loading-dots">
                  <span>.</span>
                  <span>.</span>
                  <span>.</span>
                </span>
              ) : (
                'Release'
              )}
            </button>
            {sessions.length > 0 && (
              <button
                style={styles.historyBtn}
                onClick={() => setShowHistory(true)}
              >
                {sessions.length} past{' '}
                {sessions.length === 1 ? 'session' : 'sessions'}
              </button>
            )}
          </div>
          {error && <p style={styles.error}>{error}</p>}
          <div style={styles.charCount}>
            {input.length > 0 && (
              <span style={{ color: input.length > 1800 ? '#999' : '#ccc' }}>
                {input.length}/2000
              </span>
            )}
          </div>
        </div>
      ) : (
        <div>
          <p style={styles.inputEcho}>{result.input}</p>
          <div style={{ marginTop: '2.5rem' }}>
            <ReframeResult result={result} />
          </div>
          <div style={styles.resultActions}>
            <button style={styles.actionBtn} onClick={handleSave}>
              {saved ? 'Saved' : 'Save this session'}
            </button>
            <button style={styles.actionBtn} onClick={handleStartProject}>
              Start a project from this
            </button>
            <button style={styles.actionBtn} onClick={handleReset}>
              Start over
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

const styles = {
  textarea: {
    width: '100%',
    fontSize: '1.1rem',
    lineHeight: 1.7,
    fontWeight: 300,
    resize: 'vertical',
    minHeight: '140px',
    padding: '0',
    marginTop: '2rem',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    marginTop: '1.5rem',
  },
  submitBtn: {
    fontSize: '0.9rem',
    fontWeight: 400,
    padding: '0.5rem 0',
    transition: 'opacity 0.3s ease',
  },
  historyBtn: {
    fontSize: '0.8rem',
    color: '#999',
  },
  charCount: {
    marginTop: '0.75rem',
    fontSize: '0.75rem',
    textAlign: 'right',
  },
  error: {
    marginTop: '1rem',
    fontSize: '0.85rem',
    color: '#c00',
  },
  inputEcho: {
    fontSize: '0.9rem',
    color: '#999',
    fontWeight: 300,
    lineHeight: 1.6,
    fontStyle: 'italic',
  },
  resultActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1.5rem',
    marginTop: '3rem',
    paddingTop: '2rem',
  },
  actionBtn: {
    fontSize: '0.85rem',
    color: '#999',
    transition: 'color 0.2s ease',
  },
  heading: {
    fontSize: '1.1rem',
    fontWeight: 300,
    letterSpacing: '0.02em',
  },
  historyHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '2rem',
  },
  backBtn: {
    fontSize: '0.85rem',
    color: '#999',
  },
  sessionList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  sessionItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '1rem',
    textAlign: 'left',
    padding: '1rem 0',
    width: '100%',
  },
  sessionPreview: {
    fontSize: '0.9rem',
    fontWeight: 300,
    lineHeight: 1.5,
    flex: 1,
  },
  sessionDate: {
    fontSize: '0.75rem',
    color: '#999',
    whiteSpace: 'nowrap',
    flexShrink: 0,
  },
  sessionInput: {
    fontSize: '0.9rem',
    color: '#999',
    fontWeight: 300,
    lineHeight: 1.6,
    fontStyle: 'italic',
    marginTop: '1rem',
  },
  empty: {
    fontSize: '0.9rem',
    color: '#999',
    fontWeight: 300,
  },
}
