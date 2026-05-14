/**
 * CyberShield — Firebase Configuration
 * Initializes Firebase app, auth, firestore, and storage services.
 *
 * NEVER commit real credentials. Use environment variables exclusively.
 */

import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth'
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getAnalytics, isSupported } from 'firebase/analytics'

/* ── Config ───────────────────────────────── */
const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId:     process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
}

/* ── App singleton (prevents re-init in dev HMR) ── */
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp()

/* ── Services ─────────────────────────────── */
export const auth    = getAuth(app)
export const db      = getFirestore(app)
export const storage = getStorage(app)

/* ── Auth Providers ───────────────────────── */
export const googleProvider = new GoogleAuthProvider()
googleProvider.setCustomParameters({ prompt: 'select_account' })

export const githubProvider = new GithubAuthProvider()

/* ── Analytics (browser only) ─────────────── */
export const getAnalyticsInstance = async () => {
  if (typeof window !== 'undefined') {
    const supported = await isSupported()
    if (supported) return getAnalytics(app)
  }
  return null
}

/* ── Offline Persistence (optional) ──────── */
if (typeof window !== 'undefined') {
  enableIndexedDbPersistence(db).catch((err) => {
    if (err.code === 'failed-precondition') {
      // Multiple tabs open; persistence enabled in another tab.
      console.warn('[Firestore] Persistence failed: multiple tabs open')
    } else if (err.code === 'unimplemented') {
      // Browser doesn't support persistence
      console.warn('[Firestore] Persistence not supported in this browser')
    }
  })
}

export default app
