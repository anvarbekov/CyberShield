// useRiskScore.js
import { useState, useCallback } from 'react';
import { generateRiskAssessment } from '@/utils/mockData';
import { generateRiskRecommendations } from '@/services/riskService';

export function useRiskScore() {
  const [assessment, setAssessment] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const runAssessment = useCallback(async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const result = generateRiskAssessment();
    setAssessment(result);
    setRecommendations(generateRiskRecommendations(result));
    setHistory(prev => [result, ...prev].slice(0, 10));
    setLoading(false);
    return result;
  }, []);

  const overallScore = assessment
    ? Math.round(
        Object.values(assessment.domainScores || {}).reduce((a, b) => a + b, 0) /
        Math.max(Object.keys(assessment.domainScores || {}).length, 1)
      )
    : 0;

  return { assessment, overallScore, recommendations, loading, history, runAssessment };
}
