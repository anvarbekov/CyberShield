'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FiAlertTriangle, FiMail, FiActivity, FiDatabase, FiWifi, FiUser } from 'react-icons/fi';

const THREATS = [
  {
    id: 'malware',
    icon: FiAlertTriangle,
    title: 'Zararli Dastur va Ransomware',
    severity: 'KRITIK',
    color: 'red',
    description: 'Tashkilot ma\'lumotlarini shifrlash yoki o\'g\'irlashga qaratilgan tahdidlar. CyberShield imzo va evristik tahlil orqali nol-kun variantlarini aniqlaydi.',
    stats: { detected: '847K', blocked: '99.2%', avgTime: '0.2s' },
    techniques: ['Xulq-atvor Tahlili', 'Sandbox Sinovi', 'YARA Qoidalari', 'ML Tasnifi'],
  },
  {
    id: 'phishing',
    icon: FiMail,
    title: 'Fishing Hujumlari',
    severity: 'YUQORI',
    color: 'orange',
    description: 'Ijtimoiy muhandislik orqali hisob ma\'lumotlarini o\'g\'irlash. NLP modellari email sarlavhasi, matni va URL naqshlarini tahlil qiladi.',
    stats: { detected: '1.2M', blocked: '98.7%', avgTime: '0.4s' },
    techniques: ['NLP Tahlili', 'URL Tekshiruvi', 'Sarlavha Tahlili', 'Domen Soxtalashtirish'],
  },
  {
    id: 'ddos',
    icon: FiActivity,
    title: 'DDoS Hujumlari',
    severity: 'YUQORI',
    color: 'amber',
    description: 'Hajmli va ilova darajasidagi xizmatni rad etish hujumlari. Real vaqtli trafik tahlili va avtomatik yumshatish bilan.',
    stats: { detected: '320K', blocked: '97.8%', avgTime: '0.8s' },
    techniques: ['Trafik Profillashtirish', 'Tezlik Cheklash', 'Anycast Marshrutlash', 'BGP Qoralash'],
  },
  {
    id: 'injection',
    icon: FiDatabase,
    title: 'SQL va Kod Kiritish',
    severity: 'KRITIK',
    color: 'red',
    description: 'Baza yaxlitligini nishonga oluvchi veb-ilova ekspluatatsiyalari. WAF qoidalari va so\'rov naqsh tahlili ma\'lumot o\'g\'irlashni oldini oladi.',
    stats: { detected: '540K', blocked: '99.5%', avgTime: '0.1s' },
    techniques: ['WAF Qoidalari', 'So\'rov Tahlili', 'Kiritma Tozalash', 'Anomaliya Aniqlash'],
  },
  {
    id: 'mitm',
    icon: FiWifi,
    title: 'Ortadagi Odam Hujumi',
    severity: 'YUQORI',
    color: 'violet',
    description: 'Shifrsiz aloqalarni nishonga oluvchi tarmoq tutib olish hujumlari. Sertifikat biriktirish va TLS tekshiruvi to\'la ko\'rinish beradi.',
    stats: { detected: '180K', blocked: '96.9%', avgTime: '1.1s' },
    techniques: ['TLS Tekshiruvi', 'Sertifikat Biriktirish', 'ARP Monitoring', 'DNS Xavfsizlik'],
  },
  {
    id: 'insider',
    icon: FiUser,
    title: 'Ichki Tahdidlar',
    severity: 'ORTA',
    color: 'sky',
    description: 'UEBA orqali aniqlangan zararli yoki ehtiyotsiz xodim faoliyati. Xulq-atvor asosi va anomaliya ballash shubhali kirish naqshlarini ko\'rsatadi.',
    stats: { detected: '28K', blocked: '94.1%', avgTime: '2.4s' },
    techniques: ['UEBA', 'Xulq-atvor Asosi', 'Ma\'lumot Himoyasi', 'Kirish Tahlili'],
  },
];

const COLOR_MAP = {
  red:    { badge: 'bg-red-500/15 text-red-400 border-red-500/20',     glow: 'from-red-500/20',    border: 'border-red-500/30',    icon: 'text-red-400'    },
  orange: { badge: 'bg-orange-500/15 text-orange-400 border-orange-500/20', glow: 'from-orange-500/20', border: 'border-orange-500/30', icon: 'text-orange-400' },
  amber:  { badge: 'bg-amber-500/15 text-amber-400 border-amber-500/20',  glow: 'from-amber-500/20',  border: 'border-amber-500/30',  icon: 'text-amber-400'  },
  violet: { badge: 'bg-violet-500/15 text-violet-400 border-violet-500/20',glow: 'from-violet-500/20', border: 'border-violet-500/30', icon: 'text-violet-400' },
  sky:    { badge: 'bg-sky-500/15 text-sky-400 border-sky-500/20',       glow: 'from-sky-500/20',    border: 'border-sky-500/30',    icon: 'text-sky-400'    },
};

const STAT_LABELS = ['Tahdid Aniqlandi', 'Bloklash Darajasi', 'Ort. Javob'];

export default function ThreatTypesSection() {
  const [active, setActive] = useState('malware');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const threat = THREATS.find(t => t.id === active);
  const c = COLOR_MAP[threat.color] || COLOR_MAP.red;

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <span className="cyber-badge mb-4">Tahdid Razvedkasi</span>
          <h2 className="text-3xl md:text-4xl font-syne font-bold mb-4">
            Har bir <span className="gradient-text">hujum vektorini aniqlang</span>
          </h2>
          <p className="text-white/40 text-sm max-w-md mx-auto">
            Barcha asosiy kiber tahdid toifalarida keng qamrov va soniyaning ulushida javob vaqti.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Tahdid ro\'yxati */}
          <div className="space-y-2">
            {THREATS.map((t, i) => {
              const cc = COLOR_MAP[t.color] || COLOR_MAP.red;
              const isActive = t.id === active;
              return (
                <motion.button
                  key={t.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => setActive(t.id)}
                  className={`w-full text-left flex items-center gap-3 p-3 rounded-xl border transition-all ${
                    isActive
                      ? `glass ${cc.border} bg-white/5`
                      : 'border-white/5 hover:border-white/10 hover:bg-white/3'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    isActive ? `bg-gradient-to-br ${cc.glow} to-transparent border ${cc.border}` : 'bg-white/5'
                  }`}>
                    <t.icon size={14} className={isActive ? cc.icon : 'text-white/40'} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${isActive ? 'text-white' : 'text-white/60'}`}>
                      {t.title}
                    </p>
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${cc.badge}`}>
                      {t.severity}
                    </span>
                  </div>
                  {isActive && (
                    <motion.div
                      layoutId="threat-arrow"
                      className={`w-1 h-6 rounded-full bg-gradient-to-b ${cc.glow} to-transparent`}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Tafsilot paneli */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className={`glass rounded-2xl border ${c.border} p-6 h-full relative overflow-hidden`}
              >
                <div className={`absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br ${c.glow} to-transparent blur-3xl pointer-events-none opacity-30`} />

                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${c.glow} to-transparent border ${c.border}`}>
                    <threat.icon size={22} className={c.icon} />
                  </div>
                  <div>
                    <h3 className="text-lg font-syne font-bold text-white mb-1">{threat.title}</h3>
                    <span className={`text-xs font-mono px-2 py-0.5 rounded border ${c.badge}`}>
                      {threat.severity} DARAJA
                    </span>
                  </div>
                </div>

                <p className="text-white/50 text-sm leading-relaxed mb-6">{threat.description}</p>

                {/* Statistika */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    [STAT_LABELS[0], threat.stats.detected],
                    [STAT_LABELS[1], threat.stats.blocked],
                    [STAT_LABELS[2], threat.stats.avgTime],
                  ].map(([label, val]) => (
                    <div key={label} className="glass rounded-xl p-3 border border-white/5 text-center">
                      <p className={`text-xl font-syne font-bold ${c.icon}`}>{val}</p>
                      <p className="text-white/30 text-[11px] mt-0.5">{label}</p>
                    </div>
                  ))}
                </div>

                {/* Aniqlash texnikalari */}
                <div>
                  <p className="text-white/30 text-xs uppercase tracking-widest mb-3">Aniqlash Texnikalari</p>
                  <div className="flex flex-wrap gap-2">
                    {threat.techniques.map(tech => (
                      <span key={tech} className={`text-xs px-2.5 py-1 rounded-lg border ${c.badge} font-mono`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
