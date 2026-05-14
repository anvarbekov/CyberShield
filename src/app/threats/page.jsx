'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAlertTriangle, FiMail, FiGlobe, FiShield, FiTerminal } from 'react-icons/fi';
import dynamic from 'next/dynamic';
import { generateMockThreats } from '@/utils/mockData';
import ThreatTable from '@/components/threats/ThreatTable';
import DashboardSidebar from '@/components/layout/DashboardSidebar';

const PhishingChecker = dynamic(() => import('@/components/threats/PhishingChecker'), { ssr: false });
const IPChecker       = dynamic(() => import('@/components/threats/IPChecker'),       { ssr: false });
const MalwareScanner  = dynamic(() => import('@/components/threats/MalwareScanner'),  { ssr: false });
const TerminalConsole = dynamic(() => import('@/components/dashboard/TerminalConsole'), { ssr: false });

const TABS = [
  { id: 'monitor',  label: 'Jonli Monitor',     icon: FiAlertTriangle },
  { id: 'phishing', label: 'Fishing Tekshiruvchi', icon: FiMail          },
  { id: 'ip',       label: 'IP Skaner',       icon: FiGlobe         },
  { id: 'malware',  label: 'Zararli Dastur Skaneri',  icon: FiShield        },
  { id: 'console',  label: 'Kiber Konsol',    icon: FiTerminal      },
];

export default function ThreatsPage() {
  const [tab, setTab] = useState('monitor');
  const [threats, setThreats] = useState(() => generateMockThreats(30));
  const [loading, setLoading] = useState(false);

  const refresh = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    setThreats(generateMockThreats(30));
    setLoading(false);
  };

  return (
    <div className="flex h-screen bg-[#030305] overflow-hidden">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto flex flex-col">
        <div className="sticky top-0 z-20 bg-black/60 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between flex-shrink-0">
          <div>
            <h1 className="text-lg font-syne font-bold text-white">Tahdid Aniqlash</h1>
            <p className="text-xs text-white/30 font-mono mt-0.5">Real vaqt tahdid razvedkasi va tahlil vositalari</p>
          </div>
          <span className="flex items-center gap-1.5 text-[10px] text-red-400 font-mono bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"/>LIVE
          </span>
        </div>

        <div className="border-b border-white/5 px-6 flex-shrink-0">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide py-2">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setTab(id)}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all flex-shrink-0 ${
                  tab === id ? 'text-white bg-cyber-500/15 border border-cyber-500/25' : 'text-white/40 hover:text-white/70 hover:bg-white/5 border border-transparent'
                }`}>
                <Icon size={13}/> {label}
                {tab === id && (
                  <motion.div layoutId="tab-ul" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-cyber-400 rounded-full"/>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              {tab === 'monitor'  && <ThreatTable threats={threats} onRefresh={refresh} loading={loading}/>}
              {tab === 'phishing' && <PhishingChecker/>}
              {tab === 'ip'       && <IPChecker/>}
              {tab === 'malware'  && <MalwareScanner/>}
              {tab === 'console'  && <div className="h-[600px]"><TerminalConsole/></div>}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
