/**
 * ============================================================================
 * LOGIKA SEMI-DINAMIS & INTERAKSI SCRAPBOOK
 * ============================================================================
 */
(() => {
  const cfg = window.BIRTHDAY_CONFIG;
  if (!cfg) return;

  const STORAGE_KEYS = {
    openedNotes: "cacicu_asa_opened_notes_v1",
    wishText: "cacicu_asa_wish_v1",
    candlesBlown: "cacicu_asa_candles_blown_v1",
  };

  /* ------------------------------------------------------------------------
   * 1. Helper DOM & Render Konten Awal dari config.js
   * ------------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);

  function hydrateContent() {
    document.title = `Happy Birthday, ${cfg.recipient.fullName} 🎀`;

    $("envelope-to").textContent = cfg.envelope.toLabel;
    $("envelope-title").textContent = cfg.envelope.title;
    $("envelope-subtitle").textContent = cfg.envelope.subtitle;
    $("open-envelope-cta").textContent = cfg.envelope.buttonText;

    $("nav-brand-name").textContent = `${cfg.recipient.nickname}'s Keepsake`;
    $("hero-badge").textContent = cfg.recipient.badgeText;
    $("hero-name").textContent = cfg.recipient.fullName;
    $("hero-subtitle").textContent = cfg.recipient.heroSubtitle;
    $("today-nickname").textContent = cfg.recipient.nickname;

    $("cake-title").textContent = cfg.cake.title;
    $("cake-subtitle").textContent = cfg.cake.subtitle;
    $("cake-surprise-title").textContent = cfg.cake.surpriseTitle;
    $("cake-surprise-message").textContent = cfg.cake.surpriseMessage;

    $("letter-heading").textContent = cfg.letter.heading;
    const letterBody = $("letter-body");
    letterBody.innerHTML = "";
    cfg.letter.paragraphs.forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      letterBody.appendChild(p);
    });

    $("letter-signature").textContent = cfg.sender.signature;
    $("letter-sender").textContent = cfg.sender.name;
    $("footer-name").textContent = cfg.recipient.fullName;

    // Counter hari bersama (opsional)
    if (cfg.dates.togetherSince) {
      const start = new Date(`${cfg.dates.togetherSince}T00:00:00`);
      const now = new Date();
      if (!Number.isNaN(start.getTime()) && now >= start) {
        const diffDays = Math.floor((now - start) / (1000 * 60 * 60 * 24));
        $("together-text").textContent = `${diffDays} ${cfg.dates.togetherLabel}`;
        $("together-pill").classList.remove("hidden");
      }
    }
  }

  /* ------------------------------------------------------------------------
   * 2. Countdown Otomatis Menuju 28 Desember (+ Mode Hari-H)
   * ------------------------------------------------------------------------ */
  function isBirthdayToday(now) {
    return (
      now.getMonth() + 1 === cfg.dates.birthdayMonth &&
      now.getDate() === cfg.dates.birthdayDay
    );
  }

  function updateCountdown() {
    const now = new Date();
    const grid = $("countdown-grid");
    const banner = $("birthday-today-banner");
    const label = $("countdown-label");

    if (isBirthdayToday(now)) {
      grid.classList.add("hidden");
      label.textContent = "Special Day Mode • 28 December 🎉";
      banner.classList.remove("hidden");
      return;
    }

    grid.classList.remove("hidden");
    banner.classList.add("hidden");

    let targetYear = now.getFullYear();
    const targetThisYear = new Date(
      targetYear,
      cfg.dates.birthdayMonth - 1,
      cfg.dates.birthdayDay,
      0,
      0,
      0
    );

    if (now > targetThisYear) {
      targetYear += 1;
    }

    const targetDate = new Date(
      targetYear,
      cfg.dates.birthdayMonth - 1,
      cfg.dates.birthdayDay,
      0,
      0,
      0
    );

    const diffMs = Math.max(0, targetDate - now);
    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    $("cd-days").textContent = String(days).padStart(2, "0");
    $("cd-hours").textContent = String(hours).padStart(2, "0");
    $("cd-mins").textContent = String(mins).padStart(2, "0");
    $("cd-secs").textContent = String(secs).padStart(2, "0");
    label.textContent = `Counting down to 28 December ${targetYear} ✨`;
  }

  /* ------------------------------------------------------------------------
   * 3. Konfeti Pastel (Canvas) & Kelopak Bunga Mengambang
   * ------------------------------------------------------------------------ */
  const confettiCanvas = $("confetti-canvas");
  const ctx = confettiCanvas.getContext("2d");
  let particles = [];
  let confettiRunning = false;

  function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  function launchConfetti(count = 95) {
    const colors = ["#ff9ebb", "#ffc2d1", "#ffe5ec", "#e2cfea", "#fff1c9", "#f48fb1"];
    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * confettiCanvas.width,
        y: -15 - Math.random() * 140,
        size: 6 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: 2.1 + Math.random() * 3.2,
        speedX: (Math.random() - 0.5) * 2.4,
        rot: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 8,
        alpha: 1,
      });
    }
    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(tickConfetti);
    }
  }

  function tickConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles = particles.filter((p) => p.y < confettiCanvas.height + 30 && p.alpha > 0.05);

    particles.forEach((p) => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.rot += p.rotSpeed;
      if (p.y > confettiCanvas.height * 0.82) {
        p.alpha -= 0.025;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.6);
      ctx.restore();
    });

    if (particles.length > 0) {
      requestAnimationFrame(tickConfetti);
    } else {
      confettiRunning = false;
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  function initPetals() {
    const layer = $("petals-layer");
    const totalPetals = 14;
    for (let i = 0; i < totalPetals; i += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}vw`;
      petal.style.animationDuration = `${9 + Math.random() * 9}s`;
      petal.style.animationDelay = `${Math.random() * 8}s`;
      petal.style.transform = `scale(${0.7 + Math.random() * 0.6})`;
      layer.appendChild(petal);
    }
  }

  /* ------------------------------------------------------------------------
   * 4. Amplop Pembuka (Wax-Seal Gate)
   * ------------------------------------------------------------------------ */
  function initEnvelopeGate() {
    const gate = $("envelope-gate");
    const visual = $("envelope-visual");
    const openTriggers = [$("open-envelope-btn"), $("open-envelope-cta")];
    document.body.classList.add("gate-locked");

    function openEnvelope() {
      visual.classList.add("opening");
      setTimeout(() => {
        gate.classList.add("is-opened");
        gate.setAttribute("aria-hidden", "true");
        document.body.classList.remove("gate-locked");
        launchConfetti(isBirthdayToday(new Date()) ? 130 : 70);
      }, 360);
    }

    openTriggers.forEach((btn) => btn.addEventListener("click", openEnvelope));
  }

  /* ------------------------------------------------------------------------
   * 5. Music-Box Lembut via Web Audio API (Tanpa File MP3 Eksternal)
   * ------------------------------------------------------------------------ */
  let audioCtx = null;
  let musicTimer = null;
  let isPlayingMusic = false;

  const MELODY_NOTES = [
    [261.63, 0.35], [261.63, 0.2], [293.66, 0.55], [261.63, 0.55], [349.23, 0.55], [329.63, 0.95],
    [261.63, 0.35], [261.63, 0.2], [293.66, 0.55], [261.63, 0.55], [392.0, 0.55], [349.23, 0.95],
    [261.63, 0.35], [261.63, 0.2], [523.25, 0.55], [440.0, 0.55], [349.23, 0.5], [329.63, 0.5], [293.66, 0.9],
    [466.16, 0.35], [466.16, 0.2], [440.0, 0.55], [349.23, 0.55], [392.0, 0.55], [349.23, 1.15],
  ];

  function playTone(freq, duration) {
    if (!audioCtx || !isPlayingMusic) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;

    const now = audioCtx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  function initMusicToggle() {
    const btn = $("music-toggle");
    const label = $("music-label");
    let step = 0;

    function scheduleNextNote() {
      if (!isPlayingMusic) return;
      const [freq, dur] = MELODY_NOTES[step];
      playTone(freq, dur);
      step = (step + 1) % MELODY_NOTES.length;
      const pause = step === 0 ? 1100 : dur * 1000;
      musicTimer = setTimeout(scheduleNextNote, pause);
    }

    btn.addEventListener("click", () => {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      isPlayingMusic = !isPlayingMusic;
      btn.classList.toggle("is-playing", isPlayingMusic);
      btn.setAttribute("aria-pressed", String(isPlayingMusic));

      if (isPlayingMusic) {
        label.textContent = "Pause Music";
        step = 0;
        scheduleNextNote();
      } else {
        label.textContent = "Play Music";
        clearTimeout(musicTimer);
      }
    });
  }

  /* ------------------------------------------------------------------------
   * 6. Galeri Polaroid & Lightbox Modal
   * ------------------------------------------------------------------------ */
  let activeFilter = "all";
  let currentFilteredPhotos = [...cfg.photos];
  let currentLightboxIndex = 0;

  function renderGallery(filter = "all") {
    activeFilter = filter;
    const grid = $("polaroid-grid");
    grid.innerHTML = "";

    currentFilteredPhotos =
      filter === "all"
        ? [...cfg.photos]
        : cfg.photos.filter((item) => item.category === filter);

    currentFilteredPhotos.forEach((photo, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "polaroid-card";
      card.style.setProperty("--tilt", `${photo.tilt || 0}deg`);
      card.setAttribute("aria-label", `Buka foto: ${photo.caption}`);

      const tape = document.createElement("span");
      tape.className = `washi-tape ${photo.tapeColor || "pink"}`;
      tape.setAttribute("aria-hidden", "true");

      const wrap = document.createElement("div");
      wrap.className = "polaroid-photo-wrap";

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption;
      img.loading = "lazy";
      wrap.appendChild(img);

      const caption = document.createElement("p");
      caption.className = "polaroid-caption";
      caption.textContent = photo.caption;

      const date = document.createElement("span");
      date.className = "polaroid-date";
      date.textContent = photo.date;

      card.append(tape, wrap, caption, date);
      card.addEventListener("click", () => openLightbox(index));
      grid.appendChild(card);
    });
  }

  function openLightbox(index) {
    if (currentFilteredPhotos.length === 0) return;
    currentLightboxIndex = index;
    $("lightbox-prev").classList.remove("hidden");
    $("lightbox-next").classList.remove("hidden");
    updateLightboxContent();
    $("lightbox").classList.remove("hidden");
  }

  function openSinglePhotoLightbox(item) {
    if (!item || !item.src) return;
    $("lightbox-prev").classList.add("hidden");
    $("lightbox-next").classList.add("hidden");
    $("lightbox-img").src = item.src;
    $("lightbox-img").alt = item.caption || "Foto ucapan teman";
    $("lightbox-date").textContent = item.date || "Friend Note";
    $("lightbox-caption").textContent = item.caption || "";
    $("lightbox-story").textContent = item.story || "";
    $("lightbox").classList.remove("hidden");
  }

  function closeLightbox() {
    $("lightbox").classList.add("hidden");
  }

  function updateLightboxContent() {
    const item = currentFilteredPhotos[currentLightboxIndex];
    if (!item) return;
    $("lightbox-img").src = item.src;
    $("lightbox-img").alt = item.caption;
    $("lightbox-date").textContent = item.date;
    $("lightbox-caption").textContent = item.caption;
    $("lightbox-story").textContent = item.story;
  }

  function initGalleryAndLightbox() {
    renderGallery("all");

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderGallery(btn.dataset.filter);
      });
    });

    $("lightbox-close").addEventListener("click", closeLightbox);
    $("lightbox-backdrop").addEventListener("click", closeLightbox);

    $("lightbox-prev").addEventListener("click", () => {
      currentLightboxIndex =
        (currentLightboxIndex - 1 + currentFilteredPhotos.length) % currentFilteredPhotos.length;
      updateLightboxContent();
    });

    $("lightbox-next").addEventListener("click", () => {
      currentLightboxIndex = (currentLightboxIndex + 1) % currentFilteredPhotos.length;
      updateLightboxContent();
    });

    document.addEventListener("keydown", (e) => {
      if ($("lightbox").classList.contains("hidden")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") $("lightbox-prev").click();
      if (e.key === "ArrowRight") $("lightbox-next").click();
    });
  }

  /* ------------------------------------------------------------------------
   * 7. Kue Ulang Tahun Interaktif (Tiup Lilin)
   * ------------------------------------------------------------------------ */
  function initBirthdayCake() {
    const candles = Array.from(document.querySelectorAll(".candle"));
    const blowBtn = $("blow-candles-btn");
    const relightBtn = $("relight-candles-btn");
    const surpriseBox = $("cake-surprise");

    function checkAllBlown(celebrate = true) {
      const allBlown = candles.every((c) => c.classList.contains("blown"));
      if (allBlown) {
        surpriseBox.classList.remove("hidden");
        blowBtn.classList.add("hidden");
        relightBtn.classList.remove("hidden");
        localStorage.setItem(STORAGE_KEYS.candlesBlown, "1");
        if (celebrate) {
          launchConfetti(110);
        }
      }
    }

    candles.forEach((candle) => {
      const blowSingle = () => {
        if (!candle.classList.contains("blown")) {
          candle.classList.add("blown");
          checkAllBlown(true);
        }
      };
      candle.addEventListener("click", blowSingle);
      candle.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          blowSingle();
        }
      });
    });

    blowBtn.addEventListener("click", () => {
      candles.forEach((c) => c.classList.add("blown"));
      checkAllBlown(true);
    });

    relightBtn.addEventListener("click", () => {
      candles.forEach((c) => c.classList.remove("blown"));
      surpriseBox.classList.add("hidden");
      blowBtn.classList.remove("hidden");
      relightBtn.classList.add("hidden");
      localStorage.removeItem(STORAGE_KEYS.candlesBlown);
    });

    // Pulihkan state lilin jika pernah ditiup sebelumnya
    if (localStorage.getItem(STORAGE_KEYS.candlesBlown) === "1") {
      candles.forEach((c) => c.classList.add("blown"));
      checkAllBlown(false);
    }
  }

  /* ------------------------------------------------------------------------
   * 8. Toples Catatan Manis ("Jar of Sweet Notes" + Firebase Teman)
   * ------------------------------------------------------------------------ */
  function initSweetJar() {
    const NOTE_IDS_KEY = "cacicu_asa_opened_note_ids_v2";
    const counterEl = $("note-counter");
    const senderBadgeEl = $("note-sender-badge");
    const photoBtnEl = $("note-photo-btn");
    const photoImgEl = $("note-photo-img");
    const photoCaptionEl = $("note-photo-caption");
    const textEl = $("note-text");
    const cardEl = $("drawn-note-card");
    const resetBtn = $("reset-jar-btn");
    const jarBtn = $("sweet-jar-btn");
    const filterRowEl = $("jar-filter-row");
    const friendCountEl = $("friend-notes-count");

    const baseNotes = cfg.sweetNotes.map((msg, idx) => ({
      id: `cfg_${idx}`,
      type: "config",
      senderName: cfg.sender.name,
      relation: "Pastel Note",
      message: msg,
      photoData: "",
      photoCaption: "",
    }));

    let allNotes = [...baseNotes];
    let friendNotes = [];
    let jarFilter = "all"; // "all" | "friends"
    let activeNote = null;

    let openedIds = [];
    try {
      const saved = JSON.parse(localStorage.getItem(NOTE_IDS_KEY) || "[]");
      if (Array.isArray(saved)) {
        openedIds = saved.filter((id) => typeof id === "string");
      }
    } catch {
      openedIds = [];
    }

    function getPool() {
      return jarFilter === "friends" ? friendNotes : allNotes;
    }

    function syncCounter() {
      const pool = getPool();
      const poolIds = new Set(pool.map((n) => n.id));
      const openedInPool = openedIds.filter((id) => poolIds.has(id)).length;
      counterEl.textContent = `${openedInPool} / ${pool.length} notes opened`;

      if (pool.length > 0 && openedInPool >= pool.length) {
        resetBtn.classList.remove("hidden");
      } else {
        resetBtn.classList.add("hidden");
      }
    }

    function renderNoteCard(note) {
      activeNote = note;
      if (!note) {
        senderBadgeEl.classList.add("hidden");
        photoBtnEl.classList.add("hidden");
        return;
      }

      if (note.type === "friend") {
        const rel = note.relation ? ` • ${note.relation}` : "";
        senderBadgeEl.textContent = `From ${note.senderName}${rel}`;
        senderBadgeEl.classList.remove("hidden");
      } else {
        senderBadgeEl.textContent = "Sweet Note 🌷";
        senderBadgeEl.classList.remove("hidden");
      }

      if (note.photoData) {
        photoImgEl.src = note.photoData;
        photoImgEl.alt = note.photoCaption || `Foto dari ${note.senderName}`;
        photoCaptionEl.textContent =
          note.photoCaption || `Kenangan dari ${note.senderName} (klik untuk perbesar)`;
        photoBtnEl.classList.remove("hidden");
      } else {
        photoImgEl.src = "";
        photoBtnEl.classList.add("hidden");
      }

      textEl.textContent = note.message;
    }

    photoBtnEl.addEventListener("click", () => {
      if (!activeNote || !activeNote.photoData) return;
      openSinglePhotoLightbox({
        src: activeNote.photoData,
        caption: activeNote.photoCaption || `Dari ${activeNote.senderName}`,
        story: activeNote.message,
        date: activeNote.relation
          ? `${activeNote.senderName} • ${activeNote.relation}`
          : `Dari ${activeNote.senderName}`,
      });
    });

    function animateNoteCard() {
      cardEl.classList.remove("is-drawing");
      void cardEl.offsetWidth;
      cardEl.classList.add("is-drawing");
    }

    if (openedIds.length > 0) {
      const lastNote = allNotes.find((n) => n.id === openedIds[openedIds.length - 1]);
      if (lastNote) renderNoteCard(lastNote);
    }
    syncCounter();

    jarBtn.addEventListener("click", () => {
      const pool = getPool();
      if (pool.length === 0) {
        renderNoteCard(null);
        textEl.textContent = "Belum ada ucapan teman yang disetujui di filter ini.";
        return;
      }

      const remaining = pool.filter((n) => !openedIds.includes(n.id));
      if (remaining.length === 0) {
        renderNoteCard(null);
        textEl.textContent =
          "Semua catatan manis sudah terbuka! Klik 'Acak ulang' di bawah untuk baca lagi dari awal 💗";
        resetBtn.classList.remove("hidden");
        return;
      }

      const pick = remaining[Math.floor(Math.random() * remaining.length)];
      openedIds.push(pick.id);
      localStorage.setItem(NOTE_IDS_KEY, JSON.stringify(openedIds));

      renderNoteCard(pick);
      animateNoteCard();
      syncCounter();

      const poolIds = new Set(pool.map((n) => n.id));
      if (openedIds.filter((id) => poolIds.has(id)).length === pool.length) {
        launchConfetti(55);
      }
    });

    resetBtn.addEventListener("click", () => {
      const poolIds = new Set(getPool().map((n) => n.id));
      openedIds = openedIds.filter((id) => !poolIds.has(id));
      localStorage.setItem(NOTE_IDS_KEY, JSON.stringify(openedIds));
      renderNoteCard(null);
      textEl.textContent = "Toples sudah diacak ulang! Ketuk lagi untuk mengambil catatan baru ✨";
      syncCounter();
    });

    document.querySelectorAll(".jar-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".jar-filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        jarFilter = btn.dataset.jarFilter || "all";
        syncCounter();
      });
    });

    // Muat ucapan & foto teman yang sudah di-approve dari Firebase Firestore
    import("./firebase-service.js")
      .then((mod) => mod.fetchApprovedFriendNotes())
      .then((loaded) => {
        if (!Array.isArray(loaded) || loaded.length === 0) return;
        friendNotes = loaded;
        allNotes = [...friendNotes, ...baseNotes];
        friendCountEl.textContent = String(friendNotes.length);
        filterRowEl.classList.remove("hidden");

        // Pulihkan kartu terakhir jika ternyata berasal dari Firebase
        if (openedIds.length > 0 && !activeNote) {
          const lastNote = allNotes.find((n) => n.id === openedIds[openedIds.length - 1]);
          if (lastNote) renderNoteCard(lastNote);
        }
        syncCounter();
      })
      .catch(() => {
        // Fallback aman: tetap gunakan catatan bawaan config.js
      });
  }

  /* ------------------------------------------------------------------------
   * 9. Kotak Harapan (Wish Box + LocalStorage + Salin Teks)
   * ------------------------------------------------------------------------ */
  function initWishBox() {
    const input = $("wish-input");
    const status = $("wish-status");
    const saveBtn = $("save-wish-btn");
    const copyBtn = $("copy-wish-btn");

    const savedWish = localStorage.getItem(STORAGE_KEYS.wishText);
    if (savedWish) {
      input.value = savedWish;
    }

    saveBtn.addEventListener("click", () => {
      const val = input.value.trim();
      if (!val) {
        status.textContent = "Tulis dulu harapannya sebelum disimpan ya 🌸";
        return;
      }
      localStorage.setItem(STORAGE_KEYS.wishText, val);
      status.textContent = "Harapanmu tersimpan manis di browser ini! 💌";
      launchConfetti(40);
    });

    copyBtn.addEventListener("click", async () => {
      const val = input.value.trim();
      if (!val) {
        status.textContent = "Kotak harapannya masih kosong nih ✨";
        return;
      }
      try {
        await navigator.clipboard.writeText(val);
        status.textContent = "Teks berhasil disalin! Tinggal kirim ke chat ya 📋💗";
      } catch {
        input.select();
        document.execCommand("copy");
        status.textContent = "Teks disalin! Tinggal paste ke chat ya 📋";
      }
    });
  }

  /* ------------------------------------------------------------------------
   * Inisialisasi Utama
   * ------------------------------------------------------------------------ */
  function init() {
    hydrateContent();
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    initPetals();
    initEnvelopeGate();
    initMusicToggle();
    updateCountdown();
    setInterval(updateCountdown, 1000);

    initGalleryAndLightbox();
    initBirthdayCake();
    initSweetJar();
    initWishBox();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
