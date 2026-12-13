/**
 * ============================================================================
 * LAYANAN FIREBASE FIRESTORE (SPARK PLAN - TANPA SERVER / TANPA BUILD)
 * ============================================================================
 * Mengelola pengambilan ucapan & foto yang sudah disetujui (approved == true)
 * serta pengiriman ucapan baru + kompresi foto otomatis di browser.
 */

const FIREBASE_APP_CDN = "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
const FIREBASE_FIRESTORE_CDN = "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

let firestoreSdkPromise = null;
let cachedDb = null;

function getFirebaseSettings() {
  return window.BIRTHDAY_CONFIG?.firebase || null;
}

async function loadSdk() {
  if (!firestoreSdkPromise) {
    firestoreSdkPromise = Promise.all([
      import(FIREBASE_APP_CDN),
      import(FIREBASE_FIRESTORE_CDN),
    ]).then(([appMod, fsMod]) => ({ ...appMod, ...fsMod }));
  }
  return firestoreSdkPromise;
}

async function getDb() {
  if (cachedDb) return cachedDb;
  const fb = getFirebaseSettings();
  if (!fb?.enabled || !fb?.config?.projectId) {
    return null;
  }

  const sdk = await loadSdk();
  const app = sdk.getApps().length > 0 ? sdk.getApp() : sdk.initializeApp(fb.config);
  cachedDb = sdk.getFirestore(app);
  return { db: cachedDb, sdk, collectionName: fb.collectionName || "friend_wishes" };
}

/**
 * Mengambil seluruh catatan & foto teman yang sudah di-approve (approved == true).
 * Diurutkan di sisi klien agar tidak perlu membuat composite index di Firestore.
 */
export async function fetchApprovedFriendNotes() {
  try {
    const conn = await getDb();
    if (!conn) return [];

    const { db, sdk, collectionName } = conn;
    const q = sdk.query(
      sdk.collection(db, collectionName),
      sdk.where("approved", "==", true)
    );
    const snap = await sdk.getDocs(q);

    const items = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      items.push({
        id: docSnap.id,
        type: "friend",
        senderName: String(data.senderName || "Teman Asa"),
        relation: String(data.relation || ""),
        message: String(data.message || ""),
        photoData: String(data.photoData || ""),
        photoCaption: String(data.photoCaption || ""),
        createdAtMs: data.createdAt?.toMillis ? data.createdAt.toMillis() : 0,
      });
    });

    items.sort((a, b) => b.createdAtMs - a.createdAtMs);
    return items;
  } catch (err) {
    console.warn("[Firebase] Gagal memuat ucapan teman (fallback ke catatan bawaan):", err);
    return [];
  }
}

/**
 * Mengompresi file gambar di sisi browser agar ringan untuk iPhone & aman
 * disimpan pada dokumen Firestore Spark Plan (target < 250 KB).
 */
export async function compressImageFile(file, maxWidth = 800, quality = 0.74) {
  if (!file) return "";
  if (!file.type.startsWith("image/")) {
    throw new Error("File yang dipilih harus berupa gambar (JPG, PNG, atau WebP).");
  }

  const img = await loadImageFromFile(file);
  const ratio = Math.min(1, maxWidth / img.width, 1000 / img.height);
  const targetW = Math.max(1, Math.round(img.width * ratio));
  const targetH = Math.max(1, Math.round(img.height * ratio));

  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, targetW, targetH);
  ctx.drawImage(img, 0, 0, targetW, targetH);

  let dataUrl = canvas.toDataURL("image/jpeg", quality);
  if (dataUrl.length > 360000) {
    dataUrl = canvas.toDataURL("image/jpeg", 0.56);
  }
  if (dataUrl.length > 395000) {
    throw new Error("Ukuran foto setelah kompresi masih terlalu besar. Coba pilih foto lain.");
  }
  return dataUrl;
}

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Gagal membaca file gambar. Gunakan format JPG atau PNG."));
      img.src = String(reader.result || "");
    };
    reader.onerror = () => reject(new Error("Gagal membuka file gambar."));
    reader.readAsDataURL(file);
  });
}

/**
 * Mengirim ucapan & foto teman ke koleksi Firestore `friend_wishes`.
 * Default `approved` mengikuti config (`false`) untuk moderasi manual Anda.
 */
export async function submitFriendWish({
  senderName,
  relation = "",
  message,
  photoData = "",
  photoCaption = "",
}) {
  const fb = getFirebaseSettings();
  const conn = await getDb();
  if (!conn) {
    throw new Error("Konfigurasi Firebase belum aktif.");
  }

  const cleanName = String(senderName || "").trim().slice(0, 60);
  const cleanRelation = String(relation || "").trim().slice(0, 50);
  const cleanMessage = String(message || "").trim().slice(0, 500);
  const cleanCaption = String(photoCaption || "").trim().slice(0, 100);
  const cleanPhoto = String(photoData || "");

  if (!cleanName) throw new Error("Nama pengirim wajib diisi.");
  if (!cleanMessage) throw new Error("Ucapan ulang tahun wajib diisi.");
  if (cleanPhoto.length > 400000) {
    throw new Error("Ukuran foto melebihi batas aman Firestore.");
  }

  const { db, sdk, collectionName } = conn;
  const docRef = await sdk.addDoc(sdk.collection(db, collectionName), {
    senderName: cleanName,
    relation: cleanRelation,
    message: cleanMessage,
    photoData: cleanPhoto,
    photoCaption: cleanCaption,
    approved: Boolean(fb?.defaultApproved),
    createdAt: sdk.serverTimestamp(),
  });

  return docRef.id;
}
