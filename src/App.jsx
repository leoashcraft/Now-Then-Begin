import { useState, useCallback } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import Intro from './components/Intro'
import Nav from './components/Nav'
import Reframe from './components/Reframe'
import Projects from './components/Projects'
import ProjectDetail from './components/ProjectDetail'
import './App.css'

export default function App() {
  const [introSeen, setIntroSeen] = useLocalStorage('introSeen', false)
  const [sessions, setSessions] = useLocalStorage('sessions', [])
  const [projects, setProjects] = useLocalStorage('projects', [])
  const [showIntro, setShowIntro] = useState(!introSeen)
  const [view, setView] = useState('release')
  const [selectedProjectId, setSelectedProjectId] = useState(null)

  const handleIntroComplete = useCallback(() => {
    setIntroSeen(true)
    setShowIntro(false)
  }, [setIntroSeen])

  const handleShowIntro = useCallback(() => {
    setShowIntro(true)
  }, [])

  const handleStartProject = useCallback(
    (name, description) => {
      const now = Date.now()
      const id = crypto.randomUUID()
      const project = {
        id,
        name,
        description: description || '',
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
      setView('track')
    },
    [setProjects]
  )

  if (showIntro) {
    return <Intro onComplete={handleIntroComplete} />
  }

  const selectedProject = selectedProjectId
    ? projects.find((p) => p.id === selectedProjectId)
    : null

  return (
    <div className="app">
      <Nav
        view={view}
        onChangeView={(v) => {
          setView(v)
          setSelectedProjectId(null)
        }}
        onShowIntro={handleShowIntro}
      />
      <main className="app-main">
        {view === 'release' && (
          <Reframe
            sessions={sessions}
            setSessions={setSessions}
            onStartProject={handleStartProject}
          />
        )}
        {view === 'track' && !selectedProject && (
          <Projects
            projects={projects}
            setProjects={setProjects}
            onSelectProject={setSelectedProjectId}
          />
        )}
        {view === 'track' && selectedProject && (
          <ProjectDetail
            project={selectedProject}
            onBack={() => setSelectedProjectId(null)}
            onUpdate={(updated) => {
              setProjects((prev) =>
                prev.map((p) => (p.id === updated.id ? updated : p))
              )
            }}
            onDelete={(id) => {
              setProjects((prev) => prev.filter((p) => p.id !== id))
              setSelectedProjectId(null)
            }}
          />
        )}
      </main>
    </div>
  )
}
