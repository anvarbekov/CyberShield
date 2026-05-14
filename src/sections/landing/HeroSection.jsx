'use client';
import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { FiArrowRight, FiShield, FiPlay } from 'react-icons/fi';
import ParticleField from '@/components/animations/ParticleField';

const CyberGlobe = dynamic(() => import('@/components/animations/CyberGlobe'), { ssr: false });

const ROTATING_WORDS = ['Tahdidlarni', 'Xavflarni', 'Hujumlarni', 'Zararli kodlarni', 'Fishing URL\'larni'];

export default function HeroSection() {
  const ref = useRef(null);
  const [wordIdx, setWordIdx] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y     = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    const iv = setInterval(() => setWordIdx(i => (i + 1) % ROTATING_WORDS.length), 2500);
    return () => clearInterval(iv);
  }, []);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Backgrounds */}
      <div className="absolute inset-0 bg-[#030305]" />
      <div className="absolute inset-0 bg-cyber-grid opacity-30" />
      <ParticleField className="absolute inset-0" opacity={0.4} />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-500/8  blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-violet-600/8 blur-[100px] rounded-full" />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <span className="cyber-badge mb-6">🛡️ Kiberxavfsizlik Platformasi — BMI Loyiha</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-syne font-black leading-tight mb-6">
            <motion.span
              key={wordIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="gradient-text block"
            >
              {ROTATING_WORDS[wordIdx]}
            </motion.span>
            real vaqtda{' '}
            <span className="text-white">aniqlang</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-white/45 text-lg leading-relaxed mb-8 max-w-lg">
            Sun'iy intellekt asosidagi tahdid aniqlash, xavf baholash va zamonaviy kiberxavfsizlik operatsiyalari uchun kompleks platforma.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4">
            <Link href="/auth/register">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-cyber-500 to-cyber-600 text-black font-bold rounded-xl shadow-neon hover:shadow-neon-lg transition-all text-sm">
                Bepul Boshlash <FiArrowRight size={16} />
              </motion.button>
            </Link>
            <Link href="/dashboard">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-7 py-3.5 glass border border-white/15 text-white/70 hover:text-white font-semibold rounded-xl transition-all text-sm">
                <FiPlay size={14} /> Demo Ko\'rish
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="flex items-center gap-6 mt-10 pt-6 border-t border-white/5">
            {[
              { v: '2.4M+', l: 'Tahdid bloklandi' },
              { v: '99.7%', l: 'Aniqlash darajasi' },
              { v: '0.3s',  l: 'O\'rtacha javob' },
            ].map(({ v, l }) => (
              <div key={l}>
                <p className="text-lg font-syne font-black text-cyber-400">{v}</p>
                <p className="text-[11px] text-white/30">{l}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Globe */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.8 }}
          className="hidden lg:flex items-center justify-center h-[500px]">
          <CyberGlobe />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
            className="w-1 h-2 rounded-full bg-cyber-400" />
        </div>
      </motion.div>
    </section>
  );
}
