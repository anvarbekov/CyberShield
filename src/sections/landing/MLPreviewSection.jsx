'use client';
import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { FiCpu, FiZap, FiTrendingUp, FiShield } from 'react-icons/fi';

const generateData = () => Array.from({ length: 20 }, (_, i) => ({
  t: i,
  normal: Math.floor(Math.random() * 30 + 20),
  anomaly: i >= 12 && i <= 15 ? Math.floor(Math.random() * 60 + 60) : Math.floor(Math.random() * 15 + 5),
}));

const FEATURES = [
  { icon: FiCpu,        title: 'Neyron Tarmoq Modellari',  desc: '50M+ tahdid namunasida o\'qitilgan LSTM va Transformer arxitekturalari', color: 'text-cyber-400'   },
  { icon: FiZap,        title: 'Real Vaqt Xulosalash',     desc: 'Edge-da joylashtirilgan modellar bilan 100ms dan kam kechikish',           color: 'text-violet-400'  },
  { icon: FiTrendingUp, title: 'Moslashuvchi O\'rganish',  desc: 'Yangi tahdid razvedka oqimlaridan doimiy model qayta o\'qitish',          color: 'text-emerald-400' },
  { icon: FiShield,     title: 'Nol-kun Aniqlash',         desc: 'Avval ko\'rilmagan zararli dastur variantlarida 94.7% aniqlik',           color: 'text-amber-400'   },
];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass border border-white/10 rounded-lg px-3 py-2 text-xs font-mono">
      <p className="text-cyber-400">Oddiy: <span className="text-white">{payload[0]?.value}</span></p>
      <p className="text-red-400">Anomaliya: <span className="text-white">{payload[1]?.value}</span></p>
    </div>
  );
};

export default function MLPreviewSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [data, setData] = useState(generateData());
  const [confidence, setConfidence] = useState(94.7);

  useEffect(() => {
    const iv = setInterval(() => { setData(generateData()); setConfidence(+(92 + Math.random() * 6).toFixed(1)); }, 3000);
    return () => clearInterval(iv);
  }, []);

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-violet-600/8 blur-[120px] rounded-full pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
            <span className="cyber-badge mb-4">Sun'iy Intellekt / Mashina O'qitishi</span>
            <h2 className="text-3xl md:text-4xl font-syne font-bold mb-4">
              Hujumchilardan <span className="gradient-text">tezroq o'ylaydigan</span> AI
            </h2>
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              CyberShield ML mexanizmi xulq-atvor naqshlarini, tarmoq oqimlarini va tizim telemetriyasini tahlil qilib, hujumlarni zarar etkazishdan oldin bashorat qiladi.
            </p>
            <div className="space-y-4">
              {FEATURES.map(({ icon: Icon, title, desc, color }, i) => (
                <motion.div key={title} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg glass border border-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={14} className={color} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white/80 mb-0.5">{title}</p>
                    <p className="text-xs text-white/35">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}>
            <div className="glass rounded-2xl border border-white/8 p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-white/40 font-mono mb-0.5">ML ANOMALIYA ANIQLASH</p>
                  <p className="text-sm font-semibold text-white">Tarmoq Xulq-atvor Tahlili</p>
                </div>
                <div className="text-right">
                  <motion.p key={confidence} initial={{ scale: 1.2 }} animate={{ scale: 1 }} className="text-2xl font-syne font-bold text-cyber-400">{confidence}%</motion.p>
                  <p className="text-[10px] text-white/30 font-mono">MODEL ANIQLIGI</p>
                </div>
              </div>
              <div className="h-48 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="mlN" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#00d4cc" stopOpacity={0.3}/><stop offset="95%" stopColor="#00d4cc" stopOpacity={0}/></linearGradient>
                      <linearGradient id="mlA" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/><stop offset="95%" stopColor="#ef4444" stopOpacity={0}/></linearGradient>
                    </defs>
                    <XAxis dataKey="t" hide/><YAxis hide/>
                    <Tooltip content={<CustomTooltip/>}/>
                    <Area type="monotone" dataKey="normal"  stroke="#00d4cc" strokeWidth={2} fill="url(#mlN)"/>
                    <Area type="monotone" dataKey="anomaly" stroke="#ef4444" strokeWidth={2} fill="url(#mlA)"/>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 text-white/40"><span className="w-2 h-2 rounded-full bg-cyber-400 shadow-neon"/> Oddiy trafik</span>
                  <span className="flex items-center gap-1.5 text-white/40"><span className="w-2 h-2 rounded-full bg-red-400"/> Anomaliya</span>
                </div>
                <span className="flex items-center gap-1.5 text-emerald-400 font-mono"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"/> JONLI</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
