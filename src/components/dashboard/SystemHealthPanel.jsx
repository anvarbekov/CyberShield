'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiServer, FiCpu, FiDatabase, FiWifi, FiActivity } from 'react-icons/fi';

const SERVICES = [
  { id: 'ids',     label: 'Bosqin Aniqlash',    icon: FiActivity,  status: 'operational' },
  { id: 'fw',      label: 'Xavfsizlik Devori',  icon: FiServer,    status: 'operational' },
  { id: 'ml',      label: 'ML Xulosalash API',  icon: FiCpu,       status: 'operational' },
  { id: 'db',      label: 'Tahdid Bazasi',       icon: FiDatabase,  status: 'degraded'    },
  { id: 'feeds',   label: 'Razvedka Oqimlari',  icon: FiWifi,      status: 'operational' },
];

const STATUS = {
  operational: { dot: 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]', text: 'text-emerald-400', label: 'Ishlayapti'     },
  degraded:    { dot: 'bg-amber-400',                                            text: 'text-amber-400',  label: 'Yomonlashgan'  },
  outage:      { dot: 'bg-red-400',                                              text: 'text-red-400',    label: 'Ishlamayapti'  },
};

function MetricBar({ label, value, color = '#00d4cc' }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-[11px] text-white/40 font-mono">{label}</span>
        <span className="text-[11px] font-mono text-white/70">{value}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}/>
      </div>
    </div>
  );
}

export default function SystemHealthPanel() {
  const [m, setM] = useState({ cpu: 34, memory: 58, network: 72, disk: 41 });
  useEffect(() => {
    const iv = setInterval(() => setM({
      cpu: Math.floor(Math.random() * 40 + 20), memory: Math.floor(Math.random() * 30 + 40),
      network: Math.floor(Math.random() * 40 + 40), disk: Math.floor(Math.random() * 20 + 35),
    }), 5000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="glass rounded-2xl border border-white/8 p-5 h-full flex flex-col gap-6">
      <div>
        <h3 className="text-sm font-semibold text-white mb-0.5">Tizim Holati</h3>
        <p className="text-[11px] text-white/30 font-mono">Infratuzilma maqomi</p>
      </div>
      <div className="space-y-2">
        {SERVICES.map(({ id, label, icon: Icon, status }) => {
          const s = STATUS[status];
          return (
            <div key={id} className="flex items-center justify-between py-1.5">
              <div className="flex items-center gap-2"><Icon size={13} className="text-white/30"/><span className="text-xs text-white/60">{label}</span></div>
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${s.dot} ${status === 'operational' ? 'animate-pulse' : ''}`}/>
                <span className={`text-[10px] font-mono ${s.text}`}>{s.label}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div className="space-y-3">
        <p className="text-[10px] text-white/25 uppercase tracking-widest font-mono">Resurs Iste'moli</p>
        <MetricBar label="Protsessor"   value={m.cpu}     color="#00d4cc"/>
        <MetricBar label="Xotira"       value={m.memory}  color="#a78bfa"/>
        <MetricBar label="Tarmoq I/U"   value={m.network} color="#34d399"/>
        <MetricBar label="Disk"         value={m.disk}    color="#fbbf24"/>
      </div>
      <div className="pt-3 border-t border-white/5">
        <p className="text-[10px] text-white/25 font-mono mb-1">TIZIM ISHLASH VAQTI</p>
        <p className="text-lg font-syne font-bold text-emerald-400">99.97%</p>
        <p className="text-[10px] text-white/25 font-mono">So\'nggi 30 kun · SLA: 99.9%</p>
      </div>
    </div>
  );
}
