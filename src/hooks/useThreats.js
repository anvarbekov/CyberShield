// useThreats.js
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';
import { subscribeToThreats, getThreatStats, addThreat, updateThreat, deleteThreat } from '@/services/threatService';
import { generateMockThreats } from '@/utils/mockData';

export function useThreats(useMock = true) {
  const { user } = useAuth();
  const [threats, setThreats] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (useMock || !user) {
      const mock = generateMockThreats(20);
      setThreats(mock);
      setStats({
        total: mock.length,
        bySeverity: mock.reduce((a, t) => { a[t.severity] = (a[t.severity] || 0) + 1; return a; }, {}),
        byStatus: mock.reduce((a, t) => { a[t.status] = (a[t.status] || 0) + 1; return a; }, {}),
        recent: mock.slice(0, 5),
      });
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsub = subscribeToThreats(user.uid, (data) => {
      setThreats(data);
      setLoading(false);
    });

    getThreatStats(user.uid).then(setStats).catch(setError);

    return unsub;
  }, [user, useMock]);

  const add = useCallback(async (data) => {
    if (!user) return;
    return addThreat(user.uid, data);
  }, [user]);

  const update = useCallback(async (id, data) => {
    return updateThreat(id, data);
  }, []);

  const remove = useCallback(async (id) => {
    return deleteThreat(id);
  }, []);

  const refresh = useCallback(() => {
    if (useMock) {
      setThreats(generateMockThreats(20));
    }
  }, [useMock]);

  return { threats, stats, loading, error, add, update, remove, refresh };
}
