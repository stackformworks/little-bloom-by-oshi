/* ============================================================
   LITTLE BLOOM BY OSHI — ADMIN PANEL (FIREBASE + IMGBB)
   ============================================================ */

const showToast = (msg) => {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2600);
};

// ---------- IMGBB DIRECT UPLOAD HELPER ----------
async function uploadToImgBB(file, targetInputId) {
  if (!IMGBB_API_KEY || IMGBB_API_KEY.includes("PASTE_YOUR")) {
    showToast("Add your free ImgBB API key in firebase-config.js (or paste an ImgBB link directly).");
    return;
  }
  showToast("Uploading image to ImgBB...");
  const formData = new FormData();
  formData.append("image", file);

  try {
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
      method: "POST",
      body: formData
    });
    const json = await res.json();
    if (json.success) {
      document.getElementById(targetInputId).value = json.data.url;
      showToast("Uploaded to ImgBB! Link added.");
    } else {
      showToast("ImgBB upload failed: " + (json.error?.message || "Check API key"));
    }
  } catch (err) {
    showToast("Upload error. Please check internet connection.");
  }
}

// ---------- FIREBASE INIT ----------
let auth = null;
let db = null;

if (!isFirebaseConfigured()) {
  document.getElementById("setupBanner").style.display = "block";
} else {
  firebase.initializeApp(FIREBASE_CONFIG);
  auth = firebase.auth();
  db = firebase.firestore();
}

const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const logoutBtn = document.getElementById("logoutBtn");

if (auth) {
  auth.onAuthStateChanged((user) => {
    if (user) {
      loginView.classList.add("hidden");
      dashboardView.classList.remove("hidden");
      logoutBtn.classList.remove("hidden");
      loadAdminProducts();
      loadAdminStickers();
      loadAdminSettings();
    } else {
      loginView.classList.remove("hidden");
      dashboardView.classList.add("hidden");
      logoutBtn.classList.add("hidden");
    }
  });
}

// Login Form
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!auth) {
    document.getElementById("loginError").textContent = "Please configure firebase-config.js first.";
    return;
  }
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPassword").value;
  document.getElementById("loginError").textContent = "";
  try {
    await auth.signInWithEmailAndPassword(email, pass);
  } catch (err) {
    document.getElementById("loginError").textContent = err.message;
  }
});

logoutBtn.addEventListener("click", () => auth && auth.signOut());

// Tabs
document.querySelectorAll(".admin-tabs .pill-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".admin-tabs .pill-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    ["productsTab", "stickersTab", "settingsTab"].forEach((id) => {
      document.getElementById(id).classList.toggle("hidden", id !== btn.dataset.tab);
    });
  });
});

// ImgBB file inputs
document.getElementById("prodImgUpload").addEventListener("change", (e) => {
  if (e.target.files[0]) uploadToImgBB(e.target.files[0], "prodImageUrl");
});
document.getElementById("stickerImgUpload").addEventListener("change", (e) => {
  if (e.target.files[0]) uploadToImgBB(e.target.files[0], "stickerImageUrl");
});

// ---------- PRODUCTS CRUD ----------
async function loadAdminProducts() {
  const snap = await db.collection("products").orderBy("name").get();
  const list = document.getElementById("adminProductsList");
  document.getElementById("prodCount").textContent = snap.size;

  if (snap.empty) {
    list.innerHTML = `<p style="color:var(--text-dim);">No products in Firebase yet. Click "Load Sample Products" above or add one!</p>`;
    return;
  }

  list.innerHTML = "";
  snap.forEach((doc) => {
    const p = doc.data();
    const row = document.createElement("div");
    row.className = "admin-row";
    row.innerHTML = `
      <div class="admin-row-left">
        <img class="admin-thumb" src="${p.imageUrl || "assets/logo.jpg"}" alt="${p.name}" />
        <div>
          <strong>${p.name}</strong>
          <div style="font-size:0.82rem; color:var(--text-muted);">
            Rs. ${Number(p.price).toLocaleString()} &bull; ${p.category}
          </div>
        </div>
      </div>
      <div style="display:flex; gap:8px;">
        <button class="btn btn-outline edit-btn" style="padding:6px 12px; font-size:0.8rem;">Edit</button>
        <button class="btn btn-outline del-btn" style="padding:6px 12px; font-size:0.8rem; color:var(--danger);">Delete</button>
      </div>
    `;
    row.querySelector(".edit-btn").addEventListener("click", () => fillEditProduct(doc.id, p));
    row.querySelector(".del-btn").addEventListener("click", async () => {
      if (!confirm(`Delete "${p.name}"?`)) return;
      await db.collection("products").doc(doc.id).delete();
      showToast("Product deleted.");
      loadAdminProducts();
    });
    list.appendChild(row);
  });
}

function fillEditProduct(id, p) {
  document.getElementById("editProductId").value = id;
  document.getElementById("productFormTitle").textContent = "✏️ Edit Product";
  document.getElementById("prodName").value = p.name || "";
  document.getElementById("prodCategory").value = p.category || "tote-bags";
  document.getElementById("prodPrice").value = p.price || 0;
  document.getElementById("prodBadge").value = p.badge || "";
  document.getElementById("prodMockup").value = p.mockupType || "tote";
  document.getElementById("prodColors").value = (p.colors || []).join(", ");
  document.getElementById("prodSizes").value = (p.sizes || []).join(", ");
  document.getElementById("prodImageUrl").value = p.imageUrl || "";
  document.getElementById("prodDesc").value = p.description || "";
  document.getElementById("cancelEditBtn").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetProductForm() {
  document.getElementById("productForm").reset();
  document.getElementById("editProductId").value = "";
  document.getElementById("productFormTitle").textContent = "➕ Add New Product";
  document.getElementById("cancelEditBtn").classList.add("hidden");
}

document.getElementById("cancelEditBtn").addEventListener("click", resetProductForm);

document.getElementById("productForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = document.getElementById("editProductId").value;
  const payload = {
    name: document.getElementById("prodName").value.trim(),
    category: document.getElementById("prodCategory").value,
    price: Number(document.getElementById("prodPrice").value),
    badge: document.getElementById("prodBadge").value.trim() || "New",
    mockupType: document.getElementById("prodMockup").value,
    colors: document.getElementById("prodColors").value.split(",").map((s) => s.trim()).filter(Boolean),
    sizes: document.getElementById("prodSizes").value.split(",").map((s) => s.trim()).filter(Boolean),
    imageUrl: document.getElementById("prodImageUrl").value.trim(),
    description: document.getElementById("prodDesc").value.trim(),
    defaultColorHex: "#F3E8DC",
    customizable: true
  };

  if (editId) {
    await db.collection("products").doc(editId).update(payload);
    showToast("Product updated!");
  } else {
    await db.collection("products").add(payload);
    showToast("Product added!");
  }
  resetProductForm();
  loadAdminProducts();
});

// Seed sample products from data.js
document.getElementById("seedDataBtn").addEventListener("click", async () => {
  if (!confirm("Add the 6 sample products from data.js into Firebase?")) return;
  for (const p of PRODUCTS) {
    await db.collection("products").doc(p.id).set(p);
  }
  showToast("Sample products loaded into Firebase!");
  loadAdminProducts();
});

// ---------- STICKERS CRUD ----------
async function loadAdminStickers() {
  const snap = await db.collection("stickers").get();
  const list = document.getElementById("adminStickersList");
  document.getElementById("stickerCount").textContent = snap.size;

  if (snap.empty) {
    list.innerHTML = `<p style="color:var(--text-dim);">No custom stickers added yet (the 8 built-in stickers still appear on the shop).</p>`;
    return;
  }

  list.innerHTML = "";
  snap.forEach((doc) => {
    const s = doc.data();
    const row = document.createElement("div");
    row.className = "admin-row";
    row.innerHTML = `
      <div class="admin-row-left">
        <img class="admin-thumb" src="${s.src}" alt="${s.name}" style="object-fit:contain; padding:4px;" />
        <div>
          <strong>${s.name}</strong>
          <div style="font-size:0.82rem; color:var(--text-muted);">Extra: Rs. ${s.price || 0}</div>
        </div>
      </div>
      <button class="btn btn-outline del-btn" style="padding:6px 12px; font-size:0.8rem; color:var(--danger);">Delete</button>
    `;
    row.querySelector(".del-btn").addEventListener("click", async () => {
      await db.collection("stickers").doc(doc.id).delete();
      showToast("Sticker deleted.");
      loadAdminStickers();
    });
    list.appendChild(row);
  });
}

document.getElementById("stickerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  await db.collection("stickers").add({
    name: document.getElementById("stickerName").value.trim(),
    price: Number(document.getElementById("stickerPrice").value || 0),
    src: document.getElementById("stickerImageUrl").value.trim()
  });
  document.getElementById("stickerForm").reset();
  showToast("Sticker added! It will appear in the Sticker Studio.");
  loadAdminStickers();
});

// ---------- SETTINGS ----------
async function loadAdminSettings() {
  const doc = await db.collection("settings").doc("shop").get();
  const s = doc.exists ? doc.data() : SHOP_CONFIG;
  document.getElementById("setWhatsapp").value = s.whatsappNumber || SHOP_CONFIG.whatsappNumber;
  document.getElementById("setDeliveryFee").value = s.deliveryFee ?? SHOP_CONFIG.deliveryFee;
  document.getElementById("setFreeOver").value = s.freeDeliveryOver ?? SHOP_CONFIG.freeDeliveryOver;
  document.getElementById("setBankName").value = s.bankDetails?.bankName || SHOP_CONFIG.bankDetails.bankName;
  document.getElementById("setAccName").value = s.bankDetails?.accountName || SHOP_CONFIG.bankDetails.accountName;
  document.getElementById("setAccNumber").value = s.bankDetails?.accountNumber || SHOP_CONFIG.bankDetails.accountNumber;
}

document.getElementById("settingsForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  await db.collection("settings").doc("shop").set({
    whatsappNumber: document.getElementById("setWhatsapp").value.trim(),
    deliveryFee: Number(document.getElementById("setDeliveryFee").value || 0),
    freeDeliveryOver: Number(document.getElementById("setFreeOver").value || 0),
    bankDetails: {
      bankName: document.getElementById("setBankName").value.trim(),
      accountName: document.getElementById("setAccName").value.trim(),
      accountNumber: document.getElementById("setAccNumber").value.trim(),
      branch: ""
    }
  });
  showToast("Shop settings saved!");
});
