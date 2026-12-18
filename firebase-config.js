/**
 * ============================================================
 *  FIREBASE & IMGBB CONFIGURATION — LITTLE BLOOM BY OSHI
 * ============================================================
 *  1. Create a FREE Firebase project at https://console.firebase.google.com
 *  2. Enable "Authentication" (Email/Password) and "Firestore Database"
 *  3. Paste your Firebase config values below.
 *  4. (Optional) Get a free ImgBB API key at https://api.imgbb.com/
 *     so you can upload images straight from admin.html!
 *     (You can also paste ImgBB image links directly without an API key.)
 */

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCn_Hh08cKMfDjfiyqka_-4cCiNxJ7yHIA",
  authDomain: "little-bloom-by-oshi.firebaseapp.com",
  projectId: "little-bloom-by-oshi",
  storageBucket: "little-bloom-by-oshi.firebasestorage.app",
  messagingSenderId: "830209140102",
  appId: "1:830209140102:web:5d18ca41c11e0adaefb807"
};

// Optional: Free ImgBB API key for 1-click upload inside Admin Panel
const IMGBB_API_KEY = "7c7978af15ee51e252325c2699d02f6c";

function isFirebaseConfigured() {
  return (
    FIREBASE_CONFIG.apiKey &&
    !FIREBASE_CONFIG.apiKey.includes("AIzaSyCn_Hh08cKMfDjfiyqka_-4cCiNxJ7yHIA") &&
    FIREBASE_CONFIG.projectId &&
    !FIREBASE_CONFIG.projectId.includes("little-bloom-by-oshi")
  );
}
