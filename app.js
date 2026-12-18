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

// ---------- REALISTIC STUDIO & MODEL IMAGES ----------
const MOCKUP_IMAGES = {
  tote: "assets/mockup-tote.jpg",
  tshirt: "assets/mockup-tshirt.jpg",
  pouch: "assets/mockup-pouch.jpg"
};

const MODEL_IMAGES = {
  tote: "assets/model-tote.jpg",
  tshirt: "assets/model-tshirt.jpg",
  pouch: "assets/model-pouch.jpg"
};

const FABRIC_FILTERS = {
  Cream: "none",
  White: "brightness(1.09) saturate(0.25) contrast(1.03)",
  Black: "brightness(0.32) contrast(1.22) saturate(0.15)",
  "Dusty Rose": "sepia(0.35) hue-rotate(308deg) saturate(1.25) brightness(0.92)",
  Cocoa: "sepia(0.55) hue-rotate(335deg) saturate(0.95) brightness(0.58)",
  Sage: "sepia(0.28) hue-rotate(78deg) saturate(0.85) brightness(0.92)"
};

function getProductMockupHTML(type, colorName = "Cream") {
  const src = MOCKUP_IMAGES[type] || MOCKUP_IMAGES.tote;
  const filter = FABRIC_FILTERS[colorName] || "none";
  return `<img src="${src}" alt="${type} mockup" class="realistic-mockup-img" style="filter:${filter};" />`;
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
  searchQuery: "",
  sortBy: "featured",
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
  mockupContainer.innerHTML = getProductMockupHTML(state.baseType, state.color.name);
  stageProductTitle.textContent = `${baseInfo.label} — ${state.color.name}`;
  selectedColorLabel.textContent = state.color.name;

  const stickerSrc = state.customUploadDataUrl
    ? state.customUploadDataUrl
    : state.sticker.src || svgToDataUrl(state.sticker.svg);

  const isDarkFabric = ["Black", "Cocoa"].includes(state.color.name);
  activeStickerImg.src = stickerSrc;
  activeStickerImg.style.width = `${state.stickerSize}px`;
  // Realistic ink-on-fabric blending
  if (!state.customUploadDataUrl && isDarkFabric) {
    activeStickerImg.style.filter = "invert(1) brightness(1.15)";
    activeStickerImg.style.mixBlendMode = "screen";
  } else {
    activeStickerImg.style.filter = "none";
    activeStickerImg.style.mixBlendMode = isDarkFabric ? "normal" : "multiply";
  }

  stickerLayer.style.left = `${state.stickerX}%`;
  stickerLayer.style.top = `${state.stickerY}%`;
  stickerLayer.style.transform = `translate(-50%, -50%) rotate(${state.stickerRotate}deg)`;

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

  const mockupSrc = MOCKUP_IMAGES[state.baseType] || MOCKUP_IMAGES.tote;
  const stickerSrc = state.customUploadDataUrl
    ? state.customUploadDataUrl
    : state.sticker.src || svgToDataUrl(state.sticker.svg);

  mockupImg.onload = () => {
    ctx.save();
    ctx.filter = FABRIC_FILTERS[state.color.name] || "none";
    ctx.drawImage(mockupImg, 0, 0, 800, 800);
    ctx.restore();

    stickerImg.onload = () => {
      const cx = (state.stickerX / 100) * 800;
      const cy = (state.stickerY / 100) * 800;
      const drawW = (state.stickerSize / 460) * 800;
      const ratio = stickerImg.naturalHeight / (stickerImg.naturalWidth || 1);
      const drawH = drawW * ratio;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((state.stickerRotate * Math.PI) / 180);
      if (!state.customUploadDataUrl && ["Black", "Cocoa"].includes(state.color.name)) {
        ctx.filter = "invert(1) brightness(1.15)";
      }
      ctx.drawImage(stickerImg, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();

      if (state.customText.trim()) {
        const isDarkFabric = ["Black", "Cocoa"].includes(state.color.name);
        ctx.font = "bold 34px Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillStyle = isDarkFabric ? "#FDF2F4" : "#2A171C";
        ctx.fillText(state.customText.trim(), 400, 620);
      }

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
  mockupImg.src = mockupSrc;
}

// ---------- PRODUCT CATALOG ----------
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const q = (state.searchQuery || "").toLowerCase();
  const list = PRODUCTS.filter((p) => {
    const matchCat = state.activeCategory === "all" || p.category === state.activeCategory;
    const matchSearch =
      !q ||
      (p.name || "").toLowerCase().includes(q) ||
      (p.category || "").toLowerCase().includes(q) ||
      (p.description || "").toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (state.sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
  if (state.sortBy === "price-desc") list.sort((a, b) => b.price - a.price);

  if (list.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1; color:var(--text-dim); padding:24px 0;">No products found matching your search.</p>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-thumb">
          <span class="product-badge">${p.badge || "New"}</span>
          ${
            p.imageUrl
              ? `<img src="${p.imageUrl}" alt="${p.name}" class="realistic-mockup-img" />`
              : `<img src="${MODEL_IMAGES[p.mockupType || "tote"] || MODEL_IMAGES.tote}" alt="${p.name}" class="realistic-mockup-img" style="object-position: center 20%;" />`
          }
        </div>
        <div class="product-body">
          <span class="product-info-cat">${(p.category || "").replace("-", " ")}</span>
          <h3 class="product-info-title">${p.name}</h3>
          <div class="product-info-price">${formatPrice(p.price)}</div>
          <div class="product-card-actions">
            <button class="btn btn-outline customize-product-btn" data-type="${p.mockupType || "tote"}" type="button">Customize</button>
            <button class="btn btn-primary quick-add-btn" data-id="${p.id}" type="button">+ Add Bag</button>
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
  openCart();
  showToast(`Added "${item.name}" to bag`);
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

  // Clear cart, reset form, close modal & refresh cleanly
  state.cart = [];
  saveCart();
  document.getElementById("checkoutForm").reset();
  document.getElementById("bankDetailsBox").classList.remove("show");
  closeAllOverlays();
  showToast("Order sent to WhatsApp! Your bag has been cleared.");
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

  // Hero Slider
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".slider-dot");
  let currentSlide = 0;
  const goToSlide = (idx) => {
    if (!slides.length) return;
    currentSlide = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
  };
  document.getElementById("prevSlideBtn")?.addEventListener("click", () => goToSlide(currentSlide - 1));
  document.getElementById("nextSlideBtn")?.addEventListener("click", () => goToSlide(currentSlide + 1));
  dots.forEach((d) => d.addEventListener("click", () => goToSlide(Number(d.dataset.slide))));
  if (slides.length) setInterval(() => goToSlide(currentSlide + 1), 5000);

  // Sort dropdown
  document.getElementById("sortSelect")?.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // Top nav category links
  document.querySelectorAll("[data-nav-cat]").forEach((link) => {
    link.addEventListener("click", () => {
      state.activeCategory = link.dataset.navCat;
      document.querySelectorAll("#categoryFilterBar .pill-tab").forEach((b) => {
        b.classList.toggle("active", b.dataset.cat === state.activeCategory);
      });
      renderProducts();
    });
  });

  // Search button scroll
  document.getElementById("searchBtn")?.addEventListener("click", () => {
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });

  // Search bar
  const searchEl = document.getElementById("searchInput");
  if (searchEl) {
    searchEl.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderProducts();
    });
  }

  // Category tiles jump to shop
  document.querySelectorAll("[data-jump-cat]").forEach((tile) => {
    tile.addEventListener("click", () => {
      state.activeCategory = tile.dataset.jumpCat;
      document.querySelectorAll("#categoryFilterBar .pill-tab").forEach((b) => {
        b.classList.toggle("active", b.dataset.cat === state.activeCategory);
      });
      renderProducts();
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });
  });

  const jumpStudio = document.getElementById("jumpToStudioTile");
  if (jumpStudio) {
    jumpStudio.addEventListener("click", () => {
      document.getElementById("customizer").scrollIntoView({ behavior: "smooth" });
    });
  }

  const footerSize = document.getElementById("footerSizeGuide");
  if (footerSize) {
    footerSize.addEventListener("click", (e) => {
      e.preventDefault();
      openSizeChart();
    });
  }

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
