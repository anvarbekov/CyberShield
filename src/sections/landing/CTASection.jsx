'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { FiArrowRight, FiShield } from 'react-icons/fi';

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-cyber-500/8 blur-[120px] rounded-full" />
      </div>
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.7 }}
          className="glass rounded-3xl border border-cyber-500/20 p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-cyber-500/20 to-transparent" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-violet-500/15 to-transparent" />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }} className="relative z-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-cyber-500 to-cyber-600 shadow-neon mb-6">
              <FiShield size={24} className="text-black" />
            </div>
            <h2 className="text-3xl md:text-5xl font-syne font-black mb-4">
              Infratuzilmangizni <span className="gradient-text">bugun</span><br />himoyalashni boshlang
            </h2>
            <p className="text-white/40 text-sm md:text-base max-w-md mx-auto mb-10">
              CyberShield'ga ishongan yuzlab xavfsizlik jamoalariga qo\'shiling va real vaqtda tahdidlarni aniqlang.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth/register">
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-cyber-500 to-cyber-600 text-black font-bold rounded-xl shadow-neon text-sm">
                  Bepul Boshlash <FiArrowRight size={16} />
                </motion.button>
              </Link>
              <Link href="/threats">
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-3.5 glass border border-white/15 text-white/70 hover:text-white font-semibold rounded-xl transition-all text-sm">
                  Jonli Demo
                </motion.button>
              </Link>
            </div>
            <p className="mt-6 text-white/25 text-xs font-mono">Kredit karta kerak emas · Bepul tarif mavjud · SOC 2 sertifikatlangan</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
