/**
 * Faisal Career OS — Firebase Configuration (Web App — public client config)
 * ---------------------------------------------------------------------------
 * Required Firebase Console settings:
 * 1. Authentication → Sign-in method → Google (Enable)
 * 2. Authentication → Settings → Authorized domains → ensure:
 *    - localhost
 *    - 127.0.0.1
 *    - 1rqfaisal.github.io
 * 3. Firestore Database → Create database + apply user-scoped security rules:
 *      rules_version = '2';
 *      service cloud.firestore {
 *        match /databases/{database}/documents {
 *          match /users/{userId}/{document=**} {
 *            allow read, write: if request.auth != null && request.auth.uid == userId;
 *          }
 *        }
 *      }
 */
window.FAISAL_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBiio2KkOgF-HRs0AsA4_mBzYCc0l_cFDA",
  authDomain: "faisal-career-os.firebaseapp.com",
  projectId: "faisal-career-os",
  storageBucket: "faisal-career-os.firebasestorage.app",
  messagingSenderId: "146237133431",
  appId: "1:146237133431:web:d82bc1a1276cd1d1156c72",
  measurementId: "G-9XW3VNMLWZ"
};
