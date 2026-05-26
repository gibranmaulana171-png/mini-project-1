import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const tabs = {
  mingguan: [
    { icon: '📖', title: 'Hafalan Al-Qur\'an',       desc: 'Progres hafalan harian dan mingguan dengan target pencapaian',          pct: 78 },
    { icon: '🕌', title: 'Kehadiran Sholat',          desc: 'Rekap kehadiran sholat berjamaah 5 waktu setiap minggu',                pct: 92 },
    { icon: '📚', title: 'Kegiatan Belajar',          desc: 'Partisipasi dan nilai kegiatan belajar mengajar mingguan',              pct: 85 },
    { icon: '🌟', title: 'Akhlak & Perilaku',         desc: 'Penilaian akhlak, kedisiplinan, dan perilaku santri',                  pct: 88 },
    { icon: '🏃', title: 'Kegiatan Ekstrakurikuler',  desc: 'Partisipasi dalam kegiatan ekstra dan pengembangan diri',              pct: 65 },
    { icon: '🍽️', title: 'Kesehatan & Makan',         desc: 'Kondisi kesehatan dan pola makan santri selama seminggu',              pct: 95 },
  ],
  bulanan: [
    { icon: '📈', title: 'Rekap Hafalan Bulanan',     desc: 'Akumulasi pencapaian hafalan selama satu bulan penuh',                 pct: 72 },
    { icon: '📋', title: 'Nilai Akademik',            desc: 'Rekapitulasi nilai ujian dan tugas selama satu bulan',                 pct: 80 },
    { icon: '🏆', title: 'Prestasi & Penghargaan',    desc: 'Pencapaian dan penghargaan yang diraih santri bulan ini',              pct: 60 },
    { icon: '💰', title: 'Administrasi Keuangan',     desc: 'Status pembayaran dan administrasi keuangan santri',                  pct: 100 },
  ],
  semester: [
    { icon: '🎓', title: 'Rapor Semester',            desc: 'Laporan komprehensif perkembangan santri selama satu semester',        pct: 88 },
    { icon: '📜', title: 'Sertifikasi Hafalan',       desc: 'Pencapaian target hafalan dan sertifikasi yang diperoleh',             pct: 55 },
    { icon: '🌱', title: 'Perkembangan Karakter',     desc: 'Evaluasi menyeluruh perkembangan akhlak dan karakter santri',          pct: 91 },
    { icon: '🔮', title: 'Rekomendasi Program',       desc: 'Rekomendasi program pengembangan untuk semester berikutnya',           pct: 100 },
  ],
}

function MonitorCard({ icon, title, desc, pct, delay }) {
  return (
    <div className="monitor-card reveal-up" style={{ '--delay': `${delay}s` }}>
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
      <div className="card-progress">
        <div className="progress-bar" style={{ '--w': `${pct}%` }} />
        <span>{pct}%</span>
      </div>
    </div>
  )
}

export default function Monitoring() {
  const [active, setActive] = useState('mingguan')
  useReveal()

  const switchTab = (tab) => setActive(tab)

  return (
    <section className="monitoring" id="monitoring">
      <div className="container">
        <div className="section-header reveal-up">
          <div className="section-label">Fitur Utama</div>
          <h2 className="section-title">Monitoring <em>Komprehensif</em></h2>
          <p className="section-sub">Pantau setiap aspek perkembangan santri dengan laporan yang detail dan terstruktur</p>
        </div>

        <div className="monitoring-tabs reveal-up">
          {Object.keys(tabs).map(t => (
            <button
              key={t}
              className={`tab-btn${active === t ? ' active' : ''}`}
              onClick={() => switchTab(t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        <div className="monitoring-grid">
          {tabs[active].map((card, i) => (
            <MonitorCard key={card.title} {...card} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
