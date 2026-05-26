import { useState } from 'react'
import { kelasList, akhlakList } from '../data/santriData'

/* ── Confirm Dialog ─────────────────────────────────────── */
function ConfirmDialog({ nama, onConfirm, onCancel }) {
  return (
    <div className="confirm-overlay">
      <div className="confirm-box">
        <h3>Hapus Santri?</h3>
        <p>Data <strong>{nama}</strong> akan dihapus permanen dan tidak bisa dikembalikan.</p>
        <div className="confirm-actions">
          <button className="btn-cancel-sm" onClick={onCancel}>Batal</button>
          <button className="btn-danger" onClick={onConfirm}>Ya, Hapus</button>
        </div>
      </div>
    </div>
  )
}

/* ── Santri Row (view / edit mode) ──────────────────────── */
function SantriRow({ santri, onEdit, onDelete, onSendWA }) {
  const statusLabel = { baik: 'Baik', cukup: 'Cukup', perlu: 'Perlu Perhatian' }
  return (
    <tr>
      <td><strong>{santri.nama}</strong></td>
      <td>{santri.kelas}</td>
      <td>{santri.hafalan}</td>
      <td>{santri.kehadiran}</td>
      <td>{santri.akhlak}</td>
      <td>
        <span className={`status-badge status-${santri.status}`}>
          {statusLabel[santri.status]}
        </span>
      </td>
      <td>
        <div className="action-btns">
          <button className="btn-sm" onClick={() => onEdit(santri)}>✏️ Edit</button>
          <button className="btn-sm" onClick={() => onSendWA(santri)}>📱 WA</button>
          <button className="btn-danger" onClick={() => onDelete(santri)}>🗑️</button>
        </div>
      </td>
    </tr>
  )
}

/* ── Edit Row (inline form) ─────────────────────────────── */
function EditRow({ draft, onChange, onSave, onCancel }) {
  return (
    <tr className="edit-row">
      <td><input className="edit-input" value={draft.nama}      onChange={e => onChange('nama', e.target.value)} placeholder="Nama" /></td>
      <td>
        <select className="edit-select" value={draft.kelas} onChange={e => onChange('kelas', e.target.value)}>
          {kelasList.map(k => <option key={k}>{k}</option>)}
        </select>
      </td>
      <td><input className="edit-input" value={draft.hafalan}   onChange={e => onChange('hafalan', e.target.value)} placeholder="cth: 15 Juz" /></td>
      <td><input className="edit-input" value={draft.kehadiran} onChange={e => onChange('kehadiran', e.target.value)} placeholder="cth: 95%" /></td>
      <td>
        <select className="edit-select" value={draft.akhlak} onChange={e => onChange('akhlak', e.target.value)}>
          {akhlakList.map(a => <option key={a}>{a}</option>)}
        </select>
      </td>
      <td>
        <select className="edit-select" value={draft.status} onChange={e => onChange('status', e.target.value)}>
          <option value="baik">Baik</option>
          <option value="cukup">Cukup</option>
          <option value="perlu">Perlu Perhatian</option>
        </select>
      </td>
      <td>
        <div className="action-btns">
          <button className="btn-save"      onClick={onSave}>💾 Simpan</button>
          <button className="btn-cancel-sm" onClick={onCancel}>✕</button>
        </div>
      </td>
    </tr>
  )
}

/* ── Add Row (bottom of table) ──────────────────────────── */
function AddRow({ draft, onChange, onSave, onCancel }) {
  return (
    <tr className="edit-row">
      <td><input className="edit-input" value={draft.nama}      onChange={e => onChange('nama', e.target.value)} placeholder="Nama santri *" /></td>
      <td>
        <select className="edit-select" value={draft.kelas} onChange={e => onChange('kelas', e.target.value)}>
          {kelasList.map(k => <option key={k}>{k}</option>)}
        </select>
      </td>
      <td><input className="edit-input" value={draft.hafalan}   onChange={e => onChange('hafalan', e.target.value)} placeholder="cth: 5 Juz" /></td>
      <td><input className="edit-input" value={draft.kehadiran} onChange={e => onChange('kehadiran', e.target.value)} placeholder="cth: 90%" /></td>
      <td>
        <select className="edit-select" value={draft.akhlak} onChange={e => onChange('akhlak', e.target.value)}>
          {akhlakList.map(a => <option key={a}>{a}</option>)}
        </select>
      </td>
      <td>
        <select className="edit-select" value={draft.status} onChange={e => onChange('status', e.target.value)}>
          <option value="baik">Baik</option>
          <option value="cukup">Cukup</option>
          <option value="perlu">Perlu Perhatian</option>
        </select>
      </td>
      <td>
        <div className="action-btns">
          <button className="btn-save"      onClick={onSave}>➕ Tambah</button>
          <button className="btn-cancel-sm" onClick={onCancel}>✕</button>
        </div>
      </td>
    </tr>
  )
}

/* ── Tab: Data Santri ───────────────────────────────────── */
function TabSantri({ santri, setSantri, showToast, onSendWA }) {
  const [search,    setSearch]    = useState('')
  const [editId,    setEditId]    = useState(null)
  const [editDraft, setEditDraft] = useState({})
  const [addMode,   setAddMode]   = useState(false)
  const [addDraft,  setAddDraft]  = useState(emptyDraft())
  const [deleteTarget, setDeleteTarget] = useState(null)

  function emptyDraft() {
    return { nama: '', kelas: kelasList[0], hafalan: '', kehadiran: '', akhlak: 'Baik', status: 'baik', noWali: '' }
  }

  const filtered = santri.filter(s =>
    s.nama.toLowerCase().includes(search.toLowerCase()) ||
    s.kelas.toLowerCase().includes(search.toLowerCase())
  )

  // Edit
  const startEdit = (s) => { setEditId(s.id); setEditDraft({ ...s }); setAddMode(false) }
  const cancelEdit = () => setEditId(null)
  const changeEdit = (field, val) => setEditDraft(d => ({ ...d, [field]: val }))
  const saveEdit = () => {
    if (!editDraft.nama.trim()) { showToast('⚠️ Nama tidak boleh kosong'); return }
    setSantri(prev => prev.map(s => s.id === editId ? { ...editDraft } : s))
    setEditId(null)
    showToast('✅ Data santri berhasil diperbarui!')
  }

  // Add
  const startAdd = () => { setAddMode(true); setAddDraft(emptyDraft()); setEditId(null) }
  const cancelAdd = () => setAddMode(false)
  const changeAdd = (field, val) => setAddDraft(d => ({ ...d, [field]: val }))
  const saveAdd = () => {
    if (!addDraft.nama.trim()) { showToast('⚠️ Nama tidak boleh kosong'); return }
    const newId = Math.max(0, ...santri.map(s => s.id)) + 1
    setSantri(prev => [...prev, { ...addDraft, id: newId }])
    setAddMode(false)
    showToast('✅ Santri baru berhasil ditambahkan!')
  }

  // Delete
  const confirmDelete = (s) => setDeleteTarget(s)
  const doDelete = () => {
    setSantri(prev => prev.filter(s => s.id !== deleteTarget.id))
    setDeleteTarget(null)
    showToast('🗑️ Data santri berhasil dihapus.')
  }

  return (
    <>
      {deleteTarget && (
        <ConfirmDialog
          nama={deleteTarget.nama}
          onConfirm={doDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
      <div className="dashboard-toolbar">
        <div className="dashboard-search">
          <input
            type="text"
            placeholder="🔍 Cari nama atau kelas santri..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <button className="btn-add" onClick={startAdd}>➕ Tambah Santri</button>
      </div>
      <div className="santri-table-wrap">
        <table className="santri-table">
          <thead>
            <tr>
              <th>Nama</th><th>Kelas</th><th>Hafalan</th>
              <th>Kehadiran</th><th>Akhlak</th><th>Status</th><th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(s =>
              editId === s.id
                ? <EditRow key={s.id} draft={editDraft} onChange={changeEdit} onSave={saveEdit} onCancel={cancelEdit} />
                : <SantriRow key={s.id} santri={s} onEdit={startEdit} onDelete={confirmDelete} onSendWA={onSendWA} />
            )}
            {addMode && (
              <AddRow draft={addDraft} onChange={changeAdd} onSave={saveAdd} onCancel={cancelAdd} />
            )}
            {filtered.length === 0 && !addMode && (
              <tr><td colSpan="7" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-light)' }}>
                Tidak ada santri ditemukan
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--text-light)' }}>
        Menampilkan {filtered.length} dari {santri.length} santri
      </p>
    </>
  )
}

/* ── Tab: Buat Laporan ──────────────────────────────────── */
function TabLaporan({ santri, showToast }) {
  const [form, setForm] = useState({
    nama: '', periode: '', hafalan: '', kehadiran: '', catatan: '', akhlak: 'Sangat Baik', nilai: ''
  })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = (e) => {
    e.preventDefault()
    showToast('✅ Laporan berhasil disimpan!')
    setForm({ nama: '', periode: '', hafalan: '', kehadiran: '', catatan: '', akhlak: 'Sangat Baik', nilai: '' })
  }

  return (
    <form className="laporan-form" onSubmit={submit}>
      <div className="form-row">
        <div className="form-group">
          <label>Nama Santri</label>
          <select value={form.nama} onChange={e => set('nama', e.target.value)} required>
            <option value="">Pilih Santri</option>
            {santri.map(s => <option key={s.id} value={s.nama}>{s.nama} — {s.kelas}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Periode</label>
          <select value={form.periode} onChange={e => set('periode', e.target.value)} required>
            <option value="">Pilih Periode</option>
            <option>Mingguan</option><option>Bulanan</option><option>Semester</option>
          </select>
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Hafalan (Juz)</label>
          <input type="number" min="0" max="30" placeholder="0–30"
            value={form.hafalan} onChange={e => set('hafalan', e.target.value)} />
        </div>
        <div className="form-group">
          <label>Kehadiran (%)</label>
          <input type="number" min="0" max="100" placeholder="0–100"
            value={form.kehadiran} onChange={e => set('kehadiran', e.target.value)} />
        </div>
      </div>
      <div className="form-group full">
        <label>Catatan Ustadz/Ustadzah</label>
        <textarea rows="3" placeholder="Tuliskan catatan perkembangan santri..."
          value={form.catatan} onChange={e => set('catatan', e.target.value)} />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Nilai Akhlak</label>
          <select value={form.akhlak} onChange={e => set('akhlak', e.target.value)}>
            {akhlakList.map(a => <option key={a}>{a}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Nilai Akademik</label>
          <input type="number" min="0" max="100" placeholder="0–100"
            value={form.nilai} onChange={e => set('nilai', e.target.value)} />
        </div>
      </div>
      <button type="submit" className="btn-primary full-btn">Simpan Laporan</button>
    </form>
  )
}

/* ── Tab: Kirim WA ──────────────────────────────────────── */
function TabWA({ santri, showToast, defaultNama }) {
  const [form, setForm] = useState({
    nomor: '', nama: defaultNama || '', periode: 'Mingguan', pesan: ''
  })
  const [preview, setPreview] = useState('')
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  // Auto-fill nomor when santri selected
  const onSelectNama = (nama) => {
    const found = santri.find(s => s.nama === nama)
    set('nama', nama)
    if (found?.noWali) setForm(f => ({ ...f, nama, nomor: found.noWali }))
  }

  const today = new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  const buildMsg = () =>
    `Assalamu'alaikum Warahmatullahi Wabarakatuh 🌙\n\n` +
    `Kepada Yth. Bapak/Ibu Wali Santri *${form.nama}*\n\n` +
    `Berikut kami sampaikan *Laporan ${form.periode}* putra/putri Anda:\n\n` +
    `📊 *Ringkasan Laporan*\n` +
    `✅ Hafalan: Progres sesuai target\n` +
    `✅ Kehadiran Sholat: Sangat Baik\n` +
    `✅ Akhlak & Perilaku: Baik\n` +
    `✅ Kegiatan Belajar: Aktif & Bersemangat\n\n` +
    (form.pesan ? `💬 ${form.pesan}\n\n` : '') +
    `Semoga putra/putri Anda senantiasa diberikan kemudahan dalam menuntut ilmu. 🤲\n\n` +
    `Wassalamu'alaikum Warahmatullahi Wabarakatuh\n— Tim Pesantren Monitor\n${today}`

  const doPreview = () => setPreview(buildMsg())

  const doKirim = (e) => {
    e.preventDefault()
    const nomor = form.nomor.replace(/\D/g, '')
    if (!nomor || nomor.length < 10) { showToast('⚠️ Masukkan nomor WhatsApp yang valid'); return }
    const formatted = nomor.startsWith('0') ? '62' + nomor.slice(1) : nomor
    window.open(`https://wa.me/${formatted}?text=${encodeURIComponent(buildMsg())}`, '_blank')
    showToast('📱 Membuka WhatsApp...')
  }

  return (
    <div className="wa-section">
      <div className="wa-header">
        <div className="wa-icon">💬</div>
        <div>
          <h3>Kirim Notifikasi WhatsApp</h3>
          <p>Kirim laporan monitoring langsung ke WhatsApp wali santri</p>
        </div>
      </div>
      <form className="wa-form" onSubmit={doKirim}>
        <div className="form-group">
          <label>Pilih Santri</label>
          <select value={form.nama} onChange={e => onSelectNama(e.target.value)} required>
            <option value="">Pilih santri...</option>
            {santri.map(s => <option key={s.id} value={s.nama}>{s.nama} — {s.kelas}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Nomor WhatsApp Wali</label>
          <input type="tel" placeholder="08xxxxxxxxxx" value={form.nomor}
            onChange={e => set('nomor', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Periode Laporan</label>
          <select value={form.periode} onChange={e => set('periode', e.target.value)}>
            <option>Mingguan</option><option>Bulanan</option><option>Semester</option>
          </select>
        </div>
        <div className="form-group">
          <label>Pesan Tambahan</label>
          <textarea rows="3" placeholder="Pesan tambahan untuk wali santri..."
            value={form.pesan} onChange={e => set('pesan', e.target.value)} />
        </div>
        {preview && (
          <div className="wa-preview show" style={{ whiteSpace: 'pre-wrap', fontSize: '0.82rem' }}>
            {preview}
          </div>
        )}
        <div className="wa-actions">
          <button type="button" className="btn-ghost" style={{ color: 'var(--dark)', borderColor: 'rgba(26,20,16,0.2)' }}
            onClick={doPreview}>Preview Pesan</button>
          <button type="submit" className="btn-wa"><span>📱</span> Kirim via WhatsApp</button>
        </div>
      </form>
    </div>
  )
}

/* ── Main Dashboard Modal ───────────────────────────────── */
export default function Dashboard({ isOpen, onClose, santri, setSantri, showToast }) {
  const [activeTab, setActiveTab] = useState('santri')
  const [waDefaultNama, setWaDefaultNama] = useState('')

  const sendWAFor = (s) => {
    setWaDefaultNama(s.nama)
    setActiveTab('wa')
  }

  if (!isOpen) return null

  const tabs = [
    { id: 'santri',  label: '👥 Data Santri' },
    { id: 'laporan', label: '📋 Buat Laporan' },
    { id: 'wa',      label: '📱 Kirim WA' },
  ]

  return (
    <div className="modal-overlay open" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-container modal-animate">
        <div className="modal-header">
          <h2>Dashboard Monitoring</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-tabs">
          {tabs.map(t => (
            <button
              key={t.id}
              className={`modal-tab${activeTab === t.id ? ' active' : ''}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="modal-body">
          {activeTab === 'santri'  && <TabSantri  santri={santri} setSantri={setSantri} showToast={showToast} onSendWA={sendWAFor} />}
          {activeTab === 'laporan' && <TabLaporan santri={santri} showToast={showToast} />}
          {activeTab === 'wa'      && <TabWA      santri={santri} showToast={showToast} defaultNama={waDefaultNama} />}
        </div>
      </div>
    </div>
  )
}
