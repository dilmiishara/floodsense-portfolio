import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Problem from './components/Problem.jsx'
import Stations from './components/Stations.jsx'
import MLPipeline from './components/MLPipeline.jsx'
import Architecture from './components/Architecture.jsx'
import Team from './components/Team.jsx'
import Footer from './components/Footer.jsx'
import './App.css'
import ProductShowcase from './components/ProductShowcase.jsx'
import MobileShowcase from './components/MobileShowcase.jsx'

function App() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const page = document.documentElement
      const distance = page.scrollHeight - page.clientHeight
      setScrollProgress(distance > 0 ? (page.scrollTop / distance) * 100 : 0)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  return (
    <div className="app-shell">
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <ProductShowcase />
        <Stations />
        <MLPipeline />
        <Architecture />
        <MobileShowcase />
        <Team />
      </main>
      <Footer />
    </div>
  )
}

export default App
