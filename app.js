/* ============================================================
   LITTLE BLOOM BY OSHI — INTERACTIVE STUDIO, CART & WHATSAPP
   ============================================================ */

// ---------- HELPERS ----------
const formatPrice = (amount) =>
  `${SHOP_CONFIG.currency} ${Number(amount).toLocaleString("en-LK")}`;

const svgToDataUrl = (svgString) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;

const showToast = (msg) => {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2400);
};

// ---------- SVG PRODUCT MOCKUPS ----------
function getProductMockupSVG(type, fillHex) {
  const isDark = ["#1F1B1D", "#231F20", "#1E1B1D", "#5C3D38"].includes(fillHex.toUpperCase());
  const stroke = isDark ? "#4A3C41" : "#B8A69E";
  const seam = isDark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.12)";

  if (type === "tote") {
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 400">
        <!-- Handles -->
        <path d="M122 125 C122 36, 238 36, 238 125" fill="none" stroke="${fillHex}" stroke-width="18" stroke-linecap="round"/>
        <path d="M122 125 C122 36, 238 36, 238 125" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>
        <!-- Bag Body -->
        <path d="M68 120 L292 120 L280 365 Q278 380 262 380 L98 380 Q82 380 80 365 Z"
              fill="${fillHex}" stroke="${stroke}" stroke-width="3"/>
        <!-- Top Hem Stitch -->
        <line x1="72" y1="142" x2="288" y2="142" stroke="${seam}" stroke-width="2" stroke-dasharray="6 5"/>
      </svg>`;
  }

  if (type === "tshirt") {
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 400">
        <path d="M128 52 Q190 88 252 52 L310 74 L356 154 L302 184 L276 140 L276 364 Q276 376 264 376 L116 376 Q104 376 104 364 L104 140 L78 184 L24 154 L70 74 Z"
              fill="${fillHex}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>
        <!-- Collar Ribbing -->
        <path d="M128 52 Q190 98 252 52" fill="none" stroke="${seam}" stroke-width="4"/>
        <!-- Bottom Hem -->
        <line x1="108" y1="358" x2="272" y2="358" stroke="${seam}" stroke-width="2" stroke-dasharray="5 5"/>
      </svg>`;
  }

  // Pouch
  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 300">
      <!-- Zipper pull -->
      <rect x="310" y="72" width="24" height="10" rx="4" fill="#D9A86C" stroke="#7A5A32" stroke-width="2"/>
      <!-- Pouch Body -->
      <path d="M52 80 L316 80 L330 232 Q332 252 310 252 L58 252 Q36 252 38 232 Z"
            fill="${fillHex}" stroke="${stroke}" stroke-width="3"/>
      <!-- Zipper line -->
      <line x1="54" y1="90" x2="314" y2="90" stroke="#D9A86C" stroke-width="5" stroke-dasharray="4 3"/>
      <line x1="50" y1="104" x2="318" y2="104" stroke="${seam}" stroke-width="2" stroke-dasharray="5 5"/>
    </svg>`;
}

// ---------- APP STATE ----------
const state = {
  baseType: "tote",
  color: FABRIC_COLORS[0],
  size: CUSTOMIZER_BASES.tote.sizes[0],
  sticker: STICKERS[0],
  customUploadName: null,
  customUploadDataUrl: null,
  stickerSize: 110,
  stickerRotate: 0,
  stickerX: 50, // %
  stickerY: 54, // %
  customText: "",
  activeCategory: "all",
  cart: JSON.parse(localStorage.getItem("lb_oshi_cart") || "[]")
};

// ---------- DOM ELEMENTS ----------
const mockupContainer = document.getElementById("mockupContainer");
const stickerLayer = document.getElementById("stickerLayer");
const activeStickerImg = document.getElementById("activeStickerImg");
const customTextOverlay = document.getElementById("customTextOverlay");
const stageProductTitle = document.getElementById("stageProductTitle");
const selectedColorLabel = document.getElementById("selectedColorLabel");
const studioPriceDisplay = document.getElementById("studioPriceDisplay");

// ---------- RENDER CUSTOMIZER ----------
function renderCustomizer() {
  const baseInfo = CUSTOMIZER_BASES[state.baseType];
  mockupContainer.innerHTML = getProductMockupSVG(state.baseType, state.color.hex);
  stageProductTitle.textContent = `${baseInfo.label} — ${state.color.name}`;
  selectedColorLabel.textContent = state.color.name;

  const stickerSrc = state.customUploadDataUrl
    ? state.customUploadDataUrl
    : state.sticker.src || svgToDataUrl(state.sticker.svg);

  activeStickerImg.src = stickerSrc;
  activeStickerImg.style.width = `${state.stickerSize}px`;
  stickerLayer.style.left = `${state.stickerX}%`;
  stickerLayer.style.top = `${state.stickerY}%`;
  stickerLayer.style.transform = `translate(-50%, -50%) rotate(${state.stickerRotate}deg)`;

  // Custom text color adapts to dark/light fabric
  const isDarkFabric = ["#1F1B1D", "#5C3D38"].includes(state.color.hex.toUpperCase());
  customTextOverlay.textContent = state.customText;
  customTextOverlay.style.color = isDarkFabric ? "#FDF2F4" : "#2A171C";
  customTextOverlay.style.textShadow = isDarkFabric
    ? "0 1px 4px rgba(0,0,0,0.6)"
    : "0 1px 4px rgba(255,255,255,0.4)";

  const total = baseInfo.basePrice + (state.sticker?.price || 0);
  studioPriceDisplay.textContent = formatPrice(total);
}

function renderColorSwatches() {
  const wrap = document.getElementById("colorSwatches");
  wrap.innerHTML = FABRIC_COLORS.map(
    (c, idx) => `
      <button type="button" class="swatch ${c.name === state.color.name ? "active" : ""}"
              style="background:${c.hex}" title="${c.name}" data-idx="${idx}"></button>
    `
  ).join("");

  wrap.querySelectorAll(".swatch").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.color = FABRIC_COLORS[Number(btn.dataset.idx)];
      renderColorSwatches();
      renderCustomizer();
    });
  });
}

function renderSizeTabs() {
  const sizes = CUSTOMIZER_BASES[state.baseType].sizes;
  if (!sizes.includes(state.size)) state.size = sizes[0];
  const wrap = document.getElementById("sizeTabs");
  wrap.innerHTML = sizes
    .map(
      (s) =>
        `<button type="button" class="pill-tab ${s === state.size ? "active" : ""}" data-size="${s}">${s}</button>`
    )
    .join("");

  wrap.querySelectorAll(".pill-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.size = btn.dataset.size;
      renderSizeTabs();
    });
  });
}

function renderStickers() {
  const grid = document.getElementById("stickerGrid");
  grid.innerHTML = STICKERS.map((st, idx) => {
    const src = st.src || svgToDataUrl(st.svg);
    const active = !state.customUploadDataUrl && state.sticker.id === st.id;
    return `
      <button type="button" class="sticker-option ${active ? "active" : ""}" data-idx="${idx}">
        <img src="${src}" alt="${st.name}" />
        <span>${st.name}</span>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".sticker-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.sticker = STICKERS[Number(btn.dataset.idx)];
      state.customUploadDataUrl = null;
      state.customUploadName = null;
      document.getElementById("uploadFileName").textContent = "No custom image uploaded";
      renderStickers();
      renderCustomizer();
    });
  });
}

// ---------- DRAG & DROP STICKER (MOUSE + TOUCH) ----------
function initDragSticker() {
  const stage = document.getElementById("previewStage");
  let dragging = false;

  const updatePos = (clientX, clientY) => {
    const rect = stage.getBoundingClientRect();
    const xPct = ((clientX - rect.left) / rect.width) * 100;
    const yPct = ((clientY - rect.top) / rect.height) * 100;
    state.stickerX = Math.max(15, Math.min(85, xPct));
    state.stickerY = Math.max(18, Math.min(85, yPct));
    stickerLayer.style.left = `${state.stickerX}%`;
    stickerLayer.style.top = `${state.stickerY}%`;
  };

  stickerLayer.addEventListener("pointerdown", (e) => {
    dragging = true;
    stickerLayer.setPointerCapture(e.pointerId);
  });

  stickerLayer.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    updatePos(e.clientX, e.clientY);
  });

  stickerLayer.addEventListener("pointerup", () => {
    dragging = false;
  });
}

// ---------- DOWNLOAD PREVIEW AS PNG ----------
function downloadPreviewImage() {
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 800;
  const ctx = canvas.getContext("2d");

  // Background
  ctx.fillStyle = "#26181D";
  ctx.fillRect(0, 0, 800, 800);

  const mockupImg = new Image();
  const stickerImg = new Image();
  mockupImg.crossOrigin = "anonymous";
  stickerImg.crossOrigin = "anonymous";

  const mockupSvg = getProductMockupSVG(state.baseType, state.color.hex);
  const stickerSrc = state.customUploadDataUrl
    ? state.customUploadDataUrl
    : state.sticker.src || svgToDataUrl(state.sticker.svg);

  mockupImg.onload = () => {
    // Draw mockup centered
    ctx.drawImage(mockupImg, 60, 60, 680, 680);

    stickerImg.onload = () => {
      const cx = (state.stickerX / 100) * 800;
      const cy = (state.stickerY / 100) * 800;
      const drawW = (state.stickerSize / 460) * 800;
      const ratio = stickerImg.naturalHeight / (stickerImg.naturalWidth || 1);
      const drawH = drawW * ratio;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((state.stickerRotate * Math.PI) / 180);
      ctx.drawImage(stickerImg, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();

      if (state.customText.trim()) {
        const isDarkFabric = ["#1F1B1D", "#5C3D38"].includes(state.color.hex.toUpperCase());
        ctx.font = "bold 34px Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillStyle = isDarkFabric ? "#FDF2F4" : "#2A171C";
        ctx.fillText(state.customText.trim(), 400, 620);
      }

      // Watermark
      ctx.font = "600 20px sans-serif";
      ctx.fillStyle = "#E8C097";
      ctx.textAlign = "center";
      ctx.fillText("Little Bloom By Oshi — Custom Preview", 400, 775);

      const link = document.createElement("a");
      link.download = `little-bloom-${state.baseType}-preview.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast("Preview image saved! You can attach it on WhatsApp.");
    };
    stickerImg.src = stickerSrc;
  };
  mockupImg.src = svgToDataUrl(mockupSvg);
}

// ---------- PRODUCT CATALOG ----------
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const list =
    state.activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === state.activeCategory);

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-thumb">
          <span class="product-badge">${p.badge || "New"}</span>
          ${
            p.imageUrl
              ? `<img src="${p.imageUrl}" alt="${p.name}" style="width:100%; height:100%; object-fit:cover; border-radius:10px;" />`
              : getProductMockupSVG(p.mockupType || "tote", p.defaultColorHex || "#F3E8DC")
          }
        </div>
        <div class="product-body">
          <h3>${p.name}</h3>
          <p>${p.description}</p>
          <div class="product-meta">
            <span class="product-price">${formatPrice(p.price)}</span>
            <span style="font-size:0.76rem; color:var(--text-dim);">${p.colors.length} colors</span>
          </div>
          <div class="product-actions">
            <button class="btn btn-outline customize-product-btn" data-type="${p.mockupType}" type="button">
              🎨 Customize
            </button>
            <button class="btn btn-primary quick-add-btn" data-id="${p.id}" type="button">
              + Add Cart
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".customize-product-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.baseType = btn.dataset.type;
      document.querySelectorAll("#baseProductTabs .pill-tab").forEach((t) => {
        t.classList.toggle("active", t.dataset.base === state.baseType);
      });
      renderSizeTabs();
      renderCustomizer();
      document.getElementById("customizer").scrollIntoView({ behavior: "smooth" });
    });
  });

  grid.querySelectorAll(".quick-add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prod = PRODUCTS.find((p) => p.id === btn.dataset.id);
      if (!prod) return;
      addToCart({
        key: `${prod.id}-${prod.colors[0]}-${prod.sizes[0]}`,
        name: prod.name,
        color: prod.colors[0],
        size: prod.sizes[0],
        sticker: "Standard / Plain",
        customText: "",
        price: prod.price,
        qty: 1
      });
    });
  });
}

// ---------- CART MANAGEMENT ----------
function saveCart() {
  localStorage.setItem("lb_oshi_cart", JSON.stringify(state.cart));
  renderCart();
}

function addToCart(item) {
  const existing = state.cart.find((i) => i.key === item.key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push(item);
  }
  saveCart();
  showToast(`Added "${item.name}" to cart!`);
}

function renderCart() {
  const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById("cartCount").textContent = count;

  const container = document.getElementById("cartItemsContainer");
  if (state.cart.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:var(--text-dim); margin-top:40px;">Your cart is empty.<br/>Design a custom item or browse the shop!</p>`;
  } else {
    container.innerHTML = state.cart
      .map(
        (item, idx) => `
        <div class="cart-item">
          <div>
            <h4>${item.name}</h4>
            <small>Color: ${item.color} | Size: ${item.size}</small>
            <small>Sticker: ${item.sticker}${item.customText ? ` | Text: "${item.customText}"` : ""}</small>
            <div class="qty-controls">
              <button type="button" data-action="dec" data-idx="${idx}">−</button>
              <span>${item.qty}</span>
              <button type="button" data-action="inc" data-idx="${idx}">+</button>
              <button type="button" data-action="del" data-idx="${idx}" style="margin-left:8px; color:var(--danger);">🗑</button>
            </div>
          </div>
          <strong style="color:var(--gold); white-space:nowrap;">${formatPrice(item.price * item.qty)}</strong>
        </div>
      `
      )
      .join("");

    container.querySelectorAll("button[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const action = btn.dataset.action;
        if (action === "inc") state.cart[idx].qty += 1;
        if (action === "dec") {
          state.cart[idx].qty -= 1;
          if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
        }
        if (action === "del") state.cart.splice(idx, 1);
        saveCart();
      });
    });
  }

  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const delivery =
    subtotal === 0 ? 0 : subtotal >= SHOP_CONFIG.freeDeliveryOver ? 0 : SHOP_CONFIG.deliveryFee;
  const total = subtotal + delivery;

  document.getElementById("cartSubtotal").textContent = formatPrice(subtotal);
  document.getElementById("cartDelivery").textContent =
    delivery === 0 && subtotal > 0 ? "FREE" : formatPrice(delivery);
  document.getElementById("cartTotal").textContent = formatPrice(total);
}

// ---------- MODALS & DRAWERS ----------
const overlay = document.getElementById("overlay");
const cartDrawer = document.getElementById("cartDrawer");
const checkoutModal = document.getElementById("checkoutModal");
const sizeChartModal = document.getElementById("sizeChartModal");

function closeAllOverlays() {
  overlay.classList.remove("open");
  cartDrawer.classList.remove("open");
  checkoutModal.classList.remove("open");
  sizeChartModal.classList.remove("open");
}

function openCart() {
  closeAllOverlays();
  overlay.classList.add("open");
  cartDrawer.classList.add("open");
}

function openCheckout() {
  if (state.cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }
  closeAllOverlays();
  overlay.classList.add("open");
  checkoutModal.classList.add("open");
}

function openSizeChart() {
  closeAllOverlays();
  overlay.classList.add("open");
  sizeChartModal.classList.add("open");
}

// ---------- WHATSAPP ORDER SUBMISSION ----------
function handleCheckoutSubmit(e) {
  e.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const city = document.getElementById("custCity").value.trim();
  const payment = document.getElementById("paymentMethod").value;
  const note = document.getElementById("custNote").value.trim();

  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const delivery = subtotal >= SHOP_CONFIG.freeDeliveryOver ? 0 : SHOP_CONFIG.deliveryFee;
  const total = subtotal + delivery;

  let msg = `🌸 *NEW ORDER — ${SHOP_CONFIG.shopName}* 🌸\n\n`;
  msg += `*Items:*\n`;
  state.cart.forEach((item, idx) => {
    msg += `${idx + 1}. *${item.name}* (×${item.qty})\n`;
    msg += `   • Color: ${item.color} | Size: ${item.size}\n`;
    msg += `   • Design/Sticker: ${item.sticker}\n`;
    if (item.customText) msg += `   • Custom Text: "${item.customText}"\n`;
    msg += `   • Price: ${formatPrice(item.price * item.qty)}\n`;
  });

  msg += `\n*Order Summary:*\n`;
  msg += `Subtotal: ${formatPrice(subtotal)}\n`;
  msg += `Delivery: ${delivery === 0 ? "FREE" : formatPrice(delivery)}\n`;
  msg += `*Total: ${formatPrice(total)}*\n\n`;

  msg += `*Delivery Details:*\n`;
  msg += `👤 Name: ${name}\n`;
  msg += `📞 Phone: ${phone}\n`;
  msg += `📍 Address: ${address}, ${city}\n`;
  msg += `💳 Payment: ${payment}\n`;
  if (note) msg += `📝 Note: ${note}\n`;

  const waUrl = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, "_blank");
}

// ---------- INIT EVENT LISTENERS ----------
function init() {
  // Base product tabs
  document.querySelectorAll("#baseProductTabs .pill-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#baseProductTabs .pill-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.baseType = btn.dataset.base;
      renderSizeTabs();
      renderCustomizer();
    });
  });

  // Custom upload
  document.getElementById("customUploadInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.customUploadDataUrl = reader.result;
      state.customUploadName = file.name;
      document.getElementById("uploadFileName").textContent = `Uploaded: ${file.name}`;
      renderStickers();
      renderCustomizer();
      showToast("Custom design loaded! Drag to position.");
    };
    reader.readAsDataURL(file);
  });

  // Sliders
  document.getElementById("stickerSizeSlider").addEventListener("input", (e) => {
    state.stickerSize = Number(e.target.value);
    document.getElementById("sizeVal").textContent = `${state.stickerSize}px`;
    renderCustomizer();
  });

  document.getElementById("stickerRotateSlider").addEventListener("input", (e) => {
    state.stickerRotate = Number(e.target.value);
    document.getElementById("rotateVal").textContent = `${state.stickerRotate}°`;
    renderCustomizer();
  });

  // Custom text
  document.getElementById("customTextInput").addEventListener("input", (e) => {
    state.customText = e.target.value;
    renderCustomizer();
  });

  // Reset position
  document.getElementById("resetPositionBtn").addEventListener("click", () => {
    state.stickerX = 50;
    state.stickerY = 54;
    state.stickerSize = 110;
    state.stickerRotate = 0;
    document.getElementById("stickerSizeSlider").value = 110;
    document.getElementById("stickerRotateSlider").value = 0;
    document.getElementById("sizeVal").textContent = "110px";
    document.getElementById("rotateVal").textContent = "0°";
    renderCustomizer();
  });

  // Download preview
  document.getElementById("downloadPreviewBtn").addEventListener("click", downloadPreviewImage);

  // Add custom item to cart
  document.getElementById("addCustomToCartBtn").addEventListener("click", () => {
    const baseInfo = CUSTOMIZER_BASES[state.baseType];
    const stickerLabel = state.customUploadName
      ? `Custom Upload (${state.customUploadName})`
      : state.sticker.name;
    const price = baseInfo.basePrice + (state.sticker?.price || 0);

    addToCart({
      key: `custom-${state.baseType}-${state.color.name}-${state.size}-${stickerLabel}-${state.customText}`,
      name: `Custom ${baseInfo.label}`,
      color: state.color.name,
      size: state.size,
      sticker: stickerLabel,
      customText: state.customText.trim(),
      price,
      qty: 1
    });
  });

  // Category filter
  document.querySelectorAll("#categoryFilterBar .pill-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#categoryFilterBar .pill-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.activeCategory = btn.dataset.cat;
      renderProducts();
    });
  });

  // Modals & Drawers
  document.getElementById("openCartBtn").addEventListener("click", openCart);
  document.getElementById("closeCartBtn").addEventListener("click", closeAllOverlays);
  document.getElementById("proceedCheckoutBtn").addEventListener("click", openCheckout);
  document.getElementById("closeCheckoutBtn").addEventListener("click", closeAllOverlays);
  document.getElementById("openSizeChartBtn").addEventListener("click", openSizeChart);
  document.getElementById("openSizeChartLink").addEventListener("click", (e) => {
    e.preventDefault();
    openSizeChart();
  });
  document.getElementById("closeSizeChartBtn").addEventListener("click", closeAllOverlays);
  overlay.addEventListener("click", closeAllOverlays);

  // Bank details toggle
  const b = SHOP_CONFIG.bankDetails;
  document.getElementById("bankDetailsText").textContent =
    `${b.bankName} | Acc: ${b.accountNumber} | Name: ${b.accountName} (${b.branch})`;

  document.getElementById("paymentMethod").addEventListener("change", (e) => {
    document
      .getElementById("bankDetailsBox")
      .classList.toggle("show", e.target.value === "Bank Transfer");
  });

  document.getElementById("checkoutForm").addEventListener("submit", handleCheckoutSubmit);

  // Initial renders
  renderColorSwatches();
  renderSizeTabs();
  renderStickers();
  renderCustomizer();
  renderProducts();
  renderCart();
  initDragSticker();

  // Load live data from Firebase Firestore (if configured)
  loadLiveFirebaseData();
}

async function loadLiveFirebaseData() {
  if (typeof isFirebaseConfigured !== "function" || !isFirebaseConfigured()) return;
  try {
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    const db = firebase.firestore();

    // 1. Live Products
    const prodSnap = await db.collection("products").get();
    if (!prodSnap.empty) {
      PRODUCTS.length = 0;
      prodSnap.forEach((doc) => PRODUCTS.push({ id: doc.id, ...doc.data() }));
      renderProducts();
    }

    // 2. Live Custom Stickers (added via Admin Panel)
    const stickerSnap = await db.collection("stickers").get();
    if (!stickerSnap.empty) {
      stickerSnap.forEach((doc) => STICKERS.push({ id: doc.id, ...doc.data() }));
      renderStickers();
    }

    // 3. Live Shop Settings
    const setDoc = await db.collection("settings").doc("shop").get();
    if (setDoc.exists) {
      Object.assign(SHOP_CONFIG, setDoc.data());
      const b = SHOP_CONFIG.bankDetails;
      if (b) {
        document.getElementById("bankDetailsText").textContent =
          `${b.bankName} | Acc: ${b.accountNumber} | Name: ${b.accountName}`;
      }
      renderCart();
    }
  } catch (err) {
    console.warn("Using default data.js (Firebase not ready):", err.message);
  }
}

document.addEventListener("DOMContentLoaded", init);
