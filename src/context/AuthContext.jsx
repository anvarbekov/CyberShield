'use client'

import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const AuthContext = createContext(null)

// Demo foydalanuvchilar
const DEMO_USERS = {
  'demo@cybershield.io':  { password: 'demo1234',  uid: 'demo-001',  displayName: 'Demo Tahlilchi', email: 'demo@cybershield.io',  role: 'analyst'  },
  'admin@cybershield.io': { password: 'admin1234', uid: 'admin-001', displayName: 'Admin Foydalanuvchi', email: 'admin@cybershield.io', role: 'admin' },
}

// Cookie yozish (middleware cookie o'qiydi)
function setCookie(name, value, days = 7) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString()
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`
}

function deleteCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
}

function saveSession(profile) {
  try {
    const data = JSON.stringify(profile)
    localStorage.setItem('cs-user', data)
    // Middleware uchun cookie ham saqlash
    setCookie('cs-token', profile.uid)
  } catch {}
}

function clearSession() {
  try {
    localStorage.removeItem('cs-user')
    deleteCookie('cs-token')
    deleteCookie('cybershield-token')
  } catch {}
}

export function AuthProvider({ children }) {
  const [user, setUser]           = useState(null)
  const [userProfile, setProfile] = useState(null)
  const [loading, setLoading]     = useState(true)

  useEffect(() => {
    // localStorage dan tiklash
    try {
      const saved = localStorage.getItem('cs-user')
      if (saved) {
        const parsed = JSON.parse(saved)
        setUser(parsed)
        setProfile(parsed)
        // Cookie ham yangilash (sahifa yangilanganda)
        setCookie('cs-token', parsed.uid)
      }
    } catch {}
    setLoading(false)

    // Firebase (agar sozlangan bo'lsa)
    const tryFirebase = async () => {
      try {
        const { auth } = await import('@/firebase/config')
        const { onAuthStateChanged } = await import('firebase/auth')
        const { doc, getDoc } = await import('firebase/firestore')
        const { db } = await import('@/firebase/config')

        return onAuthStateChanged(auth, async (fbUser) => {
          if (fbUser) {
            let profile = { uid: fbUser.uid, email: fbUser.email, displayName: fbUser.displayName, role: 'analyst' }
            try {
              const snap = await getDoc(doc(db, 'users', fbUser.uid))
              if (snap.exists()) profile = { ...profile, ...snap.data() }
            } catch {}
            setUser(profile)
            setProfile(profile)
            saveSession(profile)
          }
        })
      } catch {
        return () => {}
      }
    }
    tryFirebase()
  }, [])

  const login = useCallback(async (email, password) => {
    const key = email.toLowerCase().trim()

    // Demo login
    const demo = DEMO_USERS[key]
    if (demo && demo.password === password) {
      const { password: _, ...profile } = demo
      setUser(profile)
      setProfile(profile)
      saveSession(profile)
      return profile
    }

    // Firebase login
    try {
      const { auth } = await import('@/firebase/config')
      const { signInWithEmailAndPassword } = await import('firebase/auth')
      const cred = await signInWithEmailAndPassword(auth, email, password)
      const profile = {
        uid: cred.user.uid,
        email: cred.user.email,
        displayName: cred.user.displayName || email.split('@')[0],
        role: 'analyst',
      }
      setUser(profile)
      setProfile(profile)
      saveSession(profile)
      return profile
    } catch (fbErr) {
      if (fbErr.code) throw new Error(mapError(fbErr.code))
    }

    throw new Error("Email yoki parol noto`g`ri\n\nDemo: demo@cybershield.io / demo1234")
  }, [])

  const register = useCallback(async (email, password, displayName) => {
    const profile = {
      uid: 'user-' + Date.now(),
      email,
      displayName: displayName || email.split('@')[0],
      role: 'analyst',
      createdAt: new Date().toISOString(),
    }

    // Firebase urinish
    try {
      const { auth } = await import('@/firebase/config')
      const { createUserWithEmailAndPassword, updateProfile } = await import('firebase/auth')
      const { db } = await import('@/firebase/config')
      const { doc, setDoc, serverTimestamp } = await import('firebase/firestore')
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(cred.user, { displayName })
      await setDoc(doc(db, 'users', cred.user.uid), {
        uid: cred.user.uid, email, displayName, role: 'analyst', createdAt: serverTimestamp(),
      })
      profile.uid = cred.user.uid
    } catch {}

    setUser(profile)
    setProfile(profile)
    saveSession(profile)
    return profile
  }, [])

  const loginWithGoogle = useCallback(async () => {
    try {
      const { auth, googleProvider } = await import('@/firebase/config')
      const { signInWithPopup } = await import('firebase/auth')
      const cred = await signInWithPopup(auth, googleProvider)
      const profile = { uid: cred.user.uid, email: cred.user.email, displayName: cred.user.displayName, photoURL: cred.user.photoURL, role: 'analyst' }
      setUser(profile); setProfile(profile); saveSession(profile)
      return profile
    } catch {
      const profile = { uid: 'google-' + Date.now(), email: 'google@demo.com', displayName: 'Google Foydalanuvchi', role: 'analyst' }
      setUser(profile); setProfile(profile); saveSession(profile)
      return profile
    }
  }, [])

  const loginWithGitHub = useCallback(async () => {
    try {
      const { auth, githubProvider } = await import('@/firebase/config')
      const { signInWithPopup } = await import('firebase/auth')
      const cred = await signInWithPopup(auth, githubProvider)
      const profile = { uid: cred.user.uid, email: cred.user.email, displayName: cred.user.displayName, role: 'analyst' }
      setUser(profile); setProfile(profile); saveSession(profile)
      return profile
    } catch {
      const profile = { uid: 'github-' + Date.now(), email: 'github@demo.com', displayName: 'GitHub Foydalanuvchi', role: 'analyst' }
      setUser(profile); setProfile(profile); saveSession(profile)
      return profile
    }
  }, [])

  const logout = useCallback(async () => {
    clearSession()
    setUser(null)
    setProfile(null)
    try {
      const { auth } = await import('@/firebase/config')
      const { signOut } = await import('firebase/auth')
      await signOut(auth)
    } catch {}
  }, [])

  return (
    <AuthContext.Provider value={{
      user, userProfile, loading,
      login, register, logout,
      loginWithGoogle, loginWithGitHub,
      isAuthenticated: !!user,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be inside AuthProvider')
  return ctx
}

function mapError(code) {
  const m = {
    'auth/user-not-found':         'Foydalanuvchi topilmadi',
    'auth/wrong-password':         'Parol noto`g`ri',
    'auth/invalid-credential':     'Email yoki parol noto`g`ri',
    'auth/email-already-in-use':   'Bu email band',
    'auth/weak-password':          'Parol juda qisqa (min 6 belgi)',
    'auth/too-many-requests':      'Juda ko`p urinish. Biroz kuting',
    'auth/network-request-failed': 'Internet yo`q',
    'auth/popup-closed-by-user':   'Popup yopildi',
  }
  return m[code] || 'Xatolik yuz berdi'
}
