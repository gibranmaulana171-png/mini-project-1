import { useReveal } from '../hooks/useReveal'

const items = [
  { cls: 'large g1', icon: '🎓', label: 'Wisuda Hafidz',    caption: 'Wisuda Hafidz Qur\'an 2024' },
  { cls: 'g2',       icon: '📖', label: 'Tahfidz Pagi',     caption: 'Kegiatan Tahfidz Pagi' },
  { cls: 'g3',       icon: '🖊️', label: 'Lomba Kaligrafi',  caption: 'Lomba Kaligrafi Nasional' },
  { cls: 'g4',       icon: '🕌', label: 'Sholat Berjamaah', caption: 'Sholat Berjamaah' },
  { cls: 'g5',       icon: '⚽', label: 'Olahraga Santri',  caption: 'Kegiatan Olahraga' },
  { cls: 'large g6', icon: '👨‍👩‍👧', label: 'Pertemuan Wali',  caption: 'Pertemuan Wali Santri' },
]

export default function Gallery() {
  useReveal()
  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="section-header reveal-up">
          <div className="section-label">Galeri</div>
          <h2 className="section-title">Momen <em>Berharga</em></h2>
          <p className="section-sub">Dokumentasi kegiatan dan prestasi santri kami</p>
        </div>
        <div className="gallery-grid reveal-up">
          {items.map(item => (
            <div key={item.caption} className={`gallery-item ${item.cls}`} data-caption={item.caption}>
              <div className={`gallery-placeholder ${item.cls.split(' ').find(c => c.startsWith('g'))}`}>
                <span>{item.icon}</span>
                <p>{item.label}</p>
              </div>
              <div className="gallery-overlay"><span>{item.caption}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
