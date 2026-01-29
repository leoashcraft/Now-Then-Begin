export default function Nav({ view, onChangeView, onShowIntro }) {
  return (
    <nav style={styles.nav}>
      <button style={styles.logo} onClick={onShowIntro}>
        ntb
      </button>
      <div style={styles.tabs}>
        <button
          style={{
            ...styles.tab,
            opacity: view === 'release' ? 1 : 0.4,
          }}
          onClick={() => onChangeView('release')}
        >
          Release
        </button>
        <span style={styles.sep}>|</span>
        <button
          style={{
            ...styles.tab,
            opacity: view === 'track' ? 1 : 0.4,
          }}
          onClick={() => onChangeView('track')}
        >
          Track
        </button>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1.5rem 2rem',
  },
  logo: {
    fontSize: '0.85rem',
    fontWeight: 400,
    letterSpacing: '0.1em',
    textTransform: 'lowercase',
    color: '#999',
  },
  tabs: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.9rem',
  },
  tab: {
    fontSize: '0.9rem',
    fontWeight: 400,
    transition: 'opacity 0.3s ease',
    padding: '0.25rem 0',
  },
  sep: {
    color: '#ddd',
    fontWeight: 300,
  },
}
