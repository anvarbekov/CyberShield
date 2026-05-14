'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis
} from 'recharts';
import { FiShield, FiAlertTriangle, FiActivity, FiCpu, FiRefreshCw, FiArrowUp, FiArrowDown } from 'react-icons/fi';
import dynamic from 'next/dynamic';
import { generateTimeSeriesData } from '@/utils/mockData';
import { formatNumber } from '@/lib/utils';
import RiskMeter from '@/components/charts/RiskMeter';

const LiveAttackFeed   = dynamic(() => import('@/components/dashboard/LiveAttackFeed'), { ssr: false });
const SystemHealthPanel = dynamic(() => import('@/components/dashboard/SystemHealthPanel'), { ssr: false });
const TerminalConsole  = dynamic(() => import('@/components/dashboard/TerminalConsole'), { ssr: false });

const getKPIs = () => [
  { label: 'Bugun Bloklangan Tahdidlar', value: formatNumber(Math.floor(Math.random()*3000+10000)), change: `+${(Math.random()*10+2).toFixed(1)}%`, up: true,  icon: FiShield,        color: 'text-cyber-400',   border: 'border-cyber-500/20' },
  { label: 'Faol Hodisalar',       value: Math.floor(Math.random()*10+3),                    change: `-${Math.floor(Math.random()*3+1)}`, up: false, icon: FiAlertTriangle, color: 'text-red-400',     border: 'border-red-500/20'  },
  { label: 'Aniqlash Darajasi',         value: `${(Math.random()*2+98).toFixed(1)}%`,              change: '+0.3%', up: true,  icon: FiActivity, color: 'text-emerald-400', border: 'border-white/8'     },
  { label: 'ML Aniqligi',            value: `${(Math.random()*3+93).toFixed(1)}%`,              change: '+1.2%', up: true,  icon: FiCpu,      color: 'text-violet-400',  border: 'border-white/8'     },
];

const RADAR_DOMAINS = ['Network','Endpoint','Identity','Data','Application','Cloud'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass border border-white/10 rounded-xl px-3 py-2 text-xs font-mono">
      <p className="text-white/40 mb-1">{label}</p>
      {payload.map(p => <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>)}
    </div>
  );
};

export default function DashboardPage() {
  const [kpis, setKpis] = useState(getKPIs());
  const [timeData, setTimeData] = useState(() => generateTimeSeriesData(24));
  const [riskScore] = useState(() => Math.floor(Math.random()*30+45));
  const [refreshing, setYangilashing] = useState(false);
  const [lastYangilash, setLastYangilash] = useState(new Date());

  const radarData = RADAR_DOMAINS.map(d => ({
    domain: d, score: Math.floor(Math.random()*50+40), fullMark: 100,
  }));

  const refresh = async () => {
    setYangilashing(true);
    await new Promise(r => setTimeout(r, 600));
    setKpis(getKPIs());
    setTimeData(generateTimeSeriesData(24));
    setLastYangilash(new Date());
    setYangilashing(false);
  };

  useEffect(() => {
    const iv = setInterval(refresh, 8000);
    return () => clearInterval(iv);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto bg-[#030305]">
      <div className="sticky top-0 z-20 bg-black/60 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-syne font-bold text-white">SOC Ko\'rinishi</h1>
          <p className="text-xs text-white/30 font-mono mt-0.5">Oxirgi yangilanish: {lastYangilash.toLocaleTimeString()}</p>
        </div>
        <motion.button whileHover={{ scale: 1.03 }} onClick={refresh} disabled={refreshing}
          className="flex items-center gap-2 px-4 py-2 glass border border-white/10 rounded-xl text-xs text-white/50 hover:text-white transition-colors">
          <FiRefreshCw size={13} className={refreshing ? 'animate-spin text-cyber-400' : ''} /> Yangilash
        </motion.button>
      </div>

      <div className="p-6 space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map(({ label, value, change, up, icon: Icon, color, border }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i*0.07 }}
              className={`glass rounded-2xl border ${border} p-5`}>
              <div className="flex items-center justify-between mb-3">
                <Icon size={16} className={color} />
                <span className={`flex items-center gap-0.5 text-[11px] font-mono ${up ? 'text-emerald-400' : 'text-red-400'}`}>
                  {up ? <FiArrowUp size={10}/> : <FiArrowDown size={10}/>} {change}
                </span>
              </div>
              <p className="text-2xl font-syne font-black text-white mb-0.5">{value}</p>
              <p className="text-xs text-white/35">{label}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass rounded-2xl border border-white/8 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-white">Tahdid Faoliyati</h3>
                <p className="text-[11px] text-white/30 font-mono mt-0.5">So\'nggi 24 soat</p>
              </div>
              <div className="flex items-center gap-3 text-[10px] font-mono">
                <span className="flex items-center gap-1.5 text-cyber-400"><span className="w-2 h-2 rounded-full bg-cyber-400"/> Aniqlandi</span>
                <span className="flex items-center gap-1.5 text-red-400"><span className="w-2 h-2 rounded-full bg-red-400"/> Bloklandi</span>
              </div>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timeData}>
                  <defs>
                    <linearGradient id="gD" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00d4cc" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00d4cc" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="gB" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="hour" tick={{ fill:'rgba(255,255,255,0.25)', fontSize:10 }} tickLine={false} axisLine={false}/>
                  <YAxis tick={{ fill:'rgba(255,255,255,0.25)', fontSize:10 }} tickLine={false} axisLine={false}/>
                  <Tooltip content={<CustomTooltip/>}/>
                  <Area type="monotone" dataKey="detected" name="Aniqlandi" stroke="#00d4cc" strokeWidth={2} fill="url(#gD)" dot={false}/>
                  <Area type="monotone" dataKey="blocked"  name="Bloklandi"  stroke="#ef4444" strokeWidth={2} fill="url(#gB)" dot={false}/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass rounded-2xl border border-white/8 p-5 flex flex-col items-center justify-center">
            <p className="text-sm font-semibold text-white mb-1">Xavf Ko'rsatkichi</p>
            <p className="text-[11px] text-white/30 font-mono mb-4">Joriy holat</p>
            <RiskMeter score={riskScore} size={160} label=""/>
            <div className="mt-4 w-full grid grid-cols-2 gap-2">
              <div className="glass rounded-xl border border-white/5 p-2.5 text-center">
                <p className="text-sm font-syne font-bold text-amber-400">{Math.floor(Math.random()*5+2)}</p>
                <p className="text-[10px] text-white/25 font-mono">Ochiq Zaifliklar</p>
              </div>
              <div className="glass rounded-xl border border-white/5 p-2.5 text-center">
                <p className="text-sm font-syne font-bold text-emerald-400">{Math.floor(Math.random()*10+88)}%</p>
                <p className="text-[10px] text-white/25 font-mono">Qamrov</p>
              </div>
            </div>
          </div>
        </div>

        {/* Live feed + health */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 min-h-80"><LiveAttackFeed maxItems={8}/></div>
          <div className="min-h-80"><SystemHealthPanel/></div>
        </div>

        {/* Radar + Terminal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass rounded-2xl border border-white/8 p-5">
            <h3 className="text-sm font-semibold text-white mb-1">Hujum Yuzasi</h3>
            <p className="text-[11px] text-white/30 font-mono mb-3">Domen xavf taqsimoti</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} margin={{ top:5, right:20, bottom:5, left:20 }}>
                  <PolarGrid stroke="rgba(255,255,255,0.06)"/>
                  <PolarAngleAxis dataKey="domain" tick={{ fill:'rgba(255,255,255,0.4)', fontSize:11 }}/>
                  <Radar dataKey="score" stroke="#00d4cc" fill="#00d4cc" fillOpacity={0.15} strokeWidth={2}/>
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="h-72 lg:h-auto"><TerminalConsole/></div>
        </div>
      </div>
    </main>
  );
}
