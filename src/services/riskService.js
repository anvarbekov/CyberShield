import {
  collection, addDoc, getDocs, doc,
  setDoc, getDoc, query, where, orderBy,
  limit, serverTimestamp,
} from 'firebase/firestore';
import { db } from '@/firebase/config';

const RISK_COL = 'riskAssessments';

export async function saveRiskAssessment(userId, assessment) {
  const docId = `${userId}_${Date.now()}`;
  await setDoc(doc(db, RISK_COL, docId), {
    ...assessment,
    userId,
    createdAt: serverTimestamp(),
  });
  return docId;
}

export async function getLatestAssessment(userId) {
  const q = query(
    collection(db, RISK_COL),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
    limit(1),
  );
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return { id: snap.docs[0].id, ...snap.docs[0].data() };
}

export async function getAssessmentHistory(userId, limitN = 10) {
  const q = query(
    collection(db, RISK_COL),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
    limit(limitN),
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export function calculateRiskTrend(history) {
  if (history.length < 2) return 'stable';
  const latest = history[0].overallScore;
  const prev = history[1].overallScore;
  if (latest > prev + 5) return 'increasing';
  if (latest < prev - 5) return 'decreasing';
  return 'stable';
}

export function generateRiskRecommendations(assessment) {
  const recs = [];
  const { domainScores = {} } = assessment;

  if ((domainScores.identity || 0) > 60) {
    recs.push({ priority: 'critical', action: 'Implement MFA across all user accounts immediately', domain: 'identity' });
  }
  if ((domainScores.endpoint || 0) > 50) {
    recs.push({ priority: 'high', action: 'Deploy EDR solution and enforce patch management', domain: 'endpoint' });
  }
  if ((domainScores.network || 0) > 55) {
    recs.push({ priority: 'high', action: 'Segment network and implement Zero Trust architecture', domain: 'network' });
  }
  if ((domainScores.data || 0) > 60) {
    recs.push({ priority: 'critical', action: 'Enable encryption at rest for all sensitive data stores', domain: 'data' });
  }
  if ((domainScores.cloud || 0) > 50) {
    recs.push({ priority: 'medium', action: 'Run CSPM scan and remediate S3/blob misconfiguration', domain: 'cloud' });
  }

  return recs.sort((a, b) => {
    const order = { critical: 0, high: 1, medium: 2, low: 3 };
    return order[a.priority] - order[b.priority];
  });
}
