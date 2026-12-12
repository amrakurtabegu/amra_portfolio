import { useCallback, useEffect, useState } from 'react'
import { CursorGlow, Loader, Nav } from './components/Chrome'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Research from './components/Research'
import Education from './components/Education'
import Contact from './components/Contact'

export default function App() {
  const [sceneReady, setSceneReady] = useState(false)
  const [done, setDone] = useState(false)
  const onSceneReady = useCallback(() => setSceneReady(true), [])

  // Hide the loader once the 3D scene exists (with a hard cap so it never hangs).
  useEffect(() => {
    const cap = setTimeout(() => setSceneReady(true), 3500)
    return () => clearTimeout(cap)
  }, [])
  useEffect(() => {
    if (!sceneReady) return
    const t = setTimeout(() => setDone(true), 500)
    return () => clearTimeout(t)
  }, [sceneReady])

  return (
    <>
      <Loader done={done} />
      <CursorGlow />
      <Nav />
      <main>
        <Hero ready={done} onSceneReady={onSceneReady} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Research />
        <Education />
        <Contact />
      </main>
    </>
  )
}
