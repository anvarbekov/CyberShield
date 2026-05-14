'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiShield, FiActivity, FiCpu, FiGlobe, FiAlertTriangle, FiLock, FiBarChart2, FiZap } from 'react-icons/fi';

const FEATURES = [
  { icon: FiShield,       title: 'Real Vaqt Himoya',       desc: 'Tahdidlarni millisekundlarda aniqlash va bloklash. Doimiy monitoring va avtomatik javob.',                             tags: ['IDS', 'Firewall', 'SIEM'],            color: 'from-cyber-500/20 to-transparent', border: 'border-cyber-500/20', icon_c: 'text-cyber-400' },
  { icon: FiCpu,          title: 'ML Tahdid Aniqlash',      desc: 'LSTM neyron tarmoqlari asosida noma\'lum va yangi tahdidlarni 94.7% aniqlik bilan aniqlash.',                          tags: ['LSTM', 'Anomaliya', 'Nol-kun'],        color: 'from-violet-500/20 to-transparent', border: 'border-violet-500/20', icon_c: 'text-violet-400' },
  { icon: FiBarChart2,    title: 'Xavf Baholash',           desc: '6 ta xavfsizlik domenida to\'liq xavf tahlili. NIST CSF va CIS Controls asosida.',                                     tags: ['NIST', 'CIS', 'ISO27001'],            color: 'from-amber-500/20 to-transparent',  border: 'border-amber-500/20',  icon_c: 'text-amber-400'  },
  { icon: FiAlertTriangle,'title': 'Fishing Aniqlash',      desc: 'NLP modellari yordamida URL va elektron pochta xabarlarini tahlil qilish. 98.7% to\'sish darajasi.',                   tags: ['NLP', 'URL', 'Email'],                color: 'from-orange-500/20 to-transparent', border: 'border-orange-500/20', icon_c: 'text-orange-400' },
  { icon: FiGlobe,        title: 'IP Reputatsiya',          desc: 'Global tahdid razvedkasi bazalari bilan IP manzillarni tekshirish. Geolokatsiya va ASN ma\'lumotlari.',                tags: ['TI', 'Geo', 'ASN'],                   color: 'from-sky-500/20 to-transparent',    border: 'border-sky-500/20',    icon_c: 'text-sky-400'    },
  { icon: FiActivity,     title: 'SOC Boshqaruv Paneli',    desc: 'Real vaqtli KPI kartalar, tahdid oqimi, tizim holati va interaktiv kiber konsol.',                                     tags: ['SOC', 'KPI', 'Monitoring'],           color: 'from-emerald-500/20 to-transparent',border: 'border-emerald-500/20',icon_c: 'text-emerald-400'},
  { icon: FiLock,         title: 'Zararli Dastur Skaneri',  desc: 'Ko\'p mexanizmli zararli dastur tahlili. SHA-256 tekshirish, xulq-atvor tahlili va xavf hisoboti.',                     tags: ['YARA', 'Sandbox', 'Hash'],            color: 'from-red-500/20 to-transparent',    border: 'border-red-500/20',    icon_c: 'text-red-400'    },
  { icon: FiZap,          title: 'Avtomatik Javob',         desc: 'Tahdidlarga avtomatik javob berish. IP bloklash, karantinga olish va hodisa hisoboti yaratish.',                        tags: ['SOAR', 'Avtomatik', 'Hisobot'],       color: 'from-pink-500/20 to-transparent',   border: 'border-pink-500/20',   icon_c: 'text-pink-400'   },
];

export default function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
          <span className="cyber-badge mb-4">Imkoniyatlar</span>
          <h2 className="text-3xl md:text-4xl font-syne font-bold mb-4">
            Kiberxavfsizlikning <span className="gradient-text">to\'liq ekotizimi</span>
          </h2>
          <p className="text-white/40 text-sm max-w-md mx-auto">
            Tahdid aniqlashdan xavf throttlegacha — barcha xavfsizlik operatsiyalari bitta platformada.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc, tags, color, border, icon_c }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.07 }}
              className={`relative glass rounded-2xl border ${border} p-5 hover:border-opacity-50 transition-all group overflow-hidden`}>
              <div className={`absolute -top-8 -right-8 w-28 h-28 bg-gradient-to-br ${color} blur-2xl rounded-full opacity-60 group-hover:opacity-100 transition-opacity`} />
              <div className={`w-10 h-10 rounded-xl glass border ${border} flex items-center justify-center mb-4`}>
                <Icon size={18} className={icon_c} />
              </div>
              <h3 className="text-sm font-syne font-bold text-white mb-2">{title}</h3>
              <p className="text-xs text-white/40 leading-relaxed mb-3">{desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {tags.map(t => (
                  <span key={t} className={`text-[10px] font-mono px-2 py-0.5 rounded border ${border} ${icon_c} bg-transparent`}>{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
