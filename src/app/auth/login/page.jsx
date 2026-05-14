'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import MatrixRain from '@/components/animations/MatrixRain'
import {
  RiShieldLine, RiMailLine, RiLockLine, RiEyeLine, RiEyeOffLine,
  RiGoogleFill, RiGithubFill, RiArrowRightLine, RiLoader4Line,
} from 'react-icons/ri'
import { toast } from 'sonner'

export default function LoginPage() {
  const router = useRouter()
  const { login, loginWithGoogle, loginWithGitHub } = useAuth()

  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [oauthLoading, setOauthLoading] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')
    setLoading(true)
    try {
      await login(email, password)
      toast.success('Xush kelibsiz!')
      router.push('/dashboard')
    } catch (err) {
      setErrorMsg(err.message || 'Kirish muvaffaqiyatsiz')
      toast.error(err.message || 'Kirish muvaffaqiyatsiz')
    } finally {
      setLoading(false)
    }
  }

  const handleOAuth = async (provider) => {
    setErrorMsg('')
    setOauthLoading(provider)
    try {
      if (provider === 'google') await loginWithGoogle()
      else await loginWithGitHub()
      toast.success('Muvaffaqiyatli kirildi!')
      router.push('/dashboard')
    } catch (err) {
      setErrorMsg(err.message || 'OAuth xatoligi')
      toast.error(err.message || 'OAuth xatoligi')
    } finally {
      setOauthLoading('')
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Chap panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#030305] flex-col items-center justify-center p-12">
        <div className="absolute inset-0 opacity-40">
          <MatrixRain opacity={0.15} speed={60} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#030305]" />

        <div className="relative z-10 max-w-md text-center space-y-8">
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-2xl border border-cyber-500/40 bg-cyber-500/10 flex items-center justify-center">
              <RiShieldLine className="w-6 h-6 text-cyber-400" />
            </div>
            <span className="font-syne font-bold text-2xl text-white">
              Cyber<span className="gradient-text">Shield</span>
            </span>
          </div>

          <div className="space-y-4">
            <h2 className="font-syne font-bold text-4xl text-white leading-tight">
              Kiberxavfsizlikning{' '}
              <span className="gradient-text">kelajagi</span>{' '}
              shu yerda.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Real vaqtli tahdid razvedkasi, AI asosidagi aniqlash va korporativ xavfsizlik — barchasi bitta platformada.
            </p>
          </div>

          <div className="space-y-3 text-left">
            {[
              "Sun'iy intellekt bilan 97% aniqlikda tahdid aniqlash",
              'Real vaqtli hujum monitoringi va javob',
              'Avtomatik xavf baholash va hisobot',
              'Korporativ darajadagi xavfsizlik infratuzilmasi',
            ].map((item, i) => (
              <motion.div key={item} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-3 text-sm text-slate-400">
                <span className="w-5 h-5 rounded-full bg-cyber-500/15 border border-cyber-500/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-cyber-400 text-xs">✓</span>
                </span>
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* O'ng panel */}
      <div className="flex-1 flex items-center justify-center p-6 relative bg-[#030305]">
        <div className="absolute inset-0 aurora-bg opacity-30" />
        <div className="absolute inset-0 dot-pattern opacity-20" />

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-md">

          <div className="glass-strong border border-white/10 rounded-2xl p-8">
            {/* Sarlavha */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-2 lg:hidden">
                <RiShieldLine className="w-5 h-5 text-cyber-400" />
                <span className="font-syne font-bold text-white">CyberShield</span>
              </div>
              <h1 className="font-syne font-bold text-2xl text-white">Xush kelibsiz</h1>
              <p className="text-slate-500 text-sm mt-1">Xavfsizlik boshqaruv paneliga kiring</p>
            </div>

            {/* OAuth */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { provider: 'google', icon: RiGoogleFill, label: 'Google' },
                { provider: 'github', icon: RiGithubFill, label: 'GitHub' },
              ].map(({ provider, icon: Icon, label }) => (
                <button key={provider} onClick={() => handleOAuth(provider)}
                  disabled={!!oauthLoading}
                  className="flex items-center justify-center gap-2.5 py-3 rounded-xl border border-white/10 bg-white/5 text-sm font-medium text-slate-300 hover:text-white hover:border-white/20 hover:bg-white/8 transition-all duration-200 disabled:opacity-50">
                  {oauthLoading === provider
                    ? <RiLoader4Line className="w-4 h-4 animate-spin" />
                    : <Icon className="w-4 h-4" />
                  }
                  {label}
                </button>
              ))}
            </div>

            {/* Ajratgich */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/8" />
              </div>
              <div className="relative flex justify-center">
                <span className="px-3 text-xs text-slate-600 bg-[#0d1117] rounded">yoki email bilan kirish</span>
              </div>
            </div>

            {/* Forma */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Elektron pochta</label>
                <div className="relative">
                  <RiMailLine className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="siz@kompaniya.com" required className="cyber-input pl-10" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-medium text-slate-400">Parol</label>
                  <Link href="#" className="text-xs text-cyber-400 hover:text-cyber-300 transition-colors">
                    Parolni unutdingizmi?
                  </Link>
                </div>
                <div className="relative">
                  <RiLockLine className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input type={showPass ? 'text' : 'password'} value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••••" required className="cyber-input pl-10 pr-10" />
                  <button type="button" onClick={() => setShowPass(v => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                    {showPass ? <RiEyeOffLine className="w-4 h-4" /> : <RiEyeLine className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Xato xabari */}
              {errorMsg && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-red-500/10 border border-red-500/20">
                  <span className="text-red-400 text-sm">{errorMsg}</span>
                </motion.div>
              )}

              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-cyber-500 to-cyber-600 text-black font-bold text-base mt-2 shadow-neon hover:shadow-neon-lg transition-all disabled:opacity-60">
                {loading
                  ? <RiLoader4Line className="w-5 h-5 animate-spin" />
                  : <><span>Kirish</span> <RiArrowRightLine className="w-4 h-4" /></>
                }
              </button>
            </form>

            <p className="text-center text-sm text-slate-500 mt-6">
              Hisobingiz yo`qmi?{' '}
              <Link href="/auth/register" className="text-cyber-400 hover:text-cyber-300 font-medium transition-colors">
                Bepul ro`yxatdan o`ting
              </Link>
            </p>
          </div>

          {/* Demo hisob ma'lumotlari */}
          <div className="mt-4 p-3 rounded-xl border border-cyber-500/20 bg-cyber-500/5">
            <p className="text-[11px] text-cyber-400 font-mono font-semibold mb-1.5 text-center">🔑 DEMO KIRISH</p>
            <div className="space-y-1">
              <button type="button" onClick={() => { setEmail('demo@cybershield.io'); setPassword('demo1234') }}
                className="w-full text-left text-[11px] font-mono text-white/50 hover:text-cyber-400 transition-colors px-2 py-1 rounded hover:bg-cyber-500/10">
                Tahlilchi: demo@cybershield.io / demo1234
              </button>
              <button type="button" onClick={() => { setEmail('admin@cybershield.io'); setPassword('admin1234') }}
                className="w-full text-left text-[11px] font-mono text-white/50 hover:text-red-400 transition-colors px-2 py-1 rounded hover:bg-red-500/10">
                Admin: admin@cybershield.io / admin1234
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-3 text-xs text-slate-600">
            <RiShieldLine className="w-3.5 h-3.5" />
            <span>256-bit shifrlash · SOC 2 · ISO 27001</span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
