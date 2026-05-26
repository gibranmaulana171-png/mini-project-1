import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

export default function Contact({ showToast }) {
  useReveal()
  const [form, setForm] = useState({ nama: '', email: '', lembaga: '', pesan: '' })

  const submit = (e) => {
    e.preventDefault()
    showToast('✅ Pesan berhasil dikirim! Kami akan segera menghubungi Anda.')
    setForm({ nama: '', email: '', lembaga: '', pesan: '' })
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-header reveal-up">
          <div className="section-label">Hubungi Kami</div>
          <h2 className="section-title">Mari <em>Berkolaborasi</em></h2>
          <p className="section-sub">Kami siap membantu pesantren Anda bertransformasi digital</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info reveal-left">
            {[
              { icon: '📍', title: 'Alamat',           val: 'Jl. Pesantren Modern No. 1, Kota Santri, Indonesia' },
              { icon: '📞', title: 'Telepon',          val: '+62 812-3456-7890' },
              { icon: '✉️', title: 'Email',            val: 'info@pesantrenmonitor.id' },
              { icon: '🕐', title: 'Jam Operasional',  val: 'Senin – Jumat, 08.00 – 17.00 WIB' },
            ].map(c => (
              <div className="contact-item" key={c.title}>
                <div className="contact-icon">{c.icon}</div>
                <div><strong>{c.title}</strong><p>{c.val}</p></div>
              </div>
            ))}
          </div>
          <div className="contact-form-wrap reveal-right">
            <form className="contact-form" onSubmit={submit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Nama Lengkap</label>
                  <input type="text" placeholder="Nama Anda" required
                    value={form.nama} onChange={e => setForm(f => ({ ...f, nama: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="email@anda.com" required
                    value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                </div>
              </div>
              <div className="form-group full">
                <label>Nama Pesantren / Lembaga</label>
                <input type="text" placeholder="Nama lembaga Anda"
                  value={form.lembaga} onChange={e => setForm(f => ({ ...f, lembaga: e.target.value }))} />
              </div>
              <div className="form-group full">
                <label>Pesan</label>
                <textarea rows="4" placeholder="Ceritakan kebutuhan Anda..." required
                  value={form.pesan} onChange={e => setForm(f => ({ ...f, pesan: e.target.value }))} />
              </div>
              <button type="submit" className="btn-primary full-btn">Kirim Pesan</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
