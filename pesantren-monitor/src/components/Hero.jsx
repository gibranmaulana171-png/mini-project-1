import { useEffect, useRef, useState } from 'react'

function Counter({ target }) {
  const [val, setVal] = useState(0)
  const ref = useRef()
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      obs.disconnect()
      const dur = 2000, step = target / (dur / 16)
      let cur = 0
      const t = setInterval(() => {
        cur += step
        if (cur >= target) { cur = target; clearInterval(t) }
        setVal(Math.floor(cur))
      }, 16)
    }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target])
  return <span className="stat-num" ref={ref}>{val.toLocaleString('id-ID')}</span>
}

export default function Hero({ onDashboard }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <div className="hero-overlay" />
        <div className="hero-particles" id="particles" />
      </div>
      <div className="hero-content">
        <div className="hero-badge reveal-up">Sistem Monitoring Modern</div>
        <h1 className="hero-title reveal-up">
          Pantau Perkembangan<br /><em>Santri Anda</em>
        </h1>
        <p className="hero-sub reveal-up">
          Platform monitoring terpadu untuk memantau kegiatan santri secara mingguan,<br />
          bulanan, dan semester — dengan notifikasi langsung ke WhatsApp wali santri.
        </p>
        <div className="hero-actions reveal-up">
          <button className="btn-primary" onClick={onDashboard}>
            <span>Mulai Monitoring</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <button className="btn-ghost" onClick={() => scrollTo('about')}>Pelajari Lebih</button>
        </div>
        <div className="hero-stats reveal-up">
          <div className="stat-item">
            <Counter target={1240} />
            <span className="stat-label">Santri Aktif</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <Counter target={98} />
            <span className="stat-label">% Kepuasan Wali</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <Counter target={52} />
            <span className="stat-label">Laporan/Minggu</span>
          </div>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
