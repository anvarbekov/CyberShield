'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAlertTriangle, FiMapPin, FiClock } from 'react-icons/fi';
import { generateMockThreats } from '@/utils/mockData';
import { timeAgo, getSeverityColor } from '@/lib/utils';

const SEVERITY_BADGE = {
  critical: 'bg-red-500/15 text-red-400 border-red-500/20',
  high:     'bg-orange-500/15 text-orange-400 border-orange-500/20',
  medium:   'bg-amber-500/15 text-amber-400 border-amber-500/20',
  low:      'bg-sky-500/15 text-sky-400 border-sky-500/20',
};

const SEV_UZ = { critical: 'KRITIK', high: 'YUQORI', medium: "O'RTA", low: 'PAST' };

export default function LiveAttackFeed({ maxItems = 8 }) {
  const [attacks, setAttacks] = useState(() => generateMockThreats(6));

  useEffect(() => {
    const iv = setInterval(() => {
      const [t] = generateMockThreats(1);
      t.timestamp = new Date();
      setAttacks(prev => [t, ...prev].slice(0, maxItems));
    }, 4000);
    return () => clearInterval(iv);
  }, [maxItems]);

  return (
    <div className="glass rounded-2xl border border-white/8 p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div>
          <h3 className="text-sm font-semibold text-white">Jonli Hujum Oqimi</h3>
          <p className="text-[11px] text-white/30 font-mono mt-0.5">Real vaqt global tahdidlar</p>
        </div>
        <span className="flex items-center gap-1.5 text-[10px] text-red-400 font-mono bg-red-500/10 border border-red-500/20 px-2 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"/>JONLI
        </span>
      </div>
      <div className="flex-1 overflow-y-auto space-y-2 scrollbar-hide">
        <AnimatePresence initial={false}>
          {attacks.map((a, i) => {
            const sc = SEVERITY_BADGE[a.severity] || SEVERITY_BADGE.medium;
            return (
              <motion.div key={a.id} layout initial={{ opacity: 0, x: -20, height: 0 }} animate={{ opacity: 1, x: 0, height: 'auto' }} exit={{ opacity: 0, x: 20, height: 0 }} transition={{ duration: 0.3 }}
                className="flex items-start gap-3 p-3 rounded-xl bg-white/3 border border-white/5 hover:border-white/8 transition-colors">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 border ${sc} mt-0.5`}><FiAlertTriangle size={12}/></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <p className="text-xs font-semibold text-white/80 truncate">{a.type || a.category}</p>
                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border flex-shrink-0 ${sc}`}>{SEV_UZ[a.severity] || a.severity?.toUpperCase()}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-white/30 font-mono">
                    <span className="flex items-center gap-1"><FiMapPin size={9}/>{a.sourceCountry || a.country || 'Noma\'lum'}</span>
                    <span className="flex items-center gap-1"><FiClock size={9}/>{timeAgo(a.timestamp || a.detectedAt)}</span>
                  </div>
                </div>
                <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2 ${a.severity === 'critical' ? 'bg-red-400 animate-pulse' : a.severity === 'high' ? 'bg-orange-400' : a.severity === 'medium' ? 'bg-amber-400' : 'bg-sky-400'}`}/>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      <div className="flex-shrink-0 pt-3 border-t border-white/5 mt-3">
        <p className="text-[10px] text-white/25 font-mono text-center">Oxirgi {attacks.length} ta — har 4 soniyada yangilanadi</p>
      </div>
    </div>
  );
}
