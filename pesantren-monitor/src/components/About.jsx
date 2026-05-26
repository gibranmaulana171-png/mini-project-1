import { useReveal } from '../hooks/useReveal'

export default function About() {
  useReveal()
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-visual reveal-left">
            <div className="about-img-frame">
              <div className="about-img-inner">
                <div className="about-img-placeholder">
                  <div className="img-icon">🕌</div>
                  <p>Pesantren Modern</p>
                </div>
              </div>
              <div className="about-badge-float"><span>✦</span> Est. 2010</div>
            </div>
          </div>
          <div className="about-text reveal-right">
            <div className="section-label">Tentang Kami</div>
            <h2 className="section-title">Membangun Generasi<br /><em>Berakhlak &amp; Berprestasi</em></h2>
            <p className="about-desc">
              Pesantren Monitor hadir sebagai solusi digital terpadu untuk lembaga pendidikan Islam modern.
              Kami menghubungkan pihak pesantren dengan wali santri melalui sistem monitoring yang transparan,
              real-time, dan mudah digunakan.
            </p>
            <div className="about-features">
              {[
                { icon: '📊', title: 'Laporan Terstruktur', desc: 'Mingguan, bulanan, dan semester dalam satu platform' },
                { icon: '💬', title: 'Notifikasi WhatsApp', desc: 'Kirim laporan langsung ke HP wali santri' },
                { icon: '🔒', title: 'Data Aman & Privat', desc: 'Enkripsi data dan akses berbasis peran' },
              ].map(f => (
                <div className="feature-item" key={f.title}>
                  <div className="feature-icon">{f.icon}</div>
                  <div><strong>{f.title}</strong><p>{f.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
