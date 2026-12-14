/**
 * ============================================================================
 * KONFIGURASI WEBSITE ULANG TAHUN (SEMI-DINAMIS)
 * ============================================================================
 * Cukup edit file ini untuk mengganti nama, tanggal, daftar foto, surat,
 * maupun catatan manis tanpa perlu mengubah file HTML atau CSS.
 *
 * Cara mengganti foto dummy:
 * 1. Taruh foto asli Asa di folder `assets/photos/` (misal: `asa-1.jpg`)
 * 2. Ganti bagian `src: "./assets/photos/photo-1.svg"` menjadi
 *    `src: "./assets/photos/asa-1.jpg"`
 * ============================================================================
 */

window.BIRTHDAY_CONFIG = {
  // 1. Data Pasangan & Pengirim
  recipient: {
    fullName: "Asa Ahadiyatul Khumaira",
    nickname: "Asa",
    badgeText: "28 December • Pastel Keepsake",
    heroSubtitle:
      "A tiny pastel corner yang berisi tempat semua senyuman, kenangan, dan wish terbaik dari orang-orang terdekat kamu made just for you di hari ulang tahunmu.",
  },
  sender: {
    name: "Your Favorite Person", // Ganti dengan namamu, misal: "Dari [Namamu]"
    signature: "With all my love,",
  },

  // 2. Pengaturan Tanggal (Otomatis menghitung countdown ke 28 Desember)
  dates: {
    birthdayMonth: 12, // 12 = Desember
    birthdayDay: 28,   // Tanggal 28
    // Opsional: isi format "YYYY-MM-DD" jika ingin menampilkan hitungan hari bersama.
    // Isi null jika tidak ingin ditampilkan.
    togetherSince: null,
    togetherLabel: "Days knowing & loving you",
  },

  // 3. Amplop Pembuka (Layar Awal)
  envelope: {
    toLabel: "For Asa Ahadiyatul Khumaira",
    title: "A Little Birthday Letter",
    subtitle: "Ketuk segel hati untuk membuka kejutan pastelmu",
    buttonText: "Open Surprise ✨",
  },

  // 4. Galeri Polaroid (Sementara pakai 6 foto dummy SVG lokal)
  // category yang didukung: "favorit", "momen", "candid"
  photos: [
    {
      src: "./assets/photos/photo-1.JPG",
      caption: "My favorite view",
      story:
        "Placeholder #1 — Nanti ganti dengan foto Asa yang paling kamu suka. Senyum yang selalu bikin hari terasa lebih ringan.",
      date: "Favorite Portrait",
      category: "favorit",
      tapeColor: "pink",
      tilt: -2.2,
    },
    {
      src: "./assets/photos/IMG_1143.JPG",
      caption: "Sweet coffee & slow talks",
      story:
        "Placeholder #2 — Momen santai ngobrol berdua sambil minum sesuatu yang manis. Hal sederhana selalu terasa spesial kalau sama kamu.",
      date: "Little Date",
      category: "momen",
      tapeColor: "cream",
      tilt: 1.8,
    },
    {
      src: "./assets/photos/photo-3.JPG",
      caption: "Softest bloom",
      story:
        "Placeholder #3 — Seperti warna pastel pink kesukaanmu, kehadiranmu selalu membawa hangat dan tenang.",
      date: "Pastel Mood",
      category: "favorit",
      tapeColor: "lavender",
      tilt: -1.4,
    },
    {
      src: "./assets/photos/photo-4.JPG",
      caption: "Chasing golden hour",
      story:
        "Placeholder #4 — Jalan sore dan langit senja yang cantik, tapi tetap kalah cantik sama orang di sampingku.",
      date: "Adventure",
      category: "momen",
      tapeColor: "mint",
      tilt: 2.3,
    },
    {
      src: "./assets/photos/photo-5.jpg",
      caption: "Caught in a candid smile",
      story:
        "Placeholder #5 — Foto candid yang nggak sengaja kepencet tapi malah jadi salah satu momen paling gemas.",
      date: "Candid Snap",
      category: "candid",
      tapeColor: "pink",
      tilt: -1.9,
    },
    {
      src: "./assets/photos/photo-6.svg",
      caption: "28 December Magic",
      story:
        "Placeholder #6 — Hari spesialmu, Asa! Semoga setiap tahun barumu dipenuhi tawa, ketenangan, dan hal-hal baik.",
      date: "28 Desember",
      category: "favorit",
      tapeColor: "lavender",
      tilt: 1.5,
    },
  ],

  // 5. Kue Ulang Tahun Interaktif (Sensor Tiupan Suara / Desibel)
  cake: {
    title: "Make a Birthday Wish",
    subtitle:
      "Tekan atau tahan tombol mikrofon lalu tiup ke arah HP hingga menyentuh target desibel! Untuk menyalakan lilin lagi, cukup tekan kuenya.",
    blowThresholdDb: 72, // Target desibel (skala 25-100 dB) untuk memadamkan lilin
    surpriseTitle: "Happy Birthday, Asa! 🎀",
    surpriseMessage:
      "Semoga di umur yang baru ini, langkahmu selalu dimudahkan, hatimu selalu dijaga, dan semua impian kecil maupun besarmu pelan-pelan jadi nyata. You deserve the softest happiness in the world.",
  },

  // 6. Toples Catatan Manis ("Jar of Sweet Notes")
  sweetNotes: [
    "Caramu tersenyum bahkan di hari yang capek selalu bikin suasana langsung hangat.",
    "You make ordinary days feel like my favorite little chapter.",
    "Aku suka caramu memperhatikan hal-hal kecil yang sering dilewatkan orang lain.",
    "Terima kasih sudah jadi Asa yang sabar, tulus, dan tetap kuat sampai hari ini.",
    "Your laugh is honestly my favorite sound in the entire universe.",
    "Bersamamu, diam pun nggak pernah terasa canggung—selalu nyaman.",
    "Jangan pernah ragu sama dirimu sendiri, ya. You are doing amazingly well.",
    "Semoga di tanggal 28 Desember ini dan seterusnya, kamu selalu dikelilingi cinta yang lembut.",
  ],

  // 7. Surat Ulang Tahun Utama (Tiap elemen array = 1 paragraf)
  letter: {
    heading: "Dear Asa Ahadiyatul Khumaira,",
    paragraphs: [
      "Selamat ulang tahun yang ke-sekian kalinya untuk seseorang yang kehadirannya selalu berhasil bikin hari-hari terasa lebih berwarna—terutama dengan nuansa lembut seperti pastel pink favoritmu.",
      "Terima kasih sudah bertahan, bertumbuh, dan tetap menjadi pribadi yang hangat sampai di titik ini. I hope today reminds you of how deeply loved, appreciated, and cherished you are.",
      "Kalau nanti ada hari-hari yang terasa berat, ingat ya: kamu nggak harus selalu kuat sendirian. Akan selalu ada ruang hangat untukmu beristirahat, bercerita, dan jadi dirimu apa adanya.",
      "Happy 28th December, Asa. Semoga tahun baru dalam hidupmu membawa lebih banyak senyum, perjalanan seru, kesehatan, dan kebahagiaan yang nggak ada habisnya.",
    ],
  },

  // 8. Musik Latar Lembut (Web Audio Music-Box)
  music: {
    enabledByDefault: false, // browser modern melarang autoplay sebelum interaksi; tombol play tetap tersedia
  },

  // 9. Konfigurasi Firebase Spark (Dinamis untuk Jar of Sweet Notes & kirim.html)
  firebase: {
    enabled: true,
    collectionName: "friend_wishes",
    // false = ucapan & foto teman wajib Anda setujui (ubah ke true) di Firebase Console sebelum tampil
    defaultApproved: false,
    config: {
      apiKey: "AIzaSyBoVfKjew9P2HyZcicY9f2ndysrAiKGkt4",
      authDomain: "cacacu.firebaseapp.com",
      projectId: "cacacu",
      storageBucket: "cacacu.firebasestorage.app",
      messagingSenderId: "205692287350",
      appId: "1:205692287350:web:4c0f7d7406d914305a6257",
    },
  },
};
