import { useReveal } from '../hooks/useReveal'

const features = [
  { icon: '⚡', title: 'Pengiriman Instan',    desc: 'Laporan terkirim dalam hitungan detik langsung ke WhatsApp wali santri' },
  { icon: '📅', title: 'Jadwal Otomatis',      desc: 'Atur jadwal pengiriman laporan mingguan, bulanan, dan semester secara otomatis' },
  { icon: '✏️', title: 'Pesan Personal',       desc: 'Setiap laporan dapat dikustomisasi dengan pesan personal dari ustadz/ustadzah' },
  { icon: '📊', title: 'Statistik Pengiriman', desc: 'Pantau status pengiriman dan konfirmasi baca dari setiap wali santri' },
]

export default function Notifikasi({ onDashboard }) {
  useReveal()
  return (
    <section className="notifikasi" id="notifikasi">
      <div className="container">
        <div className="section-header reveal-up">
          <div className="section-label">Notifikasi</div>
          <h2 className="section-title">Kirim Laporan via <em>WhatsApp</em></h2>
          <p className="section-sub">Hubungkan pesantren dengan wali santri secara real-time</p>
        </div>
        <div className="notif-grid">
          <div className="notif-visual reveal-left">
            <div className="phone-mockup">
              <div className="phone-screen">
                <div className="wa-chat">
                  <div className="wa-chat-header">
                    <div className="wa-avatar">🕌</div>
                    <div><strong>Pesantren Monitor</strong><small>Online</small></div>
                  </div>
                  <div className="wa-messages">
                    <div className="wa-msg received">
                      <p>Assalamu'alaikum Bapak/Ibu Wali,</p>
                      <p>Berikut laporan mingguan putra/putri Anda:</p>
                      <span className="wa-time">09:00</span>
                    </div>
                    <div className="wa-msg received">
                      <p>📊 <strong>Laporan Minggu Ini</strong></p>
                      <p>✅ Hafalan: 2 halaman baru</p>
                      <p>✅ Kehadiran: 100%</p>
                      <p>✅ Akhlak: Sangat Baik</p>
                      <span className="wa-time">09:00</span>
                    </div>
                    <div className="wa-msg sent">
                      <p>Alhamdulillah, terima kasih 🙏</p>
                      <span className="wa-time">09:05</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="notif-features reveal-right">
            {features.map(f => (
              <div className="notif-card" key={f.title}>
                <div className="notif-icon">{f.icon}</div>
                <div><h3>{f.title}</h3><p>{f.desc}</p></div>
              </div>
            ))}
            <button className="btn-primary" onClick={onDashboard}>
              <span>Coba Kirim Notifikasi</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
