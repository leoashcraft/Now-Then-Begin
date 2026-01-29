import { useState } from 'react'

export default function ProjectDetail({ project, onBack, onUpdate, onDelete }) {
  const [noteText, setNoteText] = useState('')
  const [showDelete, setShowDelete] = useState(false)

  const version = `v${project.version.join('.')}`

  const handleAddNote = () => {
    const text = noteText.trim()
    if (!text) return

    const updated = {
      ...project,
      moments: [
        ...project.moments,
        {
          id: crypto.randomUUID(),
          type: 'note',
          text,
          timestamp: Date.now(),
          version,
        },
      ],
    }
    onUpdate(updated)
    setNoteText('')
  }

  const handleRestart = () => {
    const newVersion = [...project.version]
    newVersion[1] += 1
    newVersion[2] = 0
    const newVersionStr = `v${newVersion.join('.')}`

    const updated = {
      ...project,
      version: newVersion,
      moments: [
        ...project.moments,
        {
          id: crypto.randomUUID(),
          type: 'restart',
          text: 'Started over',
          timestamp: Date.now(),
          version: newVersionStr,
        },
      ],
    }
    onUpdate(updated)
  }

  return (
    <div className="fade-in">
      <button style={styles.backBtn} onClick={onBack}>
        &larr; back
      </button>

      <div style={styles.header}>
        <h2 style={styles.name}>{project.name}</h2>
        <span className="mono" style={styles.version}>
          {version}
        </span>
      </div>

      {project.description && (
        <p style={styles.description}>{project.description}</p>
      )}

      {/* Add note */}
      <div style={styles.noteForm}>
        <input
          style={styles.noteInput}
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          placeholder="Add a note..."
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleAddNote()
          }}
        />
        {noteText.trim() && (
          <button style={styles.noteBtn} onClick={handleAddNote}>
            Add
          </button>
        )}
      </div>

      {/* Actions */}
      <div style={styles.actions}>
        <button style={styles.actionBtn} onClick={handleRestart}>
          Start over
        </button>
        {!showDelete ? (
          <button
            style={{ ...styles.actionBtn, color: '#c00' }}
            onClick={() => setShowDelete(true)}
          >
            Delete
          </button>
        ) : (
          <span style={styles.confirmDelete}>
            Are you sure?{' '}
            <button
              style={{ ...styles.actionBtn, color: '#c00' }}
              onClick={() => onDelete(project.id)}
            >
              Yes, delete
            </button>{' '}
            <button
              style={styles.actionBtn}
              onClick={() => setShowDelete(false)}
            >
              Cancel
            </button>
          </span>
        )}
      </div>

      {/* Timeline */}
      <div style={styles.timeline}>
        {[...project.moments].reverse().map((moment) => (
          <div key={moment.id} style={styles.moment}>
            <div style={styles.momentMeta}>
              <span style={styles.momentType}>
                {moment.type === 'begun'
                  ? 'begun'
                  : moment.type === 'restart'
                  ? 'restarted'
                  : 'note'}
              </span>
              <span className="mono" style={styles.momentVersion}>
                {moment.version}
              </span>
            </div>
            <p style={styles.momentText}>{moment.text}</p>
            <span style={styles.momentTime}>
              {new Date(moment.timestamp).toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  backBtn: {
    fontSize: '0.85rem',
    color: '#999',
    marginBottom: '1.5rem',
    display: 'inline-block',
  },
  header: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: '1rem',
  },
  name: {
    fontSize: '1.2rem',
    fontWeight: 400,
  },
  version: {
    fontSize: '0.8rem',
    color: '#999',
  },
  description: {
    fontSize: '0.9rem',
    color: '#999',
    fontWeight: 300,
    marginTop: '0.5rem',
    lineHeight: 1.5,
  },
  noteForm: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginTop: '2rem',
  },
  noteInput: {
    flex: 1,
    fontSize: '0.95rem',
    fontWeight: 300,
    padding: '0.5rem 0',
    borderBottom: '1px solid #eee',
  },
  noteBtn: {
    fontSize: '0.85rem',
    flexShrink: 0,
  },
  actions: {
    display: 'flex',
    gap: '1.5rem',
    marginTop: '1.5rem',
    flexWrap: 'wrap',
  },
  actionBtn: {
    fontSize: '0.85rem',
    color: '#999',
  },
  confirmDelete: {
    fontSize: '0.85rem',
    color: '#999',
  },
  timeline: {
    marginTop: '3rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  moment: {
    paddingLeft: '1rem',
    borderLeft: '1px solid #eee',
  },
  momentMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  momentType: {
    fontSize: '0.75rem',
    color: '#999',
    letterSpacing: '0.1em',
  },
  momentVersion: {
    fontSize: '0.7rem',
    color: '#ccc',
  },
  momentText: {
    fontSize: '0.95rem',
    fontWeight: 300,
    marginTop: '0.25rem',
    lineHeight: 1.5,
  },
  momentTime: {
    fontSize: '0.7rem',
    color: '#ccc',
    marginTop: '0.25rem',
    display: 'inline-block',
  },
}
