'use client';

import { motion } from 'framer-motion';
import { FiAlertTriangle, FiMapPin, FiClock, FiShield, FiMoreHorizontal } from 'react-icons/fi';
import { timeAgo, getSeverityColor } from '@/lib/utils';

const SEVERITY_CONFIG = {
  critical: { badge: 'bg-red-500/15 text-red-400 border-red-500/25', glow: 'shadow-[0_0_20px_rgba(239,68,68,0.15)]', dot: 'bg-red-400' },
  high: { badge: 'bg-orange-500/15 text-orange-400 border-orange-500/25', glow: 'shadow-[0_0_20px_rgba(249,115,22,0.15)]', dot: 'bg-orange-400' },
  medium: { badge: 'bg-amber-500/15 text-amber-400 border-amber-500/25', glow: '', dot: 'bg-amber-400' },
  low: { badge: 'bg-sky-500/15 text-sky-400 border-sky-500/25', glow: '', dot: 'bg-sky-400' },
};

export default function ThreatCard({ threat, compact = false, onClick }) {
  const cfg = SEVERITY_CONFIG[threat.severity] || SEVERITY_CONFIG.medium;

  if (compact) {
    return (
      <motion.div
        whileHover={{ x: 2 }}
        onClick={onClick}
        className="flex items-center gap-3 p-3 rounded-xl bg-white/2 border border-white/5 hover:border-white/10 transition-all cursor-pointer"
      >
        <span className={`w-2 h-2 rounded-full ${cfg.dot} flex-shrink-0`} />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-white/70 truncate">{threat.type || threat.category}</p>
          <p className="text-[10px] text-white/30 font-mono truncate">{threat.sourceIP}</p>
        </div>
        <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border flex-shrink-0 ${cfg.badge}`}>
          {threat.severity?.toUpperCase()}
        </span>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      onClick={onClick}
      className={`glass rounded-2xl border border-white/8 hover:border-white/12 p-5 cursor-pointer transition-all ${cfg.glow}`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${cfg.badge}`}>
            <FiAlertTriangle size={14} />
          </div>
          <div>
            <p className="text-sm font-semibold text-white/85">{threat.type || threat.category}</p>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${cfg.badge}`}>
              {threat.severity?.toUpperCase()}
            </span>
          </div>
        </div>
        <button className="text-white/20 hover:text-white/50 transition-colors">
          <FiMoreHorizontal size={16} />
        </button>
      </div>

      {/* Description */}
      {threat.description && (
        <p className="text-xs text-white/40 leading-relaxed mb-3 line-clamp-2">{threat.description}</p>
      )}

      {/* Meta row */}
      <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-[11px] text-white/30 font-mono">
        {threat.sourceIP && (
          <span className="flex items-center gap-1">
            <FiShield size={10} /> {threat.sourceIP}
          </span>
        )}
        {(threat.sourceCountry || threat.country) && (
          <span className="flex items-center gap-1">
            <FiMapPin size={10} /> {threat.sourceCountry || threat.country}
          </span>
        )}
        <span className="flex items-center gap-1">
          <FiClock size={10} /> {timeAgo(threat.timestamp || threat.detectedAt)}
        </span>
      </div>

      {/* MITRE / Tags */}
      {threat.mitreId && (
        <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-2">
          <span className="text-[10px] text-white/25 font-mono">MITRE:</span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyber-500/10 text-cyber-400 border border-cyber-500/20">
            {threat.mitreId}
          </span>
        </div>
      )}
    </motion.div>
  );
}
