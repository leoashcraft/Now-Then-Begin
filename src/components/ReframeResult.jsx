export default function ReframeResult({ result }) {
  return (
    <div style={styles.container}>
      {['then', 'now', 'begin'].map((key, i) => (
        <div
          key={key}
          style={{
            ...styles.section,
            animationDelay: `${i * 0.3}s`,
          }}
          className="fade-in-up"
        >
          <h3 style={styles.label}>{key}.</h3>
          <p style={styles.text}>{result[key]}</p>
        </div>
      ))}
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
  },
  section: {
    opacity: 0,
  },
  label: {
    fontSize: '0.8rem',
    fontWeight: 400,
    letterSpacing: '0.15em',
    textTransform: 'lowercase',
    marginBottom: '0.5rem',
    color: '#999',
  },
  text: {
    fontSize: '1.05rem',
    lineHeight: 1.7,
    fontWeight: 300,
  },
}
