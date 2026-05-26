import { useState, useEffect, useCallback, useRef } from 'react'
import Navbar      from './components/Navbar'
import Hero        from './components/Hero'
import About       from './components/About'
import Monitoring  from './components/Monitoring'
import Gallery     from './components/Gallery'
import Notifikasi  from './components/Notifikasi'
import Contact     from './components/Contact'
import Footer      from './components/Footer'
import Dashboard   from './components/Dashboard'
import Toast       from './components/Toast'
import { initialSantri } from './data/santriData'

export default function App() {
  const [santri,        setSantri]        = useState(initialSantri)
  const [dashOpen,      setDashOpen]      = useState(false)
  const [toastMsg,      setToastMsg]      = useState('')
  const toastTimer = useRef(null)

  // Toast helper
  const showToast = useCallback((msg) => {
    setToastMsg(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToastMsg(''), 3500)
  }, [])

  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = dashOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [dashOpen])

  // Particles
  useEffect(() => {
    const container = document.getElementById('particles')
    if (!container || container.childElementCount > 0) return
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('div')
      p.className = 'particle'
      p.style.cssText = `
        left:${Math.random()*100}%;
        width:${Math.random()*3+1}px;
        height:${Math.random()*3+1}px;
        animation-duration:${Math.random()*15+10}s;
        animation-delay:${Math.random()*10}s;
      `
      container.appendChild(p)
    }
  }, [])

  // Keyboard ESC closes modal
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setDashOpen(false) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <>
      <div className="grain-overlay" />

      <Navbar onDashboard={() => setDashOpen(true)} />

      <main>
        <Hero       onDashboard={() => setDashOpen(true)} />
        <About />
        <Monitoring />
        <Gallery />
        <Notifikasi onDashboard={() => setDashOpen(true)} />
        <Contact    showToast={showToast} />
      </main>

      <Footer />

      <Dashboard
        isOpen={dashOpen}
        onClose={() => setDashOpen(false)}
        santri={santri}
        setSantri={setSantri}
        showToast={showToast}
      />

      <Toast message={toastMsg} />
    </>
  )
}
