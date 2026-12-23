/**
 * Faisal Career OS — Firebase Configuration
 * ---------------------------------------------------------------------------
 * Paste your Firebase Web App config values from:
 * Firebase Console → Project Settings → Your apps → Web app (</>)
 *
 * Also enable in Firebase Console:
 * 1. Authentication → Sign-in method → Google (Enable)
 * 2. Firestore Database → Create database (Production or Test mode)
 * 3. Authentication → Settings → Authorized domains → add:
 *    - localhost
 *    - 127.0.0.1
 *    - 1rqfaisal.github.io (your GitHub Pages domain)
 *
 * Firestore Security Rule (recommended):
 *   rules_version = '2';
 *   service cloud.firestore {
 *     match /databases/{database}/documents {
 *       match /users/{userId}/{document=**} {
 *         allow read, write: if request.auth != null && request.auth.uid == userId;
 *       }
 *     }
 *   }
 */
window.FAISAL_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
