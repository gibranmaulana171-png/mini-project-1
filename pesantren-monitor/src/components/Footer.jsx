export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="nav-logo" style={{ cursor: 'pointer' }} onClick={() => scrollTo('home')}>
              <span className="logo-icon">✦</span>
              <span className="logo-text">Pesantren<em>Monitor</em></span>
            </div>
            <p>Platform monitoring santri modern yang menghubungkan pesantren dengan wali santri secara digital.</p>
            <div className="footer-social">
              {['📸','💬','▶️','👥'].map((ic, i) => <a key={i} href="#" aria-label={ic}>{ic}</a>)}
            </div>
          </div>
          <div className="footer-links">
            <h4>Navigasi</h4>
            <ul>
              {['home','about','monitoring','gallery','contact'].map(id => (
                <li key={id}><a href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id) }}>
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </a></li>
              ))}
            </ul>
          </div>
          <div className="footer-links">
            <h4>Fitur</h4>
            <ul>
              {['Laporan Mingguan','Laporan Bulanan','Laporan Semester','Notifikasi WA','Dashboard Admin'].map(f => (
                <li key={f}><a href="#">{f}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-links">
            <h4>Dukungan</h4>
            <ul>
              {['Panduan Penggunaan','FAQ','Kebijakan Privasi','Syarat & Ketentuan'].map(f => (
                <li key={f}><a href="#">{f}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 PesantrenMonitor. Dibuat dengan ❤️ untuk kemajuan pendidikan Islam.</p>
        </div>
      </div>
    </footer>
  )
}
