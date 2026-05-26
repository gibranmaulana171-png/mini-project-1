/* ===== PESANTREN MONITOR — app.js ===== */

// ── DATA SANTRI ──────────────────────────────────────────────
const santriData = [
  { nama: "Ahmad Fauzi", kelas: "Kelas 3A", hafalan: "15 Juz", kehadiran: "98%", status: "baik" },
  { nama: "Muhammad Rizki", kelas: "Kelas 2B", hafalan: "10 Juz", kehadiran: "92%", status: "baik" },
  { nama: "Abdullah Hakim", kelas: "Kelas 4A", hafalan: "20 Juz", kehadiran: "100%", status: "baik" },
  { nama: "Yusuf Anwar", kelas: "Kelas 1C", hafalan: "5 Juz", kehadiran: "85%", status: "cukup" },
  { nama: "Ibrahim Sholeh", kelas: "Kelas 3B", hafalan: "12 Juz", kehadiran: "78%", status: "perlu" },
  { nama: "Hasan Basri", kelas: "Kelas 2A", hafalan: "8 Juz", kehadiran: "95%", status: "baik" },
  { nama: "Umar Faruq", kelas: "Kelas 5A", hafalan: "25 Juz", kehadiran: "99%", status: "baik" },
  { nama: "Ali Murtadho", kelas: "Kelas 1A", hafalan: "3 Juz", kehadiran: "88%", status: "cukup" },
  { nama: "Bilal Ramadhan", kelas: "Kelas 4B", hafalan: "18 Juz", kehadiran: "96%", status: "baik" },
  { nama: "Zaid Mubarak", kelas: "Kelas 2C", hafalan: "7 Juz", kehadiran: "72%", status: "perlu" },
];

// ── NAVBAR ───────────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const current = window.scrollY;
  if (current > 80) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
  if (current > lastScroll && current > 200) navbar.classList.add('hidden');
  else navbar.classList.remove('hidden');
  lastScroll = current;
  updateActiveNav();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
}

// Smooth scroll helper
window.scrollTo = (selector) => {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

// ── PARTICLES ────────────────────────────────────────────────
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.5 + 0.1};
    `;
    container.appendChild(p);
  }
}
createParticles();

// ── COUNTER ANIMATION ────────────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString('id-ID');
  }, 16);
}

// ── SCROLL REVEAL ────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.style.getPropertyValue('--delay') || '0s';
      setTimeout(() => {
        el.classList.add('visible');
        // Animate progress bars
        el.querySelectorAll('.progress-bar').forEach(bar => {
          bar.style.setProperty('--w', bar.style.getPropertyValue('--w'));
        });
        // Animate counters
        el.querySelectorAll('.stat-num').forEach(animateCounter);
      }, parseFloat(delay) * 1000);
      revealObserver.unobserve(el);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// Also observe stat-num directly for hero section
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
      heroObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) heroObserver.observe(heroStats);

// ── MONITORING TABS ──────────────────────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    const content = document.getElementById(`tab-${tab}`);
    if (content) {
      content.classList.add('active');
      // Re-trigger reveal for newly shown cards
      content.querySelectorAll('.monitor-card').forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, i * 80);
      });
    }
  });
});

// ── DASHBOARD MODAL ──────────────────────────────────────────
function showDashboard() {
  document.getElementById('dashboardModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  renderSantriTable(santriData);
}

function closeDashboard() {
  document.getElementById('dashboardModal').classList.remove('open');
  document.body.style.overflow = '';
}

// Close on overlay click
document.getElementById('dashboardModal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeDashboard();
});

// Modal tabs
document.querySelectorAll('.modal-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.modalTab;
    document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.modal-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    const content = document.getElementById(`modal-${target}`);
    if (content) content.classList.add('active');
  });
});

function switchModalTab(tabName) {
  setTimeout(() => {
    document.querySelectorAll('.modal-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.modalTab === tabName);
    });
    document.querySelectorAll('.modal-content').forEach(c => c.classList.remove('active'));
    const content = document.getElementById(`modal-${tabName}`);
    if (content) content.classList.add('active');
  }, 100);
}

// ── SANTRI TABLE ─────────────────────────────────────────────
function renderSantriTable(data) {
  const tbody = document.getElementById('santriTableBody');
  if (!tbody) return;
  tbody.innerHTML = data.map(s => `
    <tr>
      <td><strong>${s.nama}</strong></td>
      <td>${s.kelas}</td>
      <td>${s.hafalan}</td>
      <td>${s.kehadiran}</td>
      <td><span class="status-badge status-${s.status}">${
        s.status === 'baik' ? 'Baik' : s.status === 'cukup' ? 'Cukup' : 'Perlu Perhatian'
      }</span></td>
      <td>
        <button class="btn-sm" onclick="kirimWAQuick('${s.nama}')">Kirim WA</button>
      </td>
    </tr>
  `).join('');
}

function filterSantri() {
  const q = document.getElementById('searchSantri').value.toLowerCase();
  const filtered = santriData.filter(s =>
    s.nama.toLowerCase().includes(q) || s.kelas.toLowerCase().includes(q)
  );
  renderSantriTable(filtered);
}

function kirimWAQuick(nama) {
  switchModalTab('wa');
  setTimeout(() => {
    const el = document.getElementById('waSantri');
    if (el) { el.value = nama; el.focus(); }
  }, 200);
}

// ── LAPORAN FORM ─────────────────────────────────────────────
function buatLaporan(e) {
  e.preventDefault();
  showToast('✅ Laporan berhasil disimpan!');
  e.target.reset();
}

// ── WA NOTIFIKASI ─────────────────────────────────────────────
function previewWA() {
  const nomor = document.getElementById('waNumber').value;
  const nama = document.getElementById('waSantri').value;
  const periode = document.getElementById('waPeriode').value;
  const pesan = document.getElementById('waPesan').value;
  const preview = document.getElementById('waPreview');

  if (!nama) { showToast('⚠️ Masukkan nama santri terlebih dahulu'); return; }

  const today = new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  preview.innerHTML = `
    <strong>📱 Preview Pesan WhatsApp</strong><br><br>
    Assalamu'alaikum Warahmatullahi Wabarakatuh 🌙<br><br>
    Kepada Yth. Bapak/Ibu Wali Santri <strong>${nama}</strong><br><br>
    Berikut kami sampaikan <strong>Laporan ${periode}</strong> putra/putri Anda:<br><br>
    📊 <strong>Ringkasan Laporan</strong><br>
    ✅ Hafalan: Progres sesuai target<br>
    ✅ Kehadiran Sholat: Sangat Baik<br>
    ✅ Akhlak & Perilaku: Baik<br>
    ✅ Kegiatan Belajar: Aktif & Bersemangat<br><br>
    ${pesan ? `💬 <em>${pesan}</em><br><br>` : ''}
    Semoga putra/putri Anda senantiasa diberikan kemudahan dalam menuntut ilmu. 🤲<br><br>
    Wassalamu'alaikum Warahmatullahi Wabarakatuh<br>
    <em>— Tim Pesantren Monitor</em><br>
    <small style="color:#888">${today}</small>
  `;
  preview.classList.add('show');
}

function kirimWA(e) {
  e.preventDefault();
  const nomor = document.getElementById('waNumber').value.replace(/\D/g, '');
  const nama = document.getElementById('waSantri').value;
  const periode = document.getElementById('waPeriode').value;
  const pesan = document.getElementById('waPesan').value;

  if (!nomor || nomor.length < 10) { showToast('⚠️ Masukkan nomor WhatsApp yang valid'); return; }

  const today = new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const msg = encodeURIComponent(
    `Assalamu'alaikum Warahmatullahi Wabarakatuh 🌙\n\n` +
    `Kepada Yth. Bapak/Ibu Wali Santri *${nama}*\n\n` +
    `Berikut kami sampaikan *Laporan ${periode}* putra/putri Anda:\n\n` +
    `📊 *Ringkasan Laporan*\n` +
    `✅ Hafalan: Progres sesuai target\n` +
    `✅ Kehadiran Sholat: Sangat Baik\n` +
    `✅ Akhlak & Perilaku: Baik\n` +
    `✅ Kegiatan Belajar: Aktif & Bersemangat\n\n` +
    (pesan ? `💬 ${pesan}\n\n` : '') +
    `Semoga putra/putri Anda senantiasa diberikan kemudahan dalam menuntut ilmu. 🤲\n\n` +
    `Wassalamu'alaikum Warahmatullahi Wabarakatuh\n` +
    `— Tim Pesantren Monitor\n${today}`
  );

  // Format nomor: 08xx → 628xx
  const formatted = nomor.startsWith('0') ? '62' + nomor.slice(1) : nomor;
  window.open(`https://wa.me/${formatted}?text=${msg}`, '_blank');
  showToast('📱 Membuka WhatsApp...');
}

// ── CONTACT FORM ─────────────────────────────────────────────
function submitContact(e) {
  e.preventDefault();
  showToast('✅ Pesan berhasil dikirim! Kami akan segera menghubungi Anda.');
  e.target.reset();
}

// ── TOAST ────────────────────────────────────────────────────
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ── KEYBOARD SHORTCUT ────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDashboard();
});

// ── SMOOTH ANCHOR SCROLL ─────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── WA CHAT ANIMATION ────────────────────────────────────────
function animateWAChat() {
  const msgs = document.querySelectorAll('.wa-msg');
  msgs.forEach((msg, i) => {
    msg.style.opacity = '0';
    msg.style.transform = 'translateY(10px)';
    setTimeout(() => {
      msg.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      msg.style.opacity = '1';
      msg.style.transform = 'translateY(0)';
    }, i * 600 + 500);
  });
}

const waObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { animateWAChat(); waObserver.unobserve(entry.target); }
  });
}, { threshold: 0.5 });
const phoneMockup = document.querySelector('.phone-mockup');
if (phoneMockup) waObserver.observe(phoneMockup);

// ── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateActiveNav();
  renderSantriTable(santriData);
});
