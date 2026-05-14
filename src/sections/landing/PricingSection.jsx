'use client';
import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiCheck, FiZap } from 'react-icons/fi';
import Link from 'next/link';

const PLANS = [
  { name: 'Tahlilchi', price: { monthly: 0, annual: 0 }, description: 'Yakka xavfsizlik tadqiqotchilari uchun', badge: null,
    features: ['Oyiga 100 ta skanerlash', 'Asosiy fishing aniqlash', 'IP reputatsiya tekshiruvi', 'Jamoat tahdid ma\'lumotlari', 'Boshqaruv paneli'],
    cta: 'Bepul Boshlash', href: '/auth/register', highlight: false },
  { name: 'SOC Jamoasi', price: { monthly: 49, annual: 39 }, description: 'Xavfsizlik operatsiyalari jamoalari uchun', badge: 'ENG MASHHUR',
    features: ['Cheksiz skanerlash', "Kengaytirilgan ML aniqlash", "Real vaqt monitoring", "API kirish (10K so\'rov/kun)", 'Tahdid razvedkasi', 'Ustun qo\'llab-quvvatlash', 'Admin paneli'],
    cta: "Bepul Sinab Ko\'rish", href: '/auth/register', highlight: true },
  { name: 'Korporativ', price: { monthly: 199, annual: 159 }, description: 'Yirik tashkilotlar va MSSP uchun', badge: null,
    features: ['SOC Jamoasining hammasi', 'Maxsus ML modellari', 'SIEM integratsiyasi', 'Cheksiz API kirish', 'Maxsus qo\'llab-quvvatlash', 'SLA kafolatlari', 'Mahalliy joylashtirish'],
    cta: 'Sotish bo\'limi bilan bog\'laning', href: '/contact', highlight: false },
];

export default function PricingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [annual, setAnnual] = useState(false);

  return (
    <section ref={ref} className="py-24 relative" id="narxlar">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-12">
          <span className="cyber-badge mb-4">Narxlar</span>
          <h2 className="text-3xl md:text-4xl font-syne font-bold mb-4">Siz bilan <span className="gradient-text">o'suvchi xavfsizlik</span></h2>
          <p className="text-white/40 text-sm mb-8">Yashirin to'lovlar yo\'q. Istalgan vaqt bekor qilish.</p>
          <div className="inline-flex items-center gap-3 glass border border-white/10 rounded-full px-3 py-2">
            <button onClick={() => setAnnual(false)} className={`text-sm px-3 py-1 rounded-full transition-all ${!annual ? 'bg-cyber-500 text-black font-semibold' : 'text-white/50'}`}>Oylik</button>
            <button onClick={() => setAnnual(true)}  className={`text-sm px-3 py-1 rounded-full transition-all flex items-center gap-1.5 ${annual ? 'bg-cyber-500 text-black font-semibold' : 'text-white/50'}`}>
              Yillik <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${annual ? 'bg-black/20' : 'bg-emerald-500/20 text-emerald-400'}`}>-20%</span>
            </button>
          </div>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan, i) => (
            <motion.div key={plan.name} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.1 }}
              className={`relative glass rounded-2xl p-6 border flex flex-col ${plan.highlight ? 'border-cyber-500/40 shadow-neon' : 'border-white/8 hover:border-white/15'} transition-all`}>
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 bg-cyber-500 text-black text-[10px] font-bold px-3 py-1 rounded-full"><FiZap size={10}/> {plan.badge}</span>
                </div>
              )}
              {plan.highlight && <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-cyber-500/8 to-transparent pointer-events-none" />}
              <div className="mb-4">
                <h3 className="font-syne font-bold text-lg text-white mb-1">{plan.name}</h3>
                <p className="text-white/35 text-xs">{plan.description}</p>
              </div>
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-syne font-black text-white">${annual ? plan.price.annual : plan.price.monthly}</span>
                  {plan.price.monthly > 0 && <span className="text-white/30 text-sm">/oy</span>}
                </div>
                {plan.price.monthly === 0 && <span className="text-white/30 text-xs">Doimo bepul</span>}
              </div>
              <ul className="space-y-2.5 mb-8 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-white/60">
                    <FiCheck size={14} className="text-cyber-400 mt-0.5 flex-shrink-0" />{f}
                  </li>
                ))}
              </ul>
              <Link href={plan.href}>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${plan.highlight ? 'bg-gradient-to-r from-cyber-500 to-cyber-600 text-black shadow-neon' : 'glass border border-white/10 text-white/70 hover:text-white'}`}>
                  {plan.cta}
                </motion.button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
