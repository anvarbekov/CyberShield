/**
 * CyberShield — Firestore CRUD xizmatlari
 * Barcha ma'lumotlar uchun real CRUD operatsiyalari
 */

import {
  collection, doc, getDocs, getDoc, addDoc, setDoc,
  updateDoc, deleteDoc, query, where, orderBy, limit,
  serverTimestamp, onSnapshot, writeBatch, increment,
} from 'firebase/firestore';
import { db } from '@/firebase/config';

// ═══════════════════════════════════════
// FOYDALANUVCHILAR (users)
// ═══════════════════════════════════════

export const usersService = {
  async getAll() {
    const snap = await getDocs(query(collection(db, 'users'), orderBy('createdAt', 'desc')));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  async getById(uid) {
    const snap = await getDoc(doc(db, 'users', uid));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  },

  async create(uid, data) {
    await setDoc(doc(db, 'users', uid), {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  },

  async update(uid, data) {
    await updateDoc(doc(db, 'users', uid), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  },

  async delete(uid) {
    await deleteDoc(doc(db, 'users', uid));
  },

  async updateRole(uid, role) {
    await updateDoc(doc(db, 'users', uid), { role, updatedAt: serverTimestamp() });
  },

  async updateStatus(uid, status) {
    await updateDoc(doc(db, 'users', uid), { status, updatedAt: serverTimestamp() });
  },

  subscribe(callback) {
    return onSnapshot(
      query(collection(db, 'users'), orderBy('createdAt', 'desc')),
      snap => callback(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    );
  },
};

// ═══════════════════════════════════════
// TAHDIDLAR (threats)
// ═══════════════════════════════════════

export const threatsService = {
  async getAll(limitN = 100) {
    const snap = await getDocs(
      query(collection(db, 'threats'), orderBy('createdAt', 'desc'), limit(limitN))
    );
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  async getById(id) {
    const snap = await getDoc(doc(db, 'threats', id));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  },

  async create(data) {
    const ref = await addDoc(collection(db, 'threats'), {
      ...data,
      status: data.status || 'aniqlandi',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  },

  async update(id, data) {
    await updateDoc(doc(db, 'threats', id), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  },

  async delete(id) {
    await deleteDoc(doc(db, 'threats', id));
  },

  async bulkDelete(ids) {
    const batch = writeBatch(db);
    ids.forEach(id => batch.delete(doc(db, 'threats', id)));
    await batch.commit();
  },

  async updateStatus(id, status) {
    await updateDoc(doc(db, 'threats', id), { status, updatedAt: serverTimestamp() });
  },

  subscribe(userId, callback, limitN = 50) {
    const q = userId
      ? query(collection(db, 'threats'), where('userId', '==', userId), orderBy('createdAt', 'desc'), limit(limitN))
      : query(collection(db, 'threats'), orderBy('createdAt', 'desc'), limit(limitN));
    return onSnapshot(q, snap => callback(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
  },

  async getStats() {
    const snap = await getDocs(collection(db, 'threats'));
    const threats = snap.docs.map(d => d.data());
    return {
      total: threats.length,
      bySeverity: threats.reduce((a, t) => { a[t.severity] = (a[t.severity] || 0) + 1; return a; }, {}),
      byStatus: threats.reduce((a, t) => { a[t.status] = (a[t.status] || 0) + 1; return a; }, {}),
      byType: threats.reduce((a, t) => { a[t.type] = (a[t.type] || 0) + 1; return a; }, {}),
    };
  },
};

// ═══════════════════════════════════════
// XAVF BAHOLASH (riskAssessments)
// ═══════════════════════════════════════

export const riskService = {
  async getLatest(userId) {
    const snap = await getDocs(
      query(collection(db, 'riskAssessments'), where('userId', '==', userId), orderBy('createdAt', 'desc'), limit(1))
    );
    if (snap.empty) return null;
    return { id: snap.docs[0].id, ...snap.docs[0].data() };
  },

  async getHistory(userId, limitN = 10) {
    const snap = await getDocs(
      query(collection(db, 'riskAssessments'), where('userId', '==', userId), orderBy('createdAt', 'desc'), limit(limitN))
    );
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  async save(userId, assessment) {
    const ref = await addDoc(collection(db, 'riskAssessments'), {
      ...assessment,
      userId,
      createdAt: serverTimestamp(),
    });
    return ref.id;
  },

  async delete(id) {
    await deleteDoc(doc(db, 'riskAssessments', id));
  },
};

// ═══════════════════════════════════════
// BLOG POSTLAR (blogPosts)
// ═══════════════════════════════════════

export const blogService = {
  async getAll() {
    const snap = await getDocs(query(collection(db, 'blogPosts'), orderBy('createdAt', 'desc')));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  async getById(id) {
    const snap = await getDoc(doc(db, 'blogPosts', id));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  },

  async create(data) {
    const ref = await addDoc(collection(db, 'blogPosts'), {
      ...data,
      views: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  },

  async update(id, data) {
    await updateDoc(doc(db, 'blogPosts', id), { ...data, updatedAt: serverTimestamp() });
  },

  async delete(id) {
    await deleteDoc(doc(db, 'blogPosts', id));
  },

  async incrementViews(id) {
    await updateDoc(doc(db, 'blogPosts', id), { views: increment(1) });
  },
};

// ═══════════════════════════════════════
// FIKR-MULOHAZALAR (feedback)
// ═══════════════════════════════════════

export const feedbackService = {
  async getAll() {
    const snap = await getDocs(query(collection(db, 'feedback'), orderBy('createdAt', 'desc')));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  async create(data) {
    const ref = await addDoc(collection(db, 'feedback'), {
      ...data,
      status: 'yangi',
      createdAt: serverTimestamp(),
    });
    return ref.id;
  },

  async updateStatus(id, status) {
    await updateDoc(doc(db, 'feedback', id), { status, updatedAt: serverTimestamp() });
  },

  async delete(id) {
    await deleteDoc(doc(db, 'feedback', id));
  },
};

// ═══════════════════════════════════════
// TIZIM SOZLAMALARI (settings)
// ═══════════════════════════════════════

export const settingsService = {
  async get() {
    const snap = await getDoc(doc(db, 'settings', 'global'));
    return snap.exists() ? snap.data() : {};
  },

  async update(data) {
    await setDoc(doc(db, 'settings', 'global'), { ...data, updatedAt: serverTimestamp() }, { merge: true });
  },
};
