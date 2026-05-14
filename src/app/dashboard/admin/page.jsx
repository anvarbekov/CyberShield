'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiUsers, FiShield, FiActivity, FiSettings, FiSearch,
  FiTrash2, FiEdit2, FiCheck, FiX, FiPlus, FiRefreshCw,
  FiAlertTriangle, FiBarChart2, FiMessageSquare, FiDownload,
} from 'react-icons/fi';
import { toast } from 'sonner';
import DashboardSidebar from '@/components/layout/DashboardSidebar';
import { useAuth } from '@/context/AuthContext';
import { timeAgo } from '@/lib/utils';

// ── Demo ma'lumotlar (Firebase yo\'q bo'lsa) ─────────────────────
const DEMO_USERS = [
  { id: '1', displayName: 'Alisher Karimov',  email: 'alisher@cybershield.io',  role: 'admin',    status: 'faol',        scans: 342,  lastSeen: new Date(Date.now()-3600000).toISOString(),    createdAt: '2024-01-15' },
  { id: '2', displayName: 'Malika Yusupova',  email: 'malika@company.uz',       role: 'pro',      status: 'faol',        scans: 218,  lastSeen: new Date(Date.now()-7200000).toISOString(),    createdAt: '2024-02-20' },
  { id: '3', displayName: 'Bobur Toshmatov',  email: 'bobur@texnopark.uz',      role: 'tahlilchi',status: 'faol',        scans: 89,   lastSeen: new Date(Date.now()-86400000).toISOString(),   createdAt: '2024-03-10' },
  { id: '4', displayName: 'Nilufar Rashidova',email: 'nilufar@itpark.uz',       role: 'pro',      status: 'faol',        scans: 156,  lastSeen: new Date(Date.now()-172800000).toISOString(),  createdAt: '2024-04-05' },
  { id: '5', displayName: 'Jasur Mirzayev',   email: 'jasur@startup.uz',        role: 'tahlilchi',status: 'bloklangan',  scans: 12,   lastSeen: new Date(Date.now()-604800000).toISOString(),  createdAt: '2024-05-12' },
  { id: '6', displayName: 'Sarvar Nazarov',   email: 'sarvar@defense.gov.uz',   role: 'pro',      status: 'faol',        scans: 445,  lastSeen: new Date(Date.now()-3600000*2).toISOString(),  createdAt: '2024-06-01' },
  { id: '7', displayName: 'Dildora Xasanova', email: 'dildora@bank.uz',         role: 'tahlilchi',status: 'faol',        scans: 203,  lastSeen: new Date(Date.now()-3600000*5).toISOString(),  createdAt: '2024-07-08' },
  { id: '8', displayName: 'Firdavs Ergashev', email: 'firdavs@telecom.uz',      role: 'tahlilchi',status: 'to\'xtatilgan',scans: 67,  lastSeen: new Date(Date.now()-86400000*3).toISOString(), createdAt: '2024-08-14' },
];

const DEMO_THREATS = [
  { id: 't1', type: 'SQL Kiritish',      severity: 'kritik', status: 'bloklandi',      sourceIP: '192.168.1.45',  country: 'Rossiya',      detectedAt: new Date(Date.now()-600000).toISOString() },
  { id: 't2', type: 'Fishing Hujum',     severity: 'yuqori', status: 'tekshirilmoqda', sourceIP: '45.33.32.156',  country: 'Xitoy',        detectedAt: new Date(Date.now()-1200000).toISOString() },
  { id: 't3', type: 'DDoS',              severity: 'yuqori', status: 'aniqlandi',      sourceIP: '185.220.101.5', country: 'Ukraina',      detectedAt: new Date(Date.now()-1800000).toISOString() },
  { id: 't4', type: 'Zararli Dastur',    severity: 'kritik', status: 'bloklandi',      sourceIP: '91.108.4.18',   country: 'Germaniya',    detectedAt: new Date(Date.now()-3600000).toISOString() },
  { id: 't5', type: 'Brute Force',       severity: 'orta',   status: 'bloklandi',      sourceIP: '5.188.62.14',   country: 'Niderlandiya', detectedAt: new Date(Date.now()-7200000).toISOString() },
  { id: 't6', type: 'Fishing Hujum',     severity: 'yuqori', status: 'aniqlandi',      sourceIP: '77.88.8.8',     country: 'AQSH',         detectedAt: new Date(Date.now()-10800000).toISOString() },
  { id: 't7', type: 'Port Skanerlash',   severity: 'past',   status: 'aniqlandi',      sourceIP: '8.8.8.8',       country: 'AQSH',         detectedAt: new Date(Date.now()-14400000).toISOString() },
  { id: 't8', type: 'XSS Hujum',         severity: 'orta',   status: 'bloklandi',      sourceIP: '31.184.238.6',  country: 'Braziliya',    detectedAt: new Date(Date.now()-18000000).toISOString() },
];

const DEMO_FEEDBACK = [
  { id: 'f1', name: 'Ahmad Toshpulatov', email: 'ahmad@mail.uz', subject: 'Xato Bildiruvi', message: 'Dashboard\'da grafik yuklanmayapti.', status: 'yangi',       createdAt: new Date(Date.now()-3600000).toISOString() },
  { id: 'f2', name: 'Zulfiya Abdullayeva',email: 'zulfiya@it.uz',subject: 'Funksiya So\'rovi', message: 'IP bloklash imkoniyati qo\'shilsa yaxshi bo\'lardi.', status: 'ko\'rildi', createdAt: new Date(Date.now()-86400000).toISOString() },
  { id: 'f3', name: 'Sherzod Qodirov',   email: 'sherzod@uz.uz', subject: 'Hamkorlik',     message: 'Xizmatlaringizdan foydalanmoqchimiz.', status: 'javob berildi', createdAt: new Date(Date.now()-172800000).toISOString() },
];

const ROLE_BADGE = {
  admin:    'bg-red-500/15 text-red-400 border-red-500/20',
  pro:      'bg-cyber-500/15 text-cyber-400 border-cyber-500/20',
  tahlilchi:'bg-white/8 text-white/50 border-white/10',
};

const STATUS_BADGE = {
  faol:          'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  bloklangan:    'bg-red-500/15 text-red-400 border-red-500/20',
  "to'xtatilgan":'bg-amber-500/15 text-amber-400 border-amber-500/20',
};

const SEV_BADGE = {
  kritik: 'bg-red-500/15 text-red-400 border-red-500/20',
  yuqori: 'bg-orange-500/15 text-orange-400 border-orange-500/20',
  orta:   'bg-amber-500/15 text-amber-400 border-amber-500/20',
  past:   'bg-sky-500/15 text-sky-400 border-sky-500/20',
};

const TABS = [
  { id: 'users',    label: 'Foydalanuvchilar', icon: FiUsers       },
  { id: 'threats',  label: 'Tahdidlar',         icon: FiAlertTriangle},
  { id: 'feedback', label: 'Fikr-mulohazalar',  icon: FiMessageSquare},
  { id: 'settings', label: 'Sozlamalar',         icon: FiSettings    },
];

// ─── MODAL: Foydalanuvchi tahrirlash ─────────────────
function UserModal({ user, onClose, onSave }) {
  const [form, setForm] = useState({ ...user });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-2xl border border-white/10 p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-syne font-bold text-white">Foydalanuvchini Tahrirlash</h3>
          <button onClick={onClose} className="text-white/30 hover:text-white"><FiX size={18}/></button>
        </div>
        <div className="space-y-4">
          {[
            { key: 'displayName', label: 'Ism' },
            { key: 'email',       label: 'Email' },
          ].map(({ key, label }) => (
            <div key={key}>
              <label className="text-xs text-white/40 font-mono mb-1.5 block">{label}</label>
              <input value={form[key] || ''} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white/80 focus:outline-none focus:border-cyber-500/50"/>
            </div>
          ))}
          <div>
            <label className="text-xs text-white/40 font-mono mb-1.5 block">Rol</label>
            <select value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value }))}
              className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white/70 focus:outline-none focus:border-cyber-500/50">
              <option value="tahlilchi" className="bg-[#0a0a10]">Tahlilchi</option>
              <option value="pro" className="bg-[#0a0a10]">Pro</option>
              <option value="admin" className="bg-[#0a0a10]">Admin</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-white/40 font-mono mb-1.5 block">Holat</label>
            <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}
              className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white/70 focus:outline-none focus:border-cyber-500/50">
              <option value="faol" className="bg-[#0a0a10]">Faol</option>
              <option value="bloklangan" className="bg-[#0a0a10]">Bloklangan</option>
              <option value="to'xtatilgan" className="bg-[#0a0a10]">Vaqtincha to'xtatilgan</option>
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-2.5 glass border border-white/10 rounded-xl text-sm text-white/50 hover:text-white transition-colors">Bekor</button>
          <button onClick={() => { onSave(form); onClose(); }}
            className="flex-1 py-2.5 bg-gradient-to-r from-cyber-500 to-cyber-600 text-black font-bold rounded-xl text-sm">
            Saqlash
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// ─── MODAL: Tahdid qo'shish ───────────────────────────
function ThreatModal({ onClose, onSave }) {
  const [form, setForm] = useState({ type: '', severity: 'orta', sourceIP: '', country: '', status: 'aniqlandi' });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-2xl border border-white/10 p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-syne font-bold text-white">Yangi Tahdid Qo`shish</h3>
          <button onClick={onClose} className="text-white/30 hover:text-white"><FiX size={18}/></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-xs text-white/40 font-mono mb-1.5 block">Tahdid Turi</label>
            <input value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
              placeholder="masalan: SQL Kiritish"
              className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white/80 focus:outline-none focus:border-cyber-500/50"/>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-white/40 font-mono mb-1.5 block">Daraja</label>
              <select value={form.severity} onChange={e => setForm(p => ({ ...p, severity: e.target.value }))}
                className="w-full bg-white/3 border border-white/8 rounded-xl px-3 py-2.5 text-sm text-white/70 focus:outline-none">
                {['kritik','yuqori','orta','past'].map(s => <option key={s} value={s} className="bg-[#0a0a10] capitalize">{s.charAt(0).toUpperCase()+s.slice(1)}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-white/40 font-mono mb-1.5 block">Holat</label>
              <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}
                className="w-full bg-white/3 border border-white/8 rounded-xl px-3 py-2.5 text-sm text-white/70 focus:outline-none">
                {['aniqlandi','bloklandi','tekshirilmoqda'].map(s => <option key={s} value={s} className="bg-[#0a0a10]">{s}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs text-white/40 font-mono mb-1.5 block">Manba IP</label>
            <input value={form.sourceIP} onChange={e => setForm(p => ({ ...p, sourceIP: e.target.value }))}
              placeholder="192.168.1.1"
              className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white/80 font-mono focus:outline-none focus:border-cyber-500/50"/>
          </div>
          <div>
            <label className="text-xs text-white/40 font-mono mb-1.5 block">Mamlakat</label>
            <input value={form.country} onChange={e => setForm(p => ({ ...p, country: e.target.value }))}
              placeholder="masalan: Rossiya"
              className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white/80 focus:outline-none focus:border-cyber-500/50"/>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-2.5 glass border border-white/10 rounded-xl text-sm text-white/50">Bekor</button>
          <button onClick={() => { if (!form.type.trim()) { toast.error('Tahdid turi kiritilmadi'); return; } onSave(form); onClose(); }}
            className="flex-1 py-2.5 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold rounded-xl text-sm">
            Qo`shish
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function AdminPage() {
  const { userProfile } = useAuth();
  const [tab, setTab] = useState('users');
  const [users, setUsers] = useState(DEMO_USERS);
  const [threats, setThreats] = useState(DEMO_THREATS);
  const [feedback, setFeedback] = useState(DEMO_FEEDBACK);
  const [search, setSearch] = useState('');
  const [editUser, setEditUser] = useState(null);
  const [showThreatModal, setShowThreatModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    siteName: 'CyberShield',
    maxScanPerUser: 100,
    alertThreshold: 'yuqori',
    maintenanceMode: false,
    emailNotifications: true,
    autoBlock: true,
  });

  // Try to load from Firebase
  useEffect(() => {
    const loadData = async () => {
      try {
        const { usersService, threatsService, feedbackService } = await import('@/services/crudService');
        const [u, t, f] = await Promise.all([
          usersService.getAll(),
          threatsService.getAll(50),
          feedbackService.getAll(),
        ]);
        if (u.length) setUsers(u);
        if (t.length) setThreats(t);
        if (f.length) setFeedback(f);
      } catch {
        // Demo ma'lumotlar bilan ishlash
      }
    };
    loadData();
  }, []);

  // ── Foydalanuvchi CRUD ───────────────────────────
  const handleSaveUser = useCallback(async (updated) => {
    setUsers(prev => prev.map(u => u.id === updated.id ? { ...u, ...updated } : u));
    toast.success('Foydalanuvchi yangilandi');
    try {
      const { usersService } = await import('@/services/crudService');
      await usersService.update(updated.id, { displayName: updated.displayName, email: updated.email, role: updated.role, status: updated.status });
    } catch {}
  }, []);

  const handleDeleteUser = useCallback(async (id) => {
    if (!confirm('Foydalanuvchini o\'chirish? Bu amalni qaytarib bo\'lmaydi.')) return;
    setUsers(prev => prev.filter(u => u.id !== id));
    toast.success('Foydalanuvchi o\'chirildi');
    try {
      const { usersService } = await import('@/services/crudService');
      await usersService.delete(id);
    } catch {}
  }, []);

  const handleToggleStatus = useCallback(async (id) => {
    setUsers(prev => prev.map(u => {
      if (u.id !== id) return u;
      const newStatus = u.status === 'faol' ? 'bloklangan' : 'faol';
      return { ...u, status: newStatus };
    }));
    const user = users.find(u => u.id === id);
    const newStatus = user?.status === 'faol' ? 'bloklangan' : 'faol';
    toast.success(`Holat: ${newStatus}`);
    try {
      const { usersService } = await import('@/services/crudService');
      await usersService.updateStatus(id, newStatus);
    } catch {}
  }, [users]);

  // ── Tahdid CRUD ──────────────────────────────────
  const handleAddThreat = useCallback(async (data) => {
    const newThreat = { ...data, id: 'demo-' + Date.now(), detectedAt: new Date().toISOString() };
    setThreats(prev => [newThreat, ...prev]);
    toast.success('Tahdid qo\'shildi');
    try {
      const { threatsService } = await import('@/services/crudService');
      await threatsService.create(data);
    } catch {}
  }, []);

  const handleUpdateThreatStatus = useCallback(async (id, status) => {
    setThreats(prev => prev.map(t => t.id === id ? { ...t, status } : t));
    toast.success(`Holat: ${status}`);
    try {
      const { threatsService } = await import('@/services/crudService');
      await threatsService.updateStatus(id, status);
    } catch {}
  }, []);

  const handleDeleteThreat = useCallback(async (id) => {
    if (!confirm('Tahdidni o\'chirish?')) return;
    setThreats(prev => prev.filter(t => t.id !== id));
    toast.success('Tahdid o\'chirildi');
    try {
      const { threatsService } = await import('@/services/crudService');
      await threatsService.delete(id);
    } catch {}
  }, []);

  // ── Feedback CRUD ─────────────────────────────────
  const handleFeedbackStatus = useCallback(async (id, status) => {
    setFeedback(prev => prev.map(f => f.id === id ? { ...f, status } : f));
    toast.success('Holat yangilandi');
    try {
      const { feedbackService } = await import('@/services/crudService');
      await feedbackService.updateStatus(id, status);
    } catch {}
  }, []);

  const handleDeleteFeedback = useCallback(async (id) => {
    setFeedback(prev => prev.filter(f => f.id !== id));
    toast.success('O\'chirildi');
    try {
      const { feedbackService } = await import('@/services/crudService');
      await feedbackService.delete(id);
    } catch {}
  }, []);

  // ── Sozlamalar ────────────────────────────────────
  const handleSaveSettings = useCallback(async () => {
    toast.success('Sozlamalar saqlandi');
    try {
      const { settingsService } = await import('@/services/crudService');
      await settingsService.update(settings);
    } catch {}
  }, [settings]);

  // Statistika
  const stats = {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'faol').length,
    totalThreats: threats.length,
    blockedThreats: threats.filter(t => t.status === 'bloklandi').length,
    criticalThreats: threats.filter(t => t.severity === 'kritik').length,
    newFeedback: feedback.filter(f => f.status === 'yangi').length,
  };

  const filteredUsers   = users.filter(u => !search || u.displayName?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase()));
  const filteredThreats = threats.filter(t => !search || t.type?.toLowerCase().includes(search.toLowerCase()) || t.sourceIP?.includes(search));

  return (
    <div className="flex h-screen bg-[#030305] overflow-hidden">
      <DashboardSidebar />

      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-black/60 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-red-400" />
            <h1 className="text-lg font-syne font-bold text-white">Admin Panel</h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-500/15 text-red-400 border border-red-500/20">
              {userProfile?.role?.toUpperCase() || 'ADMIN'}
            </span>
          </div>
          <button onClick={() => window.location.reload()}
            className="flex items-center gap-2 px-3 py-1.5 glass border border-white/10 rounded-lg text-xs text-white/40 hover:text-white transition-colors">
            <FiRefreshCw size={12} /> Yangilash
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Statistika kartalar */}
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
            {[
              { label: 'Jami Foydalanuvchi', value: stats.totalUsers,     color: 'text-cyber-400',   icon: FiUsers         },
              { label: 'Faol Foydalanuvchi', value: stats.activeUsers,    color: 'text-emerald-400', icon: FiActivity      },
              { label: 'Jami Tahdid',        value: stats.totalThreats,   color: 'text-red-400',     icon: FiAlertTriangle },
              { label: 'Bloklangan',          value: stats.blockedThreats, color: 'text-orange-400',  icon: FiShield        },
              { label: 'Kritik Tahdid',       value: stats.criticalThreats,color: 'text-red-400',     icon: FiBarChart2     },
              { label: 'Yangi Fikr',          value: stats.newFeedback,    color: 'text-violet-400',  icon: FiMessageSquare },
            ].map(({ label, value, color, icon: Icon }, i) => (
              <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="glass rounded-xl border border-white/8 p-4">
                <Icon size={14} className={`${color} mb-2`} />
                <p className={`text-xl font-syne font-black ${color}`}>{value}</p>
                <p className="text-[10px] text-white/30 mt-0.5">{label}</p>
              </motion.div>
            ))}
          </div>

          {/* Tablar */}
          <div className="flex gap-1 border-b border-white/5 pb-0">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => { setTab(id); setSearch(''); }}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-t-xl transition-all ${
                  tab === id ? 'text-white bg-white/8 border-b-2 border-cyber-500' : 'text-white/40 hover:text-white/70'
                }`}>
                <Icon size={13} /> {label}
                {id === 'feedback' && stats.newFeedback > 0 && (
                  <span className="w-4 h-4 rounded-full bg-red-500 text-white text-[9px] flex items-center justify-center">{stats.newFeedback}</span>
                )}
              </button>
            ))}
          </div>

          {/* ── FOYDALANUVCHILAR ── */}
          {tab === 'users' && (
            <div className="glass rounded-2xl border border-white/8 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
                <h3 className="text-sm font-semibold text-white">Foydalanuvchilar ({filteredUsers.length})</h3>
                <div className="relative w-56">
                  <FiSearch size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
                  <input type="text" placeholder="Ism yoki email..." value={search} onChange={e => setSearch(e.target.value)}
                    className="w-full bg-white/3 border border-white/8 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white/60 placeholder-white/20 focus:outline-none focus:border-cyber-500/40 font-mono"/>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      {['Foydalanuvchi','Rol','Holat','Skanerlash','Oxirgi ko\'ringan','Amallar'].map(h => (
                        <th key={h} className="text-left px-4 py-3 text-[11px] text-white/25 font-mono uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/3">
                    <AnimatePresence>
                      {filteredUsers.map(user => (
                        <motion.tr key={user.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                          className="hover:bg-white/2 transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyber-500/60 to-violet-600/60 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                                {user.displayName?.[0]?.toUpperCase() || 'F'}
                              </div>
                              <div>
                                <p className="text-xs font-medium text-white/80">{user.displayName}</p>
                                <p className="text-[10px] text-white/30 font-mono">{user.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${ROLE_BADGE[user.role] || ROLE_BADGE.tahlilchi}`}>
                              {user.role}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${STATUS_BADGE[user.status] || STATUS_BADGE.faol}`}>
                              {user.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-xs text-white/40 font-mono">{user.scans?.toLocaleString() || 0}</td>
                          <td className="px-4 py-3 text-[10px] text-white/25 font-mono">{timeAgo(user.lastSeen)}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <button onClick={() => setEditUser(user)} className="text-white/25 hover:text-cyber-400 transition-colors" title="Tahrirlash">
                                <FiEdit2 size={13} />
                              </button>
                              <button onClick={() => handleToggleStatus(user.id)}
                                className={`transition-colors ${user.status === 'faol' ? 'text-white/25 hover:text-amber-400' : 'text-white/25 hover:text-emerald-400'}`}
                                title={user.status === 'faol' ? 'Bloklash' : 'Faollashtirish'}>
                                {user.status === 'faol' ? <FiX size={13}/> : <FiCheck size={13}/>}
                              </button>
                              <button onClick={() => handleDeleteUser(user.id)} className="text-white/25 hover:text-red-400 transition-colors" title="O'chirish">
                                <FiTrash2 size={13} />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
              <div className="px-4 py-2.5 border-t border-white/5 text-[10px] text-white/20 font-mono">
                {filteredUsers.length} ta foydalanuvchi
              </div>
            </div>
          )}

          {/* ── TAHDIDLAR ── */}
          {tab === 'threats' && (
            <div className="glass rounded-2xl border border-white/8 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
                <h3 className="text-sm font-semibold text-white">Tahdidlar ({threats.length})</h3>
                <div className="flex items-center gap-3">
                  <div className="relative w-48">
                    <FiSearch size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25"/>
                    <input type="text" placeholder="Tahdid, IP..." value={search} onChange={e => setSearch(e.target.value)}
                      className="w-full bg-white/3 border border-white/8 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white/60 placeholder-white/20 focus:outline-none focus:border-cyber-500/40 font-mono"/>
                  </div>
                  <button onClick={() => setShowThreatModal(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/15 border border-red-500/20 rounded-lg text-xs text-red-400 hover:bg-red-500/25 transition-colors">
                    <FiPlus size={12}/> Qo`shish
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      {['Turi','Daraja','Holat','Manba IP','Mamlakat','Vaqt','Amallar'].map(h => (
                        <th key={h} className="text-left px-4 py-3 text-[11px] text-white/25 font-mono uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/3">
                    <AnimatePresence>
                      {filteredThreats.map(threat => (
                        <motion.tr key={threat.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                          className="hover:bg-white/2 transition-colors">
                          <td className="px-4 py-3 text-xs font-medium text-white/80">{threat.type}</td>
                          <td className="px-4 py-3">
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${SEV_BADGE[threat.severity] || SEV_BADGE.orta}`}>
                              {threat.severity?.toUpperCase()}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <select value={threat.status}
                              onChange={e => handleUpdateThreatStatus(threat.id, e.target.value)}
                              className="bg-white/5 border border-white/10 rounded px-2 py-0.5 text-[10px] text-white/60 font-mono focus:outline-none">
                              {['aniqlandi','bloklandi','tekshirilmoqda','kamaytrildi'].map(s => (
                                <option key={s} value={s} className="bg-[#0a0a10]">{s}</option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-3 text-[11px] text-white/40 font-mono">{threat.sourceIP}</td>
                          <td className="px-4 py-3 text-xs text-white/40">{threat.country}</td>
                          <td className="px-4 py-3 text-[10px] text-white/25 font-mono">{timeAgo(threat.detectedAt)}</td>
                          <td className="px-4 py-3">
                            <button onClick={() => handleDeleteThreat(threat.id)} className="text-white/25 hover:text-red-400 transition-colors">
                              <FiTrash2 size={13}/>
                            </button>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
              <div className="px-4 py-2.5 border-t border-white/5 text-[10px] text-white/20 font-mono">
                {filteredThreats.length} ta tahdid · Kritik: {stats.criticalThreats} · Bloklangan: {stats.blockedThreats}
              </div>
            </div>
          )}

          {/* ── FIKR-MULOHAZALAR ── */}
          {tab === 'feedback' && (
            <div className="space-y-3">
              {feedback.length === 0 && (
                <div className="glass rounded-2xl border border-white/8 p-10 text-center">
                  <FiMessageSquare size={28} className="text-white/20 mx-auto mb-2"/>
                  <p className="text-white/30 text-sm">Fikr-mulohaza yo`q</p>
                </div>
              )}
              <AnimatePresence>
                {feedback.map(item => (
                  <motion.div key={item.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="glass rounded-2xl border border-white/8 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <p className="text-sm font-semibold text-white/80">{item.name}</p>
                          <span className="text-[10px] font-mono text-white/30">{item.email}</span>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                            item.status === 'yangi' ? 'bg-red-500/15 text-red-400 border-red-500/20' :
                            item.status === "ko'rildi" ? 'bg-amber-500/15 text-amber-400 border-amber-500/20' :
                            'bg-emerald-500/15 text-emerald-400 border-emerald-500/20'
                          }`}>{item.status}</span>
                        </div>
                        <p className="text-xs text-cyber-400 font-mono mb-1">{item.subject}</p>
                        <p className="text-sm text-white/50">{item.message}</p>
                        <p className="text-[10px] text-white/25 font-mono mt-2">{timeAgo(item.createdAt)}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {item.status === 'yangi' && (
                          <button onClick={() => handleFeedbackStatus(item.id, "ko'rildi")}
                            className="text-[11px] px-2.5 py-1 glass border border-white/10 rounded-lg text-white/50 hover:text-white transition-colors">
                            Ko`rildi
                          </button>
                        )}
                        {item.status !== 'javob berildi' && (
                          <button onClick={() => handleFeedbackStatus(item.id, 'javob berildi')}
                            className="text-[11px] px-2.5 py-1 bg-emerald-500/15 border border-emerald-500/20 rounded-lg text-emerald-400 hover:bg-emerald-500/25 transition-colors">
                            Javob
                          </button>
                        )}
                        <button onClick={() => handleDeleteFeedback(item.id)} className="text-white/25 hover:text-red-400 transition-colors">
                          <FiTrash2 size={14}/>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

          {/* ── SOZLAMALAR ── */}
          {tab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="glass rounded-2xl border border-white/8 p-6 space-y-5">
                <h3 className="text-sm font-syne font-bold text-white">Umumiy Sozlamalar</h3>
                {[
                  { key: 'siteName', label: 'Sayt Nomi', type: 'text' },
                  { key: 'maxScanPerUser', label: 'Maks. Skanerlash (oy)', type: 'number' },
                ].map(({ key, label, type }) => (
                  <div key={key}>
                    <label className="text-xs text-white/40 font-mono mb-1.5 block">{label}</label>
                    <input type={type} value={settings[key]} onChange={e => setSettings(p => ({ ...p, [key]: e.target.value }))}
                      className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white/80 focus:outline-none focus:border-cyber-500/50"/>
                  </div>
                ))}
                <div>
                  <label className="text-xs text-white/40 font-mono mb-1.5 block">Ogohlantirish Chegarasi</label>
                  <select value={settings.alertThreshold} onChange={e => setSettings(p => ({ ...p, alertThreshold: e.target.value }))}
                    className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white/70 focus:outline-none">
                    {['past','orta','yuqori','kritik'].map(s => <option key={s} value={s} className="bg-[#0a0a10] capitalize">{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="glass rounded-2xl border border-white/8 p-6 space-y-5">
                <h3 className="text-sm font-syne font-bold text-white">Tizim Sozlamalari</h3>
                {[
                  { key: 'maintenanceMode',    label: 'Ta\'mirlash Rejimi',      desc: 'Saytni vaqtincha yopish'           },
                  { key: 'emailNotifications', label: 'Email Ogohlantirishlar',  desc: 'Kritik tahdidlar uchun email'      },
                  { key: 'autoBlock',          label: 'Avtomatik Bloklash',      desc: 'Kritik tahdidlarni avtoblokash'    },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white/80">{label}</p>
                      <p className="text-xs text-white/30">{desc}</p>
                    </div>
                    <button onClick={() => setSettings(p => ({ ...p, [key]: !p[key] }))}
                      className={`w-10 h-5 rounded-full transition-all relative ${settings[key] ? 'bg-cyber-500' : 'bg-white/10'}`}>
                      <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${settings[key] ? 'left-5' : 'left-0.5'}`}/>
                    </button>
                  </div>
                ))}

                <button onClick={handleSaveSettings}
                  className="w-full mt-2 py-2.5 bg-gradient-to-r from-cyber-500 to-cyber-600 text-black font-bold rounded-xl text-sm">
                  Sozlamalarni Saqlash
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      {editUser && <UserModal user={editUser} onClose={() => setEditUser(null)} onSave={handleSaveUser} />}
      {showThreatModal && <ThreatModal onClose={() => setShowThreatModal(false)} onSave={handleAddThreat} />}
    </div>
  );
}
