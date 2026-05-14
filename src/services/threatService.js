// Firestore threat CRUD service
import {
  collection, addDoc, getDocs, getDoc, doc,
  updateDoc, deleteDoc, query, where, orderBy,
  limit, serverTimestamp, onSnapshot,
} from 'firebase/firestore';
import { db } from '@/firebase/config';

const THREATS_COL = 'threats';

export async function addThreat(userId, threatData) {
  const ref = await addDoc(collection(db, THREATS_COL), {
    ...threatData,
    userId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    status: threatData.status || 'detected',
  });
  return ref.id;
}

export async function getThreats(userId, { limitN = 50, severity } = {}) {
  let q = query(
    collection(db, THREATS_COL),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
    limit(limitN),
  );
  if (severity) {
    q = query(
      collection(db, THREATS_COL),
      where('userId', '==', userId),
      where('severity', '==', severity),
      orderBy('createdAt', 'desc'),
      limit(limitN),
    );
  }
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getThreat(threatId) {
  const snap = await getDoc(doc(db, THREATS_COL, threatId));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

export async function updateThreat(threatId, updates) {
  await updateDoc(doc(db, THREATS_COL, threatId), {
    ...updates,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteThreat(threatId) {
  await deleteDoc(doc(db, THREATS_COL, threatId));
}

export function subscribeToThreats(userId, callback, limitN = 20) {
  const q = query(
    collection(db, THREATS_COL),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
    limit(limitN),
  );
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  });
}

export async function getThreatStats(userId) {
  const threats = await getThreats(userId, { limitN: 500 });
  return {
    total: threats.length,
    bySeverity: threats.reduce((acc, t) => {
      acc[t.severity] = (acc[t.severity] || 0) + 1;
      return acc;
    }, {}),
    byStatus: threats.reduce((acc, t) => {
      acc[t.status] = (acc[t.status] || 0) + 1;
      return acc;
    }, {}),
    recent: threats.slice(0, 10),
  };
}
