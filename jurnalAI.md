# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** [Gibran Maulana]

**Kelas:** [11]

**Nama Proyek:** Pesantren Monitor — Sistem Monitoring Kegiatan Santri

**Link Vercel:** [Tautan Live Vercel]

---

## 1. Definisi Stack & Arsitektur

*Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode. Seorang arsitek perangkat lunak harus tahu alat apa yang dipakai dan di mana meletakkannya.*

- **Lingkungan Pengembangan:** ReactJS dengan Vite (v8)
- **Routing:** Single Page — navigasi antar section menggunakan smooth scroll (`scrollIntoView`) tanpa `react-router-dom`, karena semua konten berada dalam satu halaman
- **Styling:** CSS Murni (`style.css` di root project) yang di-import langsung ke `main.jsx`, ditambah `index.css` khusus untuk komponen React seperti inline edit row, confirm dialog, dan animasi modal
- **Manajemen State:** `useState` untuk data santri, status modal, dan toast notifikasi; `useEffect` untuk side effect seperti scroll listener, particles, dan IntersectionObserver
- **AI Code Editor / LLM Assistant:** Kiro (berbasis Claude)

**Alasan Pemisahan Komponen:**

*Komponen dipecah berdasarkan section halaman dan tanggung jawab fungsional. Setiap section website berdiri sendiri sebagai komponen agar mudah dirawat dan tidak saling mengganggu state satu sama lain.*

Struktur folder `src/components`:

```
src/
├── components/
│   ├── Navbar.jsx       → navigasi floating dengan efek scroll & hamburger mobile
│   ├── Hero.jsx         → landing section dengan counter animasi
│   ├── About.jsx        → profil pesantren dengan scroll reveal
│   ├── Monitoring.jsx   → tab mingguan/bulanan/semester dengan progress bar
│   ├── Gallery.jsx      → grid galeri dengan hover overlay
│   ├── Notifikasi.jsx   → mockup WhatsApp + fitur kirim notifikasi
│   ├── Contact.jsx      → form hubungi kami
│   ├── Footer.jsx       → footer dengan navigasi dan sosial media
│   ├── Dashboard.jsx    → modal utama dengan 3 tab: Data Santri, Laporan, Kirim WA
│   └── Toast.jsx        → notifikasi pop-up global
├── data/
│   └── santriData.js    → data awal 10 santri + konstanta kelas & akhlak
├── hooks/
│   └── useReveal.js     → custom hook IntersectionObserver untuk animasi scroll reveal
├── App.jsx              → root component, menyimpan state global santri
└── main.jsx             → entry point, import style.css dari root
```

> Pemisahan ini mengikuti prinsip **Single Responsibility** — setiap komponen hanya mengurus satu bagian tampilan. State data santri disimpan di `App.jsx` (lifting state up) agar bisa diakses oleh `Dashboard.jsx` dan komponen lain yang membutuhkan data yang sama tanpa prop drilling berlebihan.

---

## 2. Strategi Prompting

*Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI. Tuliskan 1 atau 2 prompt andalan yang kamu gunakan untuk membangun fitur kompleks.*

**Prompt 1 (Fokus pada Fitur & UI):**

> "Buatkan saya website untuk memonitoring kegiatan santri, mingguan, bulanan, dan semester, dan didalamnya bisa mengirimkan notifikasi monitoring kepada wali santri dengan via WhatsApp, dengan style yang mengambil usung sekolah modern. Website harus responsive untuk desktop dan mobile dengan animasi smooth dan UI premium."

**Prompt 2 (Fokus pada Integrasi React & CRUD):**

> "Tolong sambungkan react.jsx nya dengan file index.html dan style.css yang tadi dibuat diawal. Tambahkan fungsi untuk mengganti nama dan data santri."

**Hasil Evaluasi Prompt:**

> Prompt pertama menghasilkan struktur HTML, CSS, dan JS vanilla yang lengkap dalam sekali jalan — termasuk navbar glassmorphism, hero section dengan particles, monitoring tabs, gallery grid, mockup WhatsApp, dan dashboard modal. AI langsung memahami konsep "classic modern" dan "premium social media feel" yang diminta.
>
> Prompt kedua membutuhkan sedikit klarifikasi karena ada dua file `index.html` (satu di root, satu di folder Vite). AI kemudian memilih strategi yang tepat: mengimpor `style.css` dari root langsung ke `main.jsx` Vite, sehingga tidak perlu menduplikasi CSS. Fitur CRUD (tambah, edit, hapus santri) diimplementasikan dengan inline editing langsung di dalam tabel menggunakan React state.

---

## 3. Log Problem Solving

*Programmer sejati belajar dari error warna merah. Ceritakan minimal 1 masalah/bug paling menantang yang kamu temui selama satu pekan ini.*

- **Deskripsi Error / Bug:**

    > Saat mencoba membuat project Vite React dengan perintah `npm create vite@latest`, terminal terus meminta input interaktif (pilih framework, pilih variant) dan tidak bisa dijalankan secara otomatis. Perintah selalu timeout karena menunggu input dari user.

- **Langkah Investigasi:**

    > Dicoba beberapa variasi perintah seperti `npm create vite@latest pesantren-monitor --template react` dan `npx create-vite@latest --template react`, namun keduanya tetap memunculkan prompt interaktif. Ditemukan bahwa Vite versi terbaru memang mengharuskan pemilihan framework secara interaktif dan tidak mendukung flag `--yes` seperti Create React App.

- **Kolaborasi dengan AI:**

    > Karena project Vite sudah terlanjur dibuat secara manual oleh user sebelumnya, AI mengubah strategi: alih-alih membuat project baru, langsung menulis ulang file-file yang sudah ada (`App.jsx`, `main.jsx`, `index.html`) dan menambahkan komponen-komponen baru. AI juga menginstruksikan cara mengimpor `style.css` dari folder root ke dalam project Vite menggunakan path relatif `../../style.css`.

- **Solusi Akhir:**

    > Masalah diselesaikan dengan memanfaatkan project Vite yang sudah ada daripada membuat yang baru. File `main.jsx` dimodifikasi untuk mengimpor CSS dari luar folder project (`import '../../style.css'`), sehingga semua styling lama tetap berfungsi tanpa perlu disalin ulang. Ini memanfaatkan kemampuan Vite yang bisa me-resolve path relatif melewati batas folder project.

---

## 4. Refleksi Pribadi

*Setelah 1 pekan mengerjakan proyek ini dengan metode Vibecoding, pelajaran berharga apa yang kamu dapatkan tentang peran manusia sebagai 'Arsitek' dibandingkan AI sebagai 'Asisten Pengetik'?*

> Proyek Pesantren Monitor mengajarkan bahwa peran manusia dalam Vibecoding bukan sekadar "yang punya ide", tapi benar-benar seorang **arsitek** yang harus membuat keputusan teknis. Ketika AI menghasilkan kode HTML/CSS/JS vanilla yang bagus, saya harus memutuskan apakah akan tetap di vanilla atau migrasi ke React — dan itu keputusan arsitektur yang tidak bisa didelegasikan ke AI.
>
> Yang paling berkesan adalah saat menghubungkan dua "dunia" berbeda: file lama (vanilla) dengan project baru (React/Vite). AI memberikan solusi teknis yang cerdas (import CSS lintas folder), tapi saya yang harus mengevaluasi apakah solusi itu masuk akal untuk jangka panjang atau tidak.
>
> Pelajaran utama: **AI sangat cepat dalam eksekusi, tapi lambat dalam konteks**. AI tidak tahu bahwa file `style.css` sudah ada di root, tidak tahu bahwa project Vite sudah dibuat sebelumnya, dan tidak tahu tujuan akhir dari website ini. Semua konteks itu harus saya berikan melalui prompt yang tepat. Semakin spesifik dan kontekstual prompt yang saya buat, semakin sedikit koreksi yang dibutuhkan — dan itulah inti dari Vibecoding yang efektif.
