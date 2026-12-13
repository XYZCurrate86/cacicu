import { compressImageFile, submitFriendWish } from "./firebase-service.js";

const $ = (id) => document.getElementById(id);

let compressedPhotoData = "";

function initPetals() {
  const layer = $("petals-layer");
  if (!layer) return;
  for (let i = 0; i < 10; i += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.animationDuration = `${10 + Math.random() * 8}s`;
    petal.style.animationDelay = `${Math.random() * 6}s`;
    layer.appendChild(petal);
  }
}

function showFeedback(text, isError = true) {
  const el = $("form-feedback");
  el.textContent = text;
  el.classList.remove("hidden");
  el.classList.toggle("is-error", isError);
}

function clearFeedback() {
  const el = $("form-feedback");
  el.textContent = "";
  el.classList.add("hidden");
}

function resetPhotoSelection() {
  compressedPhotoData = "";
  $("friend-photo").value = "";
  $("photo-caption").value = "";
  $("photo-preview-wrap").classList.add("hidden");
  $("caption-group").classList.add("hidden");
  $("photo-preview-img").src = "";
}

function initForm() {
  const form = $("friend-wish-form");
  const msgInput = $("friend-message");
  const charCount = $("message-char-count");
  const photoInput = $("friend-photo");
  const submitBtn = $("submit-wish-btn");

  const cfg = window.BIRTHDAY_CONFIG;
  if (cfg?.recipient?.fullName) {
    $("kirim-recipient-name").textContent = cfg.recipient.fullName;
  }

  msgInput.addEventListener("input", () => {
    charCount.textContent = `${msgInput.value.length} / 500`;
  });

  photoInput.addEventListener("change", async (e) => {
    clearFeedback();
    const file = e.target.files?.[0];
    if (!file) {
      resetPhotoSelection();
      return;
    }

    try {
      $("photo-size-info").textContent = "Mengompres foto...";
      $("photo-preview-wrap").classList.remove("hidden");
      compressedPhotoData = await compressImageFile(file, 800, 0.74);

      const kb = Math.round((compressedPhotoData.length * 0.75) / 1024);
      $("photo-preview-img").src = compressedPhotoData;
      $("photo-size-info").textContent = `Foto siap dikirim (~${kb} KB)`;
      $("caption-group").classList.remove("hidden");
    } catch (err) {
      resetPhotoSelection();
      showFeedback(err.message || "Gagal memproses foto.", true);
    }
  });

  $("remove-photo-btn").addEventListener("click", resetPhotoSelection);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearFeedback();

    const senderName = $("friend-name").value.trim();
    const relation = $("friend-relation").value.trim();
    const message = msgInput.value.trim();
    const photoCaption = $("photo-caption").value.trim();

    if (!senderName) {
      showFeedback("Isi namamu dulu ya 🌸", true);
      $("friend-name").focus();
      return;
    }
    if (!message) {
      showFeedback("Tulis ucapan untuk Asa dulu ya 💌", true);
      msgInput.focus();
      return;
    }

    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Mengirim ke toples Asa...";

    try {
      await submitFriendWish({
        senderName,
        relation,
        message,
        photoData: compressedPhotoData,
        photoCaption,
      });

      form.reset();
      charCount.textContent = "0 / 500";
      resetPhotoSelection();
      form.classList.add("hidden");
      $("kirim-success").classList.remove("hidden");
    } catch (err) {
      showFeedback(
        err?.message || "Gagal mengirim ucapan. Pastikan Firestore Rules sudah di-publish.",
        true
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });

  $("send-another-btn").addEventListener("click", () => {
    $("kirim-success").classList.add("hidden");
    form.classList.remove("hidden");
    clearFeedback();
  });
}

initPetals();
initForm();
