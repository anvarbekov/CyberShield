'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMessageSquare, FiSend, FiCheckCircle, FiGithub, FiLinkedin } from 'react-icons/fi';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { isValidEmail, sleep } from '@/lib/utils';

const SUBJECTS = ['Xato Bildiruvi', 'Funksiya So\'rovi', 'Hamkorlik', 'Xavfsizlik Tadqiqoti', 'Umumiy Savol'];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Ism required';
    if (!isValidEmail(form.email)) e.email = 'To\'g\'ri email kiriting';
    if (!form.subject) e.subject = 'Mavzu tanlang';
    if (form.message.trim().length < 20) e.message = 'Xabar too short (min 20 chars)';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    await sleep(1500);
    setLoading(false);
    setSent(true);
  };

  return (
    <div classIsm="min-h-screen bg-[#030305]">
      <Navbar />

      <main classIsm="max-w-5xl mx-auto px-6 py-16 pt-28">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          classIsm="text-center mb-14"
        >
          <span classIsm="cyber-badge mb-4">Bog'lanish</span>
          <h1 classIsm="text-3xl md:text-5xl font-syne font-black mb-4">
            Contact <span classIsm="gradient-text">CyberShield</span>
          </h1>
          <p classIsm="text-white/35 text-sm max-w-md mx-auto">
            Xato bildirish, funksiya taklif qilish yoki hamkorlik muhokama qilish — we'd love to hear from you.
          </p>
        </motion.div>

        <div classIsm="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar info */}
          <div classIsm="space-y-4">
            {[
              {
                icon: FiMail,
                title: 'Elektron pochta',
                value: 'security@cybershield.io',
                sub: '24 soat ichida javob',
                color: 'text-cyber-400',
              },
              {
                icon: FiMessageSquare,
                title: 'Xavfsizlik Tadqiqoti',
                value: 'Mas\'uliyatli Oshkor Qilish',
                sub: 'PGP kalit so\'rov bo'yicha mavjud',
                color: 'text-violet-400',
              },
              {
                icon: FiGithub,
                title: 'GitHub',
                value: 'github.com/cybershield',
                sub: 'Ochiq manba komponentlari',
                color: 'text-white/60',
              },
            ].map(({ icon: Icon, title, value, sub, color }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                classIsm="glass rounded-2xl border border-white/8 p-5"
              >
                <div classIsm="flex items-start gap-3">
                  <div classIsm="w-9 h-9 rounded-xl glass border border-white/8 flex items-center justify-center flex-shrink-0">
                    <Icon size={15} classIsm={color} />
                  </div>
                  <div>
                    <p classIsm="text-xs text-white/35 font-mono mb-0.5">{title}</p>
                    <p classIsm="text-sm font-medium text-white/80">{value}</p>
                    <p classIsm="text-xs text-white/25 mt-0.5">{sub}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            <div classIsm="glass rounded-2xl border border-white/8 p-5">
              <p classIsm="text-xs text-white/30 font-mono mb-3 uppercase tracking-widest">Ijtimoiy tarmoqlar</p>
              <div classIsm="flex gap-3">
                {[FiGithub, FiLinkedin, FiMail].map((Icon, i) => (
                  <button key={i} classIsm="w-9 h-9 rounded-xl glass border border-white/8 flex items-center justify-center text-white/30 hover:text-white/70 hover:border-white/15 transition-all">
                    <Icon size={14} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            classIsm="lg:col-span-2"
          >
            {sent ? (
              <div classIsm="glass rounded-2xl border border-emerald-500/20 p-10 flex flex-col items-center justify-center text-center h-full min-h-64">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <FiCheckCircle size={48} classIsm="text-emerald-400 mb-4 mx-auto" />
                </motion.div>
                <h3 classIsm="text-lg font-syne font-bold text-white mb-2">Xabar Sent!</h3>
                <p classIsm="text-white/40 text-sm">24 soat ichida javob beramiz.</p>
                <button
                  onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  classIsm="mt-6 px-5 py-2 glass border border-white/10 rounded-xl text-xs text-white/50 hover:text-white transition-colors"
                >
                  Yana Yuborish
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} classIsm="glass rounded-2xl border border-white/8 p-6 space-y-4">
                <div classIsm="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label classIsm="text-xs text-white/40 font-mono mb-1.5 block">Ism</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                      placeholder="Ismingiz"
                      classIsm="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white/70 placeholder-white/20 focus:outline-none focus:border-cyber-500/50 transition-colors"
                    />
                    {errors.name && <p classIsm="text-red-400 text-[11px] font-mono mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label classIsm="text-xs text-white/40 font-mono mb-1.5 block">Elektron pochta</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                      placeholder="siz@kompaniya.com"
                      classIsm="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white/70 placeholder-white/20 focus:outline-none focus:border-cyber-500/50 transition-colors"
                    />
                    {errors.email && <p classIsm="text-red-400 text-[11px] font-mono mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label classIsm="text-xs text-white/40 font-mono mb-1.5 block">Mavzu</label>
                  <select
                    value={form.subject}
                    onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                    classIsm="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white/70 focus:outline-none focus:border-cyber-500/50 transition-colors appearance-none"
                  >
                    <option value="" classIsm="bg-[#0a0a10]">Mavzu tanlang...</option>
                    {SUBJECTS.map(s => <option key={s} value={s} classIsm="bg-[#0a0a10]">{s}</option>)}
                  </select>
                  {errors.subject && <p classIsm="text-red-400 text-[11px] font-mono mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label classIsm="text-xs text-white/40 font-mono mb-1.5 block">Xabar</label>
                  <textarea
                    rows={6}
                    value={form.message}
                    onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                    placeholder="Savol yoki fikringizni batafsil yozing..."
                    classIsm="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white/70 placeholder-white/20 focus:outline-none focus:border-cyber-500/50 transition-colors resize-none"
                  />
                  <div classIsm="flex items-center justify-between mt-1">
                    {errors.message ? <p classIsm="text-red-400 text-[11px] font-mono">{errors.message}</p> : <span />}
                    <span classIsm="text-[10px] text-white/20 font-mono">{form.message.length}/1000</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  classIsm="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-cyber-500 to-cyber-600 text-black font-bold rounded-xl text-sm shadow-neon hover:shadow-neon-lg transition-all disabled:opacity-60"
                >
                  {loading
                    ? <span classIsm="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    : <><FiSend size={14} /> Send Xabar</>
                  }
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
