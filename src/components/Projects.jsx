import { useState } from 'react'
import ProjectCard from './ProjectCard'

export default function Projects({ projects, setProjects, onSelectProject }) {
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const handleCreate = () => {
    const trimmed = name.trim()
    if (!trimmed) return

    const now = Date.now()
    const project = {
      id: crypto.randomUUID(),
      name: trimmed,
      description: description.trim(),
      version: [0, 0, 0],
      createdAt: now,
      moments: [
        {
          id: crypto.randomUUID(),
          type: 'begun',
          text: 'Started',
          timestamp: now,
          version: 'v0.0.0',
        },
      ],
    }

    setProjects((prev) => [project, ...prev])
    setName('')
    setDescription('')
    setShowForm(false)
  }

  return (
    <div className="fade-in">
      <div style={styles.header}>
        <h2 style={styles.heading}>Projects</h2>
        {!showForm && (
          <button style={styles.startBtn} onClick={() => setShowForm(true)}>
            Start something
          </button>
        )}
      </div>

      {showForm && (
        <div style={styles.form} className="fade-in-up">
          <input
            style={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Project name"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCreate()
              if (e.key === 'Escape') setShowForm(false)
            }}
          />
          <input
            style={{ ...styles.input, fontSize: '0.9rem', marginTop: '0.5rem' }}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional description"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCreate()
              if (e.key === 'Escape') setShowForm(false)
            }}
          />
          <div style={styles.formActions}>
            <button
              style={{
                ...styles.createBtn,
                opacity: name.trim() ? 1 : 0.3,
              }}
              onClick={handleCreate}
              disabled={!name.trim()}
            >
              Begin
            </button>
            <button
              style={styles.cancelBtn}
              onClick={() => {
                setShowForm(false)
                setName('')
                setDescription('')
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {projects.length === 0 && !showForm ? (
        <p style={styles.empty}>Nothing started yet.</p>
      ) : (
        <div style={styles.list}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => onSelectProject(project.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

const styles = {
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '1.5rem',
  },
  heading: {
    fontSize: '1.1rem',
    fontWeight: 300,
    letterSpacing: '0.02em',
  },
  startBtn: {
    fontSize: '0.85rem',
    color: '#999',
  },
  form: {
    marginBottom: '2rem',
    opacity: 0,
  },
  input: {
    display: 'block',
    width: '100%',
    fontSize: '1.05rem',
    fontWeight: 300,
    padding: '0.5rem 0',
    borderBottom: '1px solid #eee',
  },
  formActions: {
    display: 'flex',
    gap: '1rem',
    marginTop: '1rem',
  },
  createBtn: {
    fontSize: '0.9rem',
    fontWeight: 400,
    transition: 'opacity 0.3s ease',
  },
  cancelBtn: {
    fontSize: '0.85rem',
    color: '#999',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
  },
  empty: {
    fontSize: '0.9rem',
    color: '#999',
    fontWeight: 300,
    marginTop: '2rem',
  },
}
