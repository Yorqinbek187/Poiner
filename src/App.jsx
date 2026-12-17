import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import Team from './components/Team'
import LoadingScreen from './components/LoadingScreen'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (window.location.hash) {
      requestAnimationFrame(() => {
        document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'smooth' })
      })
    }
  }, [])

  useEffect(() => {
    const handleHashChange = () => {
      const target = document.querySelector(window.location.hash)
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <div className="app-shell">
        <Header />
        <section id="home"><Hero /></section>
        <section id="services"><Services /></section>
        <section id="projects"><Projects /></section>
        <section id="team"><Team /></section>
      </div>
    </>
  )
}

export default App
