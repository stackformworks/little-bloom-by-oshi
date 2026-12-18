# 🌸 Little Bloom By Oshi — Setup & Deploy Guide

A 100% free e-commerce website with a **Live Sticker Customizer**, **Shopping Cart**, **Direct WhatsApp Checkout**, and a **Firebase + ImgBB Admin Panel** (`admin.html`), ready for **GitHub Pages**.

---

## 1. Free Firebase Setup (5 Minutes — For Admin Panel & Live Prices)

1. Go to [Firebase Console](https://console.firebase.google.com) → **Create a project** (Free Spark plan).
2. **Add a Web App** (`</>` icon) → copy the `firebaseConfig` object and paste it into **`firebase-config.js`**.
3. **Enable Admin Login:**
   - Left menu → **Build** → **Authentication** → **Get Started** → Enable **Email/Password**.
   - Go to **Users** tab → **Add user** → enter your admin email & password.
4. **Enable Free Database:**
   - Left menu → **Build** → **Firestore Database** → **Create database** → Start in **Production mode**.
   - Go to the **Rules** tab, paste this, and click **Publish** (so customers can view products, and ONLY your logged-in admin account can add/edit/delete):
     ```js
     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /{document=**} {
           allow read: if true;
           allow write: if request.auth != null;
         }
       }
     }
     ```

---

## 2. Free ImgBB Setup (For Unlimited High-Quality Image Hosting)

- **Easy way (no API key needed):** Upload your product/sticker photo at [imgbb.com](https://imgbb.com) → copy the **Direct link** (`https://i.ibb.co/...`) → paste it into **`admin.html`**.
- **1-Click Upload inside `admin.html`:** Sign in at [api.imgbb.com](https://api.imgbb.com/), copy your free API key, and paste it into `IMGBB_API_KEY` inside **`firebase-config.js`**.

---

## 3. Deploy for FREE on GitHub Pages

1. Create a free repository on [GitHub.com](https://github.com) (e.g. `little-bloom-by-oshi`).
2. Upload all files from `e:\Website` (including `assets/logo.jpg`).
3. Go to **Settings** → **Pages** → select `main` branch and `/ (root)` → **Save**.
4. Your shop will be live at `https://yourusername.github.io/little-bloom-by-oshi/` and your Admin Panel at `https://yourusername.github.io/little-bloom-by-oshi/admin.html`!
