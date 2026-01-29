export default function ProjectCard({ project, onClick }) {
  const version = `v${project.version.join('.')}`
  const lastMoment = project.moments[project.moments.length - 1]
  const elapsed = getElapsed(project.createdAt)

  return (
    <button style={styles.card} onClick={onClick}>
      <div style={styles.top}>
        <span style={styles.name}>{project.name}</span>
        <span className="mono" style={styles.version}>
          {version}
        </span>
      </div>
      {lastMoment && (
        <p style={styles.lastMoment}>
          {lastMoment.text.slice(0, 80)}
          {lastMoment.text.length > 80 ? '...' : ''}
        </p>
      )}
      <span style={styles.elapsed}>{elapsed}</span>
    </button>
  )
}

function getElapsed(timestamp) {
  const diff = Date.now() - timestamp
  const minutes = Math.floor(diff / 60000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  return `${months}mo ago`
}

const styles = {
  card: {
    display: 'block',
    textAlign: 'left',
    width: '100%',
    padding: '1.25rem 0',
    cursor: 'pointer',
  },
  top: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: '1rem',
  },
  name: {
    fontSize: '1rem',
    fontWeight: 400,
  },
  version: {
    fontSize: '0.75rem',
    color: '#999',
    flexShrink: 0,
  },
  lastMoment: {
    fontSize: '0.85rem',
    color: '#999',
    fontWeight: 300,
    marginTop: '0.35rem',
    lineHeight: 1.4,
  },
  elapsed: {
    fontSize: '0.7rem',
    color: '#ccc',
    marginTop: '0.35rem',
    display: 'inline-block',
  },
}
