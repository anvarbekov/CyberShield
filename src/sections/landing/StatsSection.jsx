'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import CountUp from 'react-countup';

const STATS = [
  { value: 2.4,  suffix: 'M+', label: 'Tahdid Aniqlandi',     sub: 'barcha tugunlarda',       color: 'from-cyber-400 to-cyan-400'    },
  { value: 99.7, suffix: '%',  label: 'Aniqlash Darajasi',     sub: 'ML aniqligi',             color: 'from-emerald-400 to-teal-400'  },
  { value: 0.3,  suffix: 's',  label: "O'rt. Javob Vaqti",    sub: 'tahdidni zararsizlantirish',color: 'from-violet-400 to-purple-400' },
  { value: 150,  suffix: '+',  label: 'Mamlakat Monitoringi',  sub: 'global tahdid razvedkasi', color: 'from-amber-400 to-orange-400'  },
];

function StatCard({ value, suffix, label, sub, color, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative group glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all overflow-hidden">
      <div className={`absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br ${color} opacity-10 blur-2xl rounded-full group-hover:opacity-20 transition-opacity`} />
      <div className={`text-4xl font-syne font-black bg-gradient-to-r ${color} bg-clip-text text-transparent mb-1`}>
        {inView ? <CountUp start={0} end={value} duration={2.5} decimals={value % 1 !== 0 ? 1 : 0} suffix={suffix} useEasing /> : `0${suffix}`}
      </div>
      <p className="text-white/80 font-semibold text-sm mb-0.5">{label}</p>
      <p className="text-white/30 text-xs font-mono">{sub}</p>
      <div className={`absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${color} transition-all duration-700`} />
    </motion.div>
  );
}

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  return (
    <section ref={ref} className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-500/3 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-14">
          <span className="cyber-badge mb-4">Platforma Statistikasi</span>
          <h2 className="text-3xl md:text-4xl font-syne font-bold mb-4">
            Xavfsizlik jamoalari <span className="gradient-text">ishonadi</span>
          </h2>
          <p className="text-white/40 text-sm max-w-md mx-auto">Global tahdid razvedka tarmog'imizdan real vaqt ko'rsatkichlari</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat, i) => <StatCard key={stat.label} {...stat} index={i} />)}
        </div>
      </div>
    </section>
  );
}
