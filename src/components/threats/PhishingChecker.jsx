'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiSearch, FiAlertTriangle, FiCheckCircle, FiXCircle, FiInfo } from 'react-icons/fi';
import { isValidURL, isValidEmail, sleep } from '@/lib/utils';

const FISHING_INDICATORS = [
  'Suspicious TLD detected',
  'URL shortener detected',
  'Lookalike domain pattern',
  'No HTTPS encryption',
  'Typosquatting pattern',
  'Homograph attack detected',
  'Suspicious redirect chain',
  'Known phishing domain',
];

const SAFE_INDICATORS = [
  'Valid SSL certificate',
  'Established domain age',
  'Clean DNS records',
  'No redirect chain',
  'Whitelisted domain',
];

async function analyzePhishing(input) {
  await sleep(1800 + Math.random() * 800);

  const isEmail = isValidEmail(input);
  const isUrl = isValidURL(input);
  const lower = input.toLowerCase();

  // Simulate analysis
  const isSuspicious =
    lower.includes('paypa1') ||
    lower.includes('g00gle') ||
    lower.includes('.xyz') ||
    lower.includes('.tk') ||
    lower.includes('login-') ||
    lower.includes('secure-') ||
    lower.includes('verify-') ||
    (Math.random() < 0.35);

  const score = isSuspicious
    ? Math.floor(Math.random() * 40 + 55)
    : Math.floor(Math.random() * 25 + 5);

  const numIndicators = isSuspicious ? Math.floor(Math.random() * 3 + 2) : 0;
  const indicators = FISHING_INDICATORS.slice(0, numIndicators);
  const safeIndicators = isSuspicious ? SAFE_INDICATORS.slice(0, 1) : SAFE_INDICATORS.slice(0, 3 + Math.floor(Math.random() * 2));

  return {
    input,
    type: isEmail ? 'email' : 'url',
    score,
    verdict: score >= 50 ? 'FISHING' : score >= 25 ? 'SHUBHALI' : 'XAVFSIZ',
    indicators,
    safeIndicators,
    details: {
      domainAge: isSuspicious ? '3 days' : '4.2 years',
      ssl: !isSuspicious,
      redirects: isSuspicious ? Math.floor(Math.random() * 4 + 1) : 0,
      ipReputation: isSuspicious ? 'Blacklisted' : 'Clean',
    },
  };
}

const VERDICT_CONFIG = {
  FISHING: { icon: FiXCircle, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20', glow: 'shadow-[0_0_30px_rgba(239,68,68,0.2)]' },
  SHUBHALI: { icon: FiAlertTriangle, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20', glow: '' },
  XAVFSIZ: { icon: FiCheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20', glow: 'shadow-[0_0_30px_rgba(52,211,153,0.1)]' },
};

export default function PhishingChecker() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleCheck = async () => {
    const trimmed = input.trim();
    if (!trimmed) { setError('URL yoki email kiriting'); return; }
    if (!isValidURL(trimmed) && !isValidEmail(trimmed)) { setError('To\'g\'ri URL yoki email kiriting'); return; }

    setError('');
    setLoading(true);
    setResult(null);
    try {
      const res = await analyzePhishing(trimmed);
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  const cfg = result ? VERDICT_CONFIG[result.verdict] : null;

  return (
    <div className="space-y-4">
      {/* Input */}
      <div className="glass rounded-2xl border border-white/8 p-5">
        <h3 className="text-sm font-semibold text-white mb-1 flex items-center gap-2">
          <FiMail className="text-orange-400" size={15} /> Fishing URL / Email Tahlilchisi
        </h3>
        <p className="text-[11px] text-white/30 mb-4 font-mono">URL va email manzillarni fishing ko'rsatkichlari uchun tahlil qiling</p>

        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={e => { setInput(e.target.value); setError(''); }}
            onKeyDown={e => e.key === 'Enter' && handleCheck()}
            placeholder="https://shubhali-sayt.xyz yoki foydalanuvchi@domen.com"
            className="flex-1 bg-white/3 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white/70 placeholder-white/20 focus:outline-none focus:border-cyber-500/40 font-mono"
          />
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleCheck}
            disabled={loading}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-black font-semibold rounded-xl text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            ) : (
              <FiSearch size={14} />
            )}
            {loading ? 'Skanerlanyapti...' : 'Tahlil Qilish'}
          </motion.button>
        </div>
        {error && <p className="text-red-400 text-xs font-mono mt-2">{error}</p>}
      </div>

      {/* Loading */}
      {loading && (
        <div className="glass rounded-2xl border border-white/8 p-8 flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-orange-500/30 border-t-orange-400 rounded-full animate-spin" />
          <p className="text-sm text-white/50 font-mono">Tahdid ko'rsatkichlari tahlil qilinmoqda...</p>
          <div className="flex gap-1">
            {['DNS lookup', 'SSL check', 'Reputation DB', 'ML scan'].map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ delay: i * 0.4, duration: 1.5, repeat: Infinity }}
                className="text-[10px] text-white/25 font-mono"
              >
                {s}...
              </motion.span>
            ))}
          </div>
        </div>
      )}

      {/* Result */}
      <AnimatePresence>
        {result && cfg && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className={`glass rounded-2xl border p-5 ${cfg.bg} ${cfg.glow}`}
          >
            {/* Verdict header */}
            <div className="flex items-center gap-3 mb-5">
              <cfg.icon size={28} className={cfg.color} />
              <div>
                <p className={`text-xl font-syne font-black ${cfg.color}`}>{result.verdict}</p>
                <p className="text-xs text-white/40 font-mono truncate max-w-sm">{result.input}</p>
              </div>
              <div className="ml-auto text-right">
                <p className={`text-2xl font-syne font-black ${cfg.color}`}>{result.score}%</p>
                <p className="text-[10px] text-white/30 font-mono">Xavf Ko'rsatkichi</p>
              </div>
            </div>

            {/* Score bar */}
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${result.score}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{
                  background: result.score >= 50 ? '#ef4444' : result.score >= 25 ? '#fbbf24' : '#34d399'
                }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Threat indicators */}
              <div>
                <p className="text-[10px] text-white/30 uppercase tracking-widest font-mono mb-2">
                  {result.indicators.length ? "Tahdid Ko'rsatkichlari" : 'Tahdid Topilmadi'}
                </p>
                <div className="space-y-1.5">
                  {result.indicators.map(ind => (
                    <div key={ind} className="flex items-center gap-2 text-xs text-red-300">
                      <FiXCircle size={11} className="flex-shrink-0" /> {ind}
                    </div>
                  ))}
                  {result.safeIndicators.map(ind => (
                    <div key={ind} className="flex items-center gap-2 text-xs text-emerald-300">
                      <FiCheckCircle size={11} className="flex-shrink-0" /> {ind}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tafsilotlar */}
              <div>
                <p className="text-[10px] text-white/30 uppercase tracking-widest font-mono mb-2">Tafsilotlar</p>
                <div className="space-y-2">
                  {Object.entries(result.details).map(([k, v]) => (
                    <div key={k} className="flex justify-between text-xs">
                      <span className="text-white/35 font-mono capitalize">{k.replace(/([A-Z])/g, ' $1')}</span>
                      <span className={`font-mono ${
                        k === 'ssl' ? (v ? 'text-emerald-400' : 'text-red-400') :
                        k === 'ipReputation' ? (v === 'Clean' ? 'text-emerald-400' : 'text-red-400') :
                        'text-white/60'
                      }`}>
                        {typeof v === 'boolean' ? (v ? 'Yes' : 'No') : v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
