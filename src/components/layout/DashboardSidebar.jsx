'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShield, FiActivity, FiAlertTriangle, FiBarChart2, FiCpu, FiUsers, FiFileText, FiChevronLeft, FiChevronRight, FiTerminal, FiGlobe, FiLock } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { section: 'Asosiy', items: [
    { href: '/dashboard',        icon: FiActivity,      label: 'SOC Ko\'rinishi',    badge: null  },
    { href: '/threats',          icon: FiAlertTriangle, label: 'Tahdid Aniqlash',   badge: 'JONLI' },
    { href: '/risk-assessment',  icon: FiBarChart2,     label: 'Xavf Baholash',     badge: null  },
    { href: '/ml-simulation',    icon: FiCpu,           label: 'ML Simulatsiya',    badge: 'AI'  },
  ]},
  { section: 'Qurollar', items: [
    { href: '/dashboard#terminal', icon: FiTerminal, label: 'Kiber Konsol',      badge: null },
    { href: '/threats#map',        icon: FiGlobe,    label: 'Hujum Xaritasi',   badge: null },
    { href: '/threats#logs',       icon: FiFileText, label: 'Jurnal Ko\'rish',   badge: null },
  ]},
  { section: 'Boshqaruv', items: [
    { href: '/dashboard/admin', icon: FiUsers,    label: 'Foydalanuvchilar', badge: null, adminOnly: true },
    { href: '/blog',            icon: FiFileText, label: 'Blog / KB',        badge: null },
    { href: '/contact',         icon: FiGlobe,    label: 'Fikr-mulohaza',    badge: null },
  ]},
];

export default function DashboardSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { userProfile } = useAuth();
  const isAdmin = userProfile?.role === 'admin';

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 240 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex flex-col h-full bg-black/60 backdrop-blur-xl border-r border-white/5 overflow-hidden flex-shrink-0"
    >
      <div className={cn('flex items-center gap-3 px-4 h-16 border-b border-white/5 flex-shrink-0', collapsed && 'justify-center px-0')}>
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyber-500 to-cyber-600 flex items-center justify-center shadow-neon flex-shrink-0">
          <FiShield className="text-black" size={15} />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
              className="font-syne font-bold text-sm gradient-text whitespace-nowrap">
              CyberShield
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 scrollbar-hide">
        {NAV_ITEMS.map(({ section, items }) => {
          const visible = items.filter(i => !i.adminOnly || isAdmin);
          if (!visible.length) return null;
          return (
            <div key={section} className="mb-4">
              {!collapsed && <p className="px-4 mb-1 text-[10px] font-semibold text-white/25 uppercase tracking-widest">{section}</p>}
              {visible.map(({ href, icon: Icon, label, badge }) => {
                const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
                return (
                  <Link key={href} href={href}>
                    <motion.div whileHover={{ x: collapsed ? 0 : 4 }}
                      className={cn('relative flex items-center gap-3 mx-2 px-3 py-2.5 rounded-lg mb-0.5 transition-colors group',
                        active ? 'bg-cyber-500/15 text-cyber-400 border border-cyber-500/20' : 'text-white/40 hover:text-white/80 hover:bg-white/5',
                        collapsed && 'justify-center px-0 mx-1')}>
                      {active && <motion.div layoutId="sidebar-indicator" className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-cyber-400 rounded-full shadow-neon" />}
                      <Icon size={16} className="flex-shrink-0" />
                      <AnimatePresence>
                        {!collapsed && (
                          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="text-sm font-medium whitespace-nowrap flex-1">{label}
                          </motion.span>
                        )}
                      </AnimatePresence>
                      {badge && !collapsed && (
                        <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded font-mono',
                          badge === 'JONLI' ? 'bg-red-500/20 text-red-400 animate-pulse' : 'bg-cyber-500/20 text-cyber-400')}>
                          {badge}
                        </span>
                      )}
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      {!collapsed && userProfile && (
        <div className="p-3 border-t border-white/5 flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyber-500 to-violet-600 flex items-center justify-center text-[11px] font-bold text-black flex-shrink-0">
            {userProfile.displayName?.[0]?.toUpperCase() || 'F'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-white/80 truncate">{userProfile.displayName}</p>
            <p className="text-[10px] text-white/30 truncate font-mono">{userProfile.role || 'tahlilchi'}</p>
          </div>
          <FiLock size={12} className="text-white/20 flex-shrink-0" />
        </div>
      )}

      <button onClick={() => setCollapsed(!collapsed)}
        className="absolute bottom-16 -right-3 w-6 h-6 rounded-full glass border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors z-10">
        {collapsed ? <FiChevronRight size={12} /> : <FiChevronLeft size={12} />}
      </button>
    </motion.aside>
  );
}
