'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FiShield, FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { FiGithub } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';
import MatrixRain from '@/components/animations/MatrixRain';
import { toast } from 'sonner';

export default function RegisterPage() {
  const { register, loginWithGoogle, loginWithGitHub } = useAuth();
  const router = useRouter();

  const [fields, setFields] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!fields.name.trim())                 e.name     = 'Ism kiritish shart';
    if (!fields.email.includes('@'))         e.email    = 'Email noto`g`ri';
    if (fields.password.length < 8)         e.password = 'Minimum 8 ta belgi';
    if (fields.password !== fields.confirm) e.confirm  = 'Parollar mos kelmadi';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      await register(fields.email, fields.password, fields.name);
      toast.success('Hisob muvaffaqiyatli yaratildi!');
      router.push('/dashboard');
    } catch (err) {
      toast.error(err.message || 'Xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  const handleOAuth = async (provider) => {
    setLoading(true);
    try {
      if (provider === 'google') await loginWithGoogle();
      else await loginWithGitHub();
      router.push('/dashboard');
    } catch (err) {
      toast.error(err.message || 'OAuth xatoligi');
    } finally {
      setLoading(false);
    }
  };

  const strength = fields.password.length === 0 ? 0
    : fields.password.length < 6  ? 1
    : fields.password.length < 8  ? 2
    : fields.password.length < 12 ? 3 : 4;

  const strengthColor = ['bg-white/10', 'bg-red-400', 'bg-amber-400', 'bg-sky-400', 'bg-emerald-400'];

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex flex-1 relative overflow-hidden items-center justify-center bg-black">
        <MatrixRain opacity={0.15} />
        <div className="relative z-10 text-center px-12">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyber-500 to-cyber-600 flex items-center justify-center mx-auto mb-6 shadow-neon">
            <FiShield size={28} className="text-black" />
          </div>
          <h1 className="text-4xl font-syne font-black text-white mb-4">CyberShield</h1>
          <p className="text-white/40 text-sm leading-relaxed max-w-xs mx-auto">
            Sun'iy intellekt asosidagi tahdid aniqlash bilan raqamli aktivlaringizni himoyalashni boshlang.
          </p>
          <div className="mt-10 flex flex-col gap-3 text-sm text-white/30">
            {['Doimo bepul tarif', 'Kredit karta shart emas', '2 daqiqada sozlash'].map(f => (
              <div key={f} className="flex items-center gap-2 justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-400" />
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 lg:max-w-md flex items-center justify-center p-8 bg-black/80 lg:bg-[#050507]">
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
          className="w-full max-w-sm">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyber-500 to-cyber-600 flex items-center justify-center shadow-neon">
              <FiShield size={15} className="text-black" />
            </div>
            <span className="font-syne font-bold text-lg gradient-text">CyberShield</span>
          </div>

          <h2 className="text-2xl font-syne font-bold text-white mb-1">Hisob yaratish</h2>
          <p className="text-white/35 text-sm mb-8">
            Hisobingiz bormi?{' '}
            <Link href="/auth/login" className="text-cyber-400 hover:text-cyber-300 transition-colors">Kirish</Link>
          </p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { label: 'Google', Icon: FcGoogle, provider: 'google' },
              { label: 'GitHub', Icon: FiGithub, provider: 'github' },
            ].map(({ label, Icon, provider }) => (
              <motion.button key={label} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={() => handleOAuth(provider)} disabled={loading}
                className="flex items-center justify-center gap-2 py-2.5 glass border border-white/10 rounded-xl text-sm text-white/60 hover:text-white hover:border-white/20 transition-all disabled:opacity-50">
                <Icon size={16} /> {label}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/8" />
            <span className="text-white/25 text-xs font-mono">yoki</span>
            <div className="flex-1 h-px bg-white/8" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-white/40 font-mono mb-1.5 block">To`liq Ism</label>
              <div className="relative">
                <FiUser size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
                <input type="text" value={fields.name}
                  onChange={e => setFields(p => ({ ...p, name: e.target.value }))}
                  placeholder="Ism Familiya"
                  className="w-full bg-white/3 border border-white/8 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-cyber-500/50 transition-colors" />
              </div>
              {errors.name && <p className="text-red-400 text-[11px] font-mono mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="text-xs text-white/40 font-mono mb-1.5 block">Elektron pochta</label>
              <div className="relative">
                <FiMail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
                <input type="email" value={fields.email}
                  onChange={e => setFields(p => ({ ...p, email: e.target.value }))}
                  placeholder="siz@kompaniya.com"
                  className="w-full bg-white/3 border border-white/8 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-cyber-500/50 transition-colors" />
              </div>
              {errors.email && <p className="text-red-400 text-[11px] font-mono mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="text-xs text-white/40 font-mono mb-1.5 block">Parol</label>
              <div className="relative">
                <FiLock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
                <input type={showPass ? 'text' : 'password'} value={fields.password}
                  onChange={e => setFields(p => ({ ...p, password: e.target.value }))}
                  placeholder="Minimum 8 ta belgi"
                  className="w-full bg-white/3 border border-white/8 rounded-xl pl-9 pr-10 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-cyber-500/50 transition-colors" />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/50">
                  {showPass ? <FiEyeOff size={14} /> : <FiEye size={14} />}
                </button>
              </div>
              {fields.password && (
                <div className="mt-1.5 flex gap-1">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className={`flex-1 h-0.5 rounded-full ${i <= strength ? strengthColor[strength] : 'bg-white/10'}`} />
                  ))}
                </div>
              )}
              {errors.password && <p className="text-red-400 text-[11px] font-mono mt-1">{errors.password}</p>}
            </div>

            <div>
              <label className="text-xs text-white/40 font-mono mb-1.5 block">Parolni tasdiqlang</label>
              <div className="relative">
                <FiLock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
                <input type="password" value={fields.confirm}
                  onChange={e => setFields(p => ({ ...p, confirm: e.target.value }))}
                  placeholder="Parolni qayta kiriting"
                  className="w-full bg-white/3 border border-white/8 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-cyber-500/50 transition-colors" />
              </div>
              {errors.confirm && <p className="text-red-400 text-[11px] font-mono mt-1">{errors.confirm}</p>}
            </div>

            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-cyber-500 to-cyber-600 text-black font-bold rounded-xl text-sm shadow-neon hover:shadow-neon-lg transition-all disabled:opacity-60 mt-2">
              {loading
                ? <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                : <><span>Hisob Yaratish</span> <FiArrowRight size={14} /></>
              }
            </motion.button>

            <p className="text-center text-[10px] text-white/20 font-mono">
              Ro`yxatdan o`tish orqali Foydalanish shartlari va Maxfiylik siyosatiga rozilik bildirasiz
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
