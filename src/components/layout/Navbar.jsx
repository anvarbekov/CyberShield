'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShield, FiMenu, FiX, FiLogOut, FiUser, FiSettings, FiChevronDown } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/',               label: 'Asosiy'       },
  { href: '/threats',        label: 'Tahdidlar'    },
  { href: '/risk-assessment',label: 'Xavf Baholash'},
  { href: '/ml-simulation',  label: 'ML Simulatsiya'},
  { href: '/blog',           label: 'Blog'          },
  { href: '/contact',        label: 'Aloqa'         },
];

export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [profileOpen,  setProfileOpen]  = useState(false);
  const pathname = usePathname();
  const router   = useRouter();
  const { user, userProfile, logout, isAuthenticated } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    router.push('/');
    setProfileOpen(false);
  };

  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled
        ? 'bg-black/80 backdrop-blur-xl border-b border-white/8 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
        : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyber-500 to-cyber-600 flex items-center justify-center shadow-neon group-hover:shadow-neon-lg transition-all">
            <FiShield size={15} className="text-black" />
          </div>
          <span className="font-syne font-bold text-lg gradient-text">CyberShield</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href}>
                <motion.div
                  className={cn(
                    'relative px-3 py-1.5 rounded-lg text-sm transition-colors',
                    active ? 'text-white' : 'text-white/50 hover:text-white/80'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-white/8 rounded-lg border border-white/10"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </motion.div>
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 glass border border-white/10 rounded-xl px-3 py-1.5 hover:border-white/20 transition-all"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyber-500 to-violet-600 flex items-center justify-center text-xs font-bold text-black">
                  {userProfile?.displayName?.[0]?.toUpperCase() || 'F'}
                </div>
                <span className="text-xs text-white/70 hidden sm:block max-w-24 truncate">
                  {userProfile?.displayName || 'Foydalanuvchi'}
                </span>
                <FiChevronDown size={12} className="text-white/30" />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-48 glass border border-white/10 rounded-xl overflow-hidden shadow-glass-lg z-50"
                  >
                    <div className="px-4 py-3 border-b border-white/5">
                      <p className="text-xs font-semibold text-white/80 truncate">{userProfile?.displayName}</p>
                      <p className="text-[10px] text-white/30 font-mono truncate">{userProfile?.email}</p>
                    </div>
                    <div className="p-1">
                      <Link href="/dashboard" onClick={() => setProfileOpen(false)}>
                        <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                          <FiUser size={13} /> Boshqaruv paneli
                        </button>
                      </Link>
                      {userProfile?.role === 'admin' && (
                        <Link href="/dashboard/admin" onClick={() => setProfileOpen(false)}>
                          <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                            <FiSettings size={13} /> Admin panel
                          </button>
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <FiLogOut size={13} /> Chiqish
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link href="/auth/login">
                <button className="hidden sm:block text-sm text-white/50 hover:text-white transition-colors px-3 py-1.5">
                  Kirish
                </button>
              </Link>
              <Link href="/auth/register">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="text-sm font-semibold px-4 py-2 bg-gradient-to-r from-cyber-500 to-cyber-600 text-black rounded-xl shadow-neon hover:shadow-neon-lg transition-all"
                >
                  Boshlash
                </motion.button>
              </Link>
            </>
          )}

          {/* Mobile menu */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white/60 hover:text-white transition-colors"
          >
            {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/8 overflow-hidden"
          >
            <nav className="px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map(({ href, label }) => (
                <Link key={href} href={href} onClick={() => setMobileOpen(false)}>
                  <div className={cn(
                    'px-3 py-2.5 rounded-lg text-sm transition-colors',
                    pathname === href ? 'text-white bg-white/8' : 'text-white/50 hover:text-white'
                  )}>
                    {label}
                  </div>
                </Link>
              ))}
              {!isAuthenticated && (
                <div className="flex gap-3 mt-3 pt-3 border-t border-white/5">
                  <Link href="/auth/login" className="flex-1" onClick={() => setMobileOpen(false)}>
                    <button className="w-full py-2 text-sm text-white/60 glass border border-white/10 rounded-xl">Kirish</button>
                  </Link>
                  <Link href="/auth/register" className="flex-1" onClick={() => setMobileOpen(false)}>
                    <button className="w-full py-2 text-sm font-semibold bg-gradient-to-r from-cyber-500 to-cyber-600 text-black rounded-xl">Ro'yxat</button>
                  </Link>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
