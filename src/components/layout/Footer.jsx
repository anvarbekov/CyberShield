'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiShield, FiGithub, FiTwitter, FiLinkedin, FiMail, FiArrowUpRight } from 'react-icons/fi';
import { SiDiscord } from 'react-icons/si';

const LINKS = {
  'Platforma': [
    { label: 'Tahdid Aniqlash',  href: '/threats' },
    { label: 'Xavf Baholash',    href: '/risk-assessment' },
    { label: 'ML Simulatsiya',   href: '/ml-simulation' },
    { label: 'Boshqaruv Paneli', href: '/dashboard' },
  ],
  'Resurslar': [
    { label: 'Blog',          href: '/blog' },
    { label: 'Hujjatlar',     href: '#' },
    { label: 'API Yo\'riqnoma', href: '#' },
    { label: 'O\'zgarishlar', href: '#' },
  ],
  'Kompaniya': [
    { label: 'Biz haqimizda', href: '#' },
    { label: 'Aloqa',         href: '/contact' },
    { label: 'Maxfiylik',     href: '#' },
    { label: 'Shartlar',      href: '#' },
  ],
};

const SOCIALS = [
  { Icon: FiGithub,   href: '#', label: 'GitHub'   },
  { Icon: FiTwitter,  href: '#', label: 'Twitter'  },
  { Icon: FiLinkedin, href: '#', label: 'LinkedIn' },
  { Icon: SiDiscord,  href: '#', label: 'Discord'  },
  { Icon: FiMail,     href: '/contact', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-black/40 backdrop-blur-sm overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-cyber-500/5 blur-[80px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 w-fit">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyber-500 to-cyber-600 flex items-center justify-center shadow-neon">
                <FiShield className="text-black" size={16} />
              </div>
              <span className="font-syne font-bold text-xl gradient-text">CyberShield</span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              Zamonaviy korxonalar uchun sun'iy intellekt asosidagi tahdid aniqlash, xavf baholash va faol mudofaa platformasi.
            </p>
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ Icon, href, label }) => (
                <motion.a key={label} href={href} aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.95 }}
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center text-white/40 hover:text-cyber-400 border border-white/5 transition-colors">
                  <Icon size={14} />
                </motion.a>
              ))}
            </div>
          </div>
          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="group flex items-center gap-1 text-sm text-white/40 hover:text-white transition-colors">
                      {label}
                      {href === '#' && <FiArrowUpRight size={11} className="opacity-0 group-hover:opacity-60 transition-opacity" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs text-white/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)] animate-pulse" />
            Barcha tizimlar ishlayapti
          </div>
          <p className="text-xs text-white/25 font-mono">© {new Date().getFullYear()} CyberShield — BMI Platformasi v1.0.0</p>
          <div className="flex items-center gap-4 text-xs text-white/30">
            <span className="font-mono">TLS 1.3</span>
            <span className="font-mono">AES-256</span>
            <span className="font-mono">SOC 2</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
