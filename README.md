# 🎀 Blush & Blossom — Birthday Keepsake Website

Website ulang tahun statis & semi-dinamis bertema **Pastel Pink Scrapbook** untuk **Asa Ahadiyatul Khumaira** (**28 Desember**), siap langsung dijalankan di **GitHub Pages** tanpa proses build.

## ✨ Fitur Utama
- **Wax-Seal Envelope Intro:** Amplop pembuka interaktif bersegel hati sebelum masuk ke halaman utama.
- **Smart Countdown (28 Desember):** Menghitung mundur otomatis ke tanggal 28 Desember setiap tahun, dan otomatis berubah menjadi *Birthday Day Mode* saat tanggal 28 Desember tiba.
- **Galeri Polaroid & Lightbox:** Bingkai foto polaroid berhias *washi tape* pastel, filter kategori (`All Moments`, `Favorit`, `Momen`, `Candid`), dan modal cerita di balik tiap foto.
- **Kue Ulang Tahun Interaktif:** 5 lilin yang bisa ditiup satu per satu atau sekaligus untuk memicu konfeti pastel & ucapan kejutan.
- **Jar of Sweet Notes (Semi-Dinamis via Firebase Spark):** Gabungan catatan manis dari Anda + ucapan & foto kiriman teman-teman Asa yang sudah Anda *approve* di Firestore.
- **Halaman Upload Khusus Teman (`kirim.html`):** Form terpisah agar teman Asa bisa mengirim ucapan & foto (otomatis dikompres di browser) tanpa mengganggu kejutan di halaman utama.
- **Responsif Khusus iPhone 15:** Mendukung `100dvh`, `safe-area-inset`, `-webkit-backdrop-filter`, dan input `16px` agar Safari iOS tidak auto-zoom saat mengetik.
- **Love Letter & 28 Dec Wish Box:** Surat ulang tahun personal plus kotak harapan yang bisa disimpan dan disalin teksnya.
- **Music-Box Lembut (Opsional):** Melodi *Happy Birthday* berbasis Web Audio API (tanpa perlu file MP3 eksternal).

---

## 🖼️ Cara Mengganti Foto Dummy dengan Foto Asli

Saat ini galeri menggunakan 6 ilustrasi dummy di folder `assets/photos/` (`photo-1.svg` s.d. `photo-6.svg`).

1. Masukkan foto-foto asli Asa ke folder `assets/photos/` (format `.jpg`, `.jpeg`, `.png`, atau `.webp` — rasio potret `4:5` atau `3:4` paling pas di bingkai polaroid).
2. Buka file `js/config.js` dan ubah bagian `photos`:
   ```javascript
   {
     src: "./assets/photos/asa-senyum.jpg", // ganti nama file di sini
     caption: "Senyum favoritku",
     story: "Cerita singkat tentang momen foto ini...",
     date: "Desember 2026",
     category: "favorit", // pilihan: "favorit", "momen", atau "candid"
     tapeColor: "pink",   // pilihan: "pink", "cream", "lavender", "mint"
     tilt: -2.2,
   }
   ```
3. Anda juga bisa menambah atau mengurangi jumlah foto di array `photos` sesuai keinginan.

---

## ✏️ Personalisasi Konten Lainnya

Semua teks personal cukup diedit di satu file **`js/config.js`**:
- `recipient`: Nama lengkap, nama panggilan, badge, dan subjudul hero.
- `sender`: Nama pengirim dan kalimat penutup surat.
- `dates.togetherSince`: Isi `"YYYY-MM-DD"` jika ingin memunculkan badge jumlah hari bersama, atau biarkan `null`.
- `sweetNotes`: Daftar pujian/alasan sayang untuk fitur *Jar of Sweet Notes*.
- `letter.paragraphs`: Paragraf surat ulang tahun utama.

---

## 🔥 Setup Firebase Firestore & Moderasi Ucapan Teman

Proyek ini sudah terhubung dengan konfigurasi Firebase **`cacacu`** (Spark Plan / Gratis) di `js/config.js`. Anda tidak perlu membuat tabel secara manual karena Firestore otomatis membuat koleksi `friend_wishes` saat ucapan pertama masuk.

### 1. Pasang Aturan Keamanan (`firestore.rules`)
1. Buka [Firebase Console](https://console.firebase.google.com/) → pilih proyek **`cacacu`**.
2. Masuk ke **Build → Firestore Database → Rules**.
3. Salin seluruh isi file **`firestore.rules`** dari proyek ini ke editor Rules tersebut, lalu klik **Publish**.

### 2. Bagikan Link Form ke Teman-Teman Asa
Setelah deploy ke GitHub Pages, Anda memiliki **2 halaman terpisah**:
- **Untuk Asa (Halaman Utama):** `https://<username-kamu>.github.io/<nama-repo>/`
- **Untuk Teman-Teman Asa (Form Upload):** `https://<username-kamu>.github.io/<nama-repo>/kirim.html`

### 3. Cara Approve Foto & Ucapan Teman
Setiap kiriman dari `kirim.html` otomatis berstatus `approved: false` agar Anda bisa menyaringnya dulu:
1. Buka **Firebase Console → Firestore Database → Data → `friend_wishes`**.
2. Klik dokumen kiriman teman yang ingin ditampilkan (bisa lihat nama, ucapan, dan `photoData`).
3. Ubah nilai field **`approved`** dari `false` menjadi **`true`**, lalu klik **Update**.
4. Ucapan & foto tersebut langsung muncul secara dinamis di **Jar of Sweet Notes** pada `index.html`!

---

## 💻 Menjalankan Secara Lokal

Di dalam folder proyek ini, jalankan salah satu perintah berikut:

```bash
python3 -m http.server 8080
```
Lalu buka `http://localhost:8080` di browser.

---

## 🚀 Cara Deploy ke GitHub Pages

1. Buat repository baru di GitHub (misal: `cacicu-gemini`).
2. Upload atau push seluruh isi folder ini ke branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial pastel birthday website for Asa"
   git branch -M main
   git remote add origin https://github.com/<username-kamu>/<nama-repo>.git
   git push -u origin main
   ```
3. Di halaman repository GitHub, buka **Settings** → **Pages**.
4. Pada bagian **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` dan folder `/ (root)`
5. Klik **Save**. Tunggu 1–2 menit, lalu website siap diakses di `https://<username-kamu>.github.io/<nama-repo>/`!
