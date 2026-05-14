'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronUp, FiChevronDown, FiSearch, FiFilter, FiRefreshCw } from 'react-icons/fi';
import { timeAgo } from '@/lib/utils';

const SEVERITY_BADGE = {
  critical: 'bg-red-500/15 text-red-400 border-red-500/20',
  high: 'bg-orange-500/15 text-orange-400 border-orange-500/20',
  medium: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  low: 'bg-sky-500/15 text-sky-400 border-sky-500/20',
};

const SEVERITY_ORDER = { critical: 0, high: 1, medium: 2, low: 3 };

export default function ThreatTable({ tahdid = [], onRefresh, loading = false }) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState('timestamp');
  const [sortDir, setSortDir] = useState('desc');
  const [severityFilter, setDarajasiFilter] = useState('all');

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };

  const filtered = tahdid
    .filter(t => {
      const matchSearch = !search ||
        t.type?.toLowerCase().includes(search.toLowerCase()) ||
        t.sourceIP?.includes(search) ||
        t.country?.toLowerCase().includes(search.toLowerCase());
      const matchSev = severityFilter === 'all' || t.severity === severityFilter;
      return matchSearch && matchSev;
    })
    .sort((a, b) => {
      let va = a[sortKey], vb = b[sortKey];
      if (sortKey === 'severity') { va = SEVERITY_ORDER[va]; vb = SEVERITY_ORDER[vb]; }
      if (sortKey === 'timestamp' || sortKey === 'detectedAt') {
        va = new Date(va).getTime(); vb = new Date(vb).getTime();
      }
      return sortDir === 'asc' ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
    });

  const SortIcon = ({ col }) => sortKey === col
    ? (sortDir === 'asc' ? <FiChevronUp size={12} /> : <FiChevronDown size={12} />)
    : <FiChevronDown size={12} className="opacity-20" />;

  return (
    <div className="glass rounded-2xl border border-white/8 overflow-hidden flex flex-col">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-4 border-b border-white/5">
        {/* Search */}
        <div className="relative flex-1">
          <FiSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Tahdid, IP, mamlakat qidiring..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white/3 border border-white/8 rounded-lg pl-9 pr-3 py-2 text-sm text-white/70 placeholder-white/20 focus:outline-none focus:border-cyber-500/40 font-mono"
          />
        </div>

        {/* Darajasi filter */}
        <div className="flex items-center gap-1.5">
          <FiFilter size={12} className="text-white/30" />
          {['all', 'critical', 'high', 'medium', 'low'].map(s => (
            <button
              key={s}
              onClick={() => setDarajasiFilter(s)}
              className={`text-[11px] px-2.5 py-1.5 rounded-lg font-mono transition-all capitalize ${
                severityFilter === s
                  ? 'bg-cyber-500/20 text-cyber-400 border border-cyber-500/30'
                  : 'text-white/30 hover:text-white/60 border border-transparent'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {onRefresh && (
          <button
            onClick={onRefresh}
            className={`flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors px-2 ${loading ? 'animate-spin' : ''}`}
          >
            <FiRefreshCw size={13} />
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5">
              {[
                { key: 'type', label: 'Turi' },
                { key: 'severity', label: 'Darajasi' },
                { key: 'sourceIP', label: 'Manba IP' },
                { key: 'country', label: 'Mamlakat' },
                { key: 'timestamp', label: 'Aniqlangan' },
                { key: 'status', label: 'Holat' },
              ].map(col => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className="text-left px-4 py-3 text-[11px] text-white/30 font-mono uppercase tracking-wider cursor-pointer hover:text-white/60 transition-colors select-none"
                >
                  <span className="flex items-center gap-1">
                    {col.label} <SortIcon col={col.key} />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-white/25 text-sm font-mono">
                    Filtrlarga mos tahdid topilmadi
                  </td>
                </tr>
              ) : (
                filtered.map((threat, i) => {
                  const badge = SEVERITY_BADGE[threat.severity] || SEVERITY_BADGE.medium;
                  return (
                    <motion.tr
                      key={threat.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.02 }}
                      className="border-b border-white/3 hover:bg-white/2 transition-colors"
                    >
                      <td className="px-4 py-3 text-white/70 font-medium text-xs">{threat.type || threat.category}</td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${badge}`}>
                          {threat.severity?.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-white/40 font-mono text-xs">{threat.sourceIP || '—'}</td>
                      <td className="px-4 py-3 text-white/40 text-xs">{threat.country || threat.sourceMamlakat || '—'}</td>
                      <td className="px-4 py-3 text-white/30 text-xs font-mono">
                        {timeAgo(threat.timestamp || threat.detectedAt)}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                          threat.status === 'blocked' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                          threat.status === 'investigating' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                          'bg-white/5 text-white/30 border-white/10'
                        }`}>
                          {(threat.status || 'detected').toUpperCase()}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-4 py-2.5 border-t border-white/5 text-[10px] text-white/25 font-mono">
        Ko'rsatilmoqda {filtered.length} dan {tahdid.length} tahdid
      </div>
    </div>
  );
}
