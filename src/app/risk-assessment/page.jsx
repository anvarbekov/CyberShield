'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis } from 'recharts';
import { FiShield, FiAlertTriangle, FiRefreshCw, FiDownload, FiCheckSquare } from 'react-icons/fi';
import RiskMeter from '@/components/charts/RiskMeter';
import { generateRiskAssessment } from '@/utils/mockData';
import DashboardSidebar from '@/components/layout/DashboardSidebar';

const RISK_DOMAINS = [
  { key: 'tarmoq', label: 'Network Security' },
  { key: 'qurilma', label: 'Endpoint Protection' },
  { key: 'identifikatsiya', label: 'Identity & Access' },
  { key: 'ma\'lumot', label: 'Data Protection' },
  { key: 'ilova', label: 'App Security' },
  { key: 'bulut', label: 'Cloud Infrastructure' },
];

const CONTROLS = [
  { id: 1, title: 'Ko\'p Faktorli Autentifikatsiya', domain: 'identifikatsiya', priority: 'critical', effort: 'Low', impact: 'High', done: false },
  { id: 2, title: 'Yamaqlarni Boshqarish Dasturi', domain: 'qurilma', priority: 'high', effort: 'Medium', impact: 'High', done: false },
  { id: 3, title: 'Tarmoq Segmentatsiyasi', domain: 'tarmoq', priority: 'high', effort: 'High', impact: 'High', done: true },
  { id: 4, title: 'Saqlangan Ma\'lumotlarni Shifrlash', domain: 'ma\'lumot', priority: 'critical', effort: 'Medium', impact: 'Critical', done: false },
  { id: 5, title: 'WAF Joylashtirish', domain: 'ilova', priority: 'medium', effort: 'Medium', impact: 'High', done: true },
  { id: 6, title: 'Bulut CSPM Vositalari', domain: 'bulut', priority: 'medium', effort: 'Low', impact: 'Medium', done: false },
  { id: 7, title: 'Xavfsizlik Haqida Treninglar', domain: 'identifikatsiya', priority: 'low', effort: 'Low', impact: 'Medium', done: true },
  { id: 8, title: 'Hodisaga Javob Rejasi', domain: 'tarmoq', priority: 'high', effort: 'Medium', impact: 'High', done: false },
];

const PRIORITY_BADGE = {
  critical: 'bg-red-500/15 text-red-400 border-red-500/20',
  high: 'bg-orange-500/15 text-orange-400 border-orange-500/20',
  medium: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  low: 'bg-sky-500/15 text-sky-400 border-sky-500/20',
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass border border-white/10 rounded-lg px-3 py-2 text-xs font-mono">
      <p className="text-white/50 mb-1">{label}</p>
      <p className="text-cyber-400">Score: {payload[0]?.value}</p>
    </div>
  );
};

export default function RiskAssessmentPage() {
  const [assessment, setAssessment] = useState(null);
  const [controls, setControls] = useState(CONTROLS);
  const [loading, setLoading] = useState(false);

  const runAssessment = () => {
    setLoading(true);
    setTimeout(() => {
      setAssessment(generateRiskAssessment());
      setLoading(false);
    }, 1200);
  };

  useEffect(() => { runAssessment(); }, []);

  const toggleControl = (id) => {
    setControls(prev => prev.map(c => c.id === id ? { ...c, done: !c.done } : c));
  };

  const overallScore = assessment
    ? Math.round(RISK_DOMAINS.reduce((acc, d) => acc + (assessment.domainScores?.[d.key] || 50), 0) / RISK_DOMAINS.length)
    : 62;

  const radarData = RISK_DOMAINS.map(d => ({
    domain: d.label.split(' ')[0],
    score: assessment?.domainScores?.[d.key] || Math.floor(Math.random() * 50 + 40),
  }));

  const barData = RISK_DOMAINS.map(d => ({
    name: d.label.split(' ')[0],
    score: assessment?.domainScores?.[d.key] || Math.floor(Math.random() * 50 + 40),
    full: 100,
  }));

  return (
    <div className="flex h-screen bg-[#030305] overflow-hidden">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-black/60 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-syne font-bold text-white">Xavf Baholash</h1>
            <p className="text-xs text-white/30 font-mono mt-0.5">Keng qamrovli xavfsizlik holati baholash</p>
          </div>
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.03 }}
              onClick={runAssessment}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 glass border border-white/10 rounded-xl text-xs text-white/60 hover:text-white transition-colors"
            >
              <FiRefreshCw size={13} className={loading ? 'animate-spin' : ''} />
              {loading ? 'Baholanmoqda...' : 'Baholashni Qayta O\'tkazish'}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-2 px-4 py-2 bg-cyber-500/15 border border-cyber-500/30 rounded-xl text-xs text-cyber-400 hover:bg-cyber-500/20 transition-colors"
            >
              <FiDownload size={13} /> Hisobotni Eksport Qilish
            </motion.button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Top row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Risk meter */}
            <div className="glass rounded-2xl border border-white/8 p-6 flex flex-col items-center justify-center">
              <p className="text-xs text-white/30 font-mono mb-4 uppercase tracking-widest">Umumiy Xavf Ko'rsatkichi</p>
              <RiskMeter score={overallScore} label="" size={180} />
              <div className="mt-4 grid grid-cols-2 gap-3 w-full">
                <div className="glass rounded-xl p-3 border border-white/5 text-center">
                  <p className="text-lg font-syne font-bold text-red-400">{controls.filter(c => !c.done && c.priority === 'critical').length}</p>
                  <p className="text-[10px] text-white/30 font-mono">Kritik Ochiq</p>
                </div>
                <div className="glass rounded-xl p-3 border border-white/5 text-center">
                  <p className="text-lg font-syne font-bold text-emerald-400">{controls.filter(c => c.done).length}</p>
                  <p className="text-[10px] text-white/30 font-mono">Bajarilgan Nazorat</p>
                </div>
              </div>
            </div>

            {/* Radar */}
            <div className="glass rounded-2xl border border-white/8 p-5">
              <p className="text-sm font-semibold text-white mb-1">Hujum Yuzasi Qamrovi</p>
              <p className="text-[11px] text-white/30 font-mono mb-3">Xavfsizlik domen ballari</p>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart ma\'lumot={radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.06)" />
                    <PolarAngleAxis ma\'lumotKey="domain" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }} />
                    <Radar ma\'lumotKey="score" stroke="#00d4cc" fill="#00d4cc" fillOpacity={0.15} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bar chart */}
            <div className="glass rounded-2xl border border-white/8 p-5">
              <p className="text-sm font-semibold text-white mb-1">Domen Xavf Ballari</p>
              <p className="text-[11px] text-white/30 font-mono mb-3">Past bo\'lishi yaxshi</p>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart ma\'lumot={barData} layout="vertical" margin={{ left: 0, right: 10 }}>
                    <XAxis type="number" domain={[0, 100]} hide />
                    <YAxis type="category" ma\'lumotKey="name" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 10 }} width={50} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar ma\'lumotKey="score" fill="#00d4cc" fillOpacity={0.7} radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Controls checklist */}
          <div className="glass rounded-2xl border border-white/8 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
              <div>
                <h3 className="text-sm font-semibold text-white">Xavfsizlik Nazorat Elementlari</h3>
                <p className="text-[11px] text-white/30 font-mono mt-0.5">Tuzatish ro'yxati</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyber-500 to-emerald-400 rounded-full transition-all duration-500"
                    style={{ width: `${(controls.filter(c => c.done).length / controls.length) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-white/40 font-mono">
                  {controls.filter(c => c.done).length}/{controls.length}
                </span>
              </div>
            </div>

            <div className="divide-y divide-white/3">
              {controls.map(control => (
                <motion.div
                  key={control.id}
                  layout
                  className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/2 transition-colors"
                >
                  <button
                    onClick={() => toggleControl(control.id)}
                    className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border transition-all ${
                      control.done
                        ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                        : 'border-white/15 hover:border-white/30'
                    }`}
                  >
                    {control.done && <FiCheckSquare size={12} />}
                  </button>

                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${control.done ? 'line-through text-white/30' : 'text-white/80'}`}>
                      {control.title}
                    </p>
                    <p className="text-[10px] text-white/25 font-mono capitalize">{control.domain} · Effort: {control.effort}</p>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[10px] font-mono text-white/25">Impact: {control.impact}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${PRIORITY_BADGE[control.priority]}`}>
                      {control.priority.toUpperCase()}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
