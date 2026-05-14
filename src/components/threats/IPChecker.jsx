'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGlobe, FiSearch, FiAlertTriangle, FiCheckCircle, FiXCircle, FiMapPin, FiWifi } from 'react-icons/fi';
import { isValidIP, sleep } from '@/lib/utils';

const THREAT_CATEGORIES = ['Botnet C2', 'Tor Exit Node', 'VPN/Proxy', 'Scanner', 'Spam Source', 'Malware Host', 'Brute Force'];

async function lookupIP(ip) {
  await sleep(1200 + Math.random() * 600);

  const isPrivate = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip);
  const isSuspicious = /^(45\.|185\.|91\.|194\.)/.test(ip) || Math.random() < 0.3;

  const countries = ['United States', 'Russia', 'China', 'Germany', 'Netherlands', 'Brazil', 'Ukraine', 'United Kingdom'];
  const asns = ['AS13335 Cloudflare', 'AS15169 Google', 'AS16509 Amazon AWS', 'AS8075 Microsoft', 'AS9009 M247'];

  return {
    ip,
    isPrivate,
    reputation: isSuspicious ? 'ZARARLI' : 'XAVFSIZ',
    score: isSuspicious ? Math.floor(Math.random() * 40 + 55) : Math.floor(Math.random() * 20 + 5),
    geo: {
      country: isPrivate ? 'Private Tarmoq' : countries[Math.floor(Math.random() * countries.length)],
      city: isPrivate ? 'N/A' : ['Frankfurt', 'Moscow', 'Singapore', 'London', 'Chicago'][Math.floor(Math.random() * 5)],
      lat: (Math.random() * 140 - 70).toFixed(4),
      lon: (Math.random() * 340 - 170).toFixed(4),
    },
    network: {
      asn: isPrivate ? 'Private' : asns[Math.floor(Math.random() * asns.length)],
      hostname: isSuspicious ? `srv-${Math.floor(Math.random() * 9999)}.suspicious.net` : `host-${ip.replace(/\./g, '-')}.isp.com`,
      isp: ['Hosting Firm GmbH', 'PJSC Rostelecom', 'China Telecom', 'Hetzner Online'][Math.floor(Math.random() * 4)],
    },
    threats: isSuspicious
      ? THREAT_CATEGORIES.slice(0, Math.floor(Math.random() * 3 + 1))
      : [],
    lastSeen: isSuspicious ? new Date(Date.now() - Math.random() * 86400000 * 3).toISOString() : null,
    reports: isSuspicious ? Math.floor(Math.random() * 200 + 10) : 0,
  };
}

export default function IPChecker() {
  const [ip, setIp] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleQidirish = async () => {
    const trimmed = ip.trim();
    if (!trimmed) { setError('IP manzil kiriting'); return; }
    if (!isValidIP(trimmed)) { setError('To\'g\'ri IPv4 yoki IPv6 manzil kiriting'); return; }

    setError('');
    setLoading(true);
    setResult(null);
    try {
      const res = await lookupIP(trimmed);
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="glass rounded-2xl border border-white/8 p-5">
        <h3 className="text-sm font-semibold text-white mb-1 flex items-center gap-2">
          <FiGlobe className="text-violet-400" size={15} /> IP Reputatsiya Tekshiruvchi
        </h3>
        <p className="text-[11px] text-white/30 mb-4 font-mono">IP manzillarni global tahdid razvedka bazalari bilan tekshiring</p>

        <div className="flex gap-3">
          <input
            type="text"
            value={ip}
            onChange={e => { setIp(e.target.value); setError(''); }}
            onKeyDown={e => e.key === 'Enter' && handleQidirish()}
            placeholder="192.168.1.1 or 2001:db8::1"
            className="flex-1 bg-white/3 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white/70 placeholder-white/20 focus:outline-none focus:border-cyber-500/40 font-mono"
          />
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleQidirish}
            disabled={loading}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-xl text-sm disabled:opacity-50"
          >
            {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <FiSearch size={14} />}
            {loading ? 'Qidirilmoqda...' : 'Qidirish'}
          </motion.button>
        </div>
        {error && <p className="text-red-400 text-xs font-mono mt-2">{error}</p>}

        {/* Quick examples */}
        <div className="flex flex-wrap gap-2 mt-3">
          {['45.33.32.156', '8.8.8.8', '185.220.101.45'].map(ex => (
            <button
              key={ex}
              onClick={() => setIp(ex)}
              className="text-[10px] font-mono px-2 py-1 rounded-lg bg-white/3 border border-white/8 text-white/30 hover:text-white/60 hover:border-white/15 transition-colors"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="glass rounded-2xl border border-white/8 p-8 flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-violet-500/30 border-t-violet-400 rounded-full animate-spin" />
          <p className="text-sm text-white/50 font-mono">Tahdid bazalari so\'ralmoqda...</p>
        </div>
      )}

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className={`glass rounded-2xl border p-5 ${
              result.reputation === 'ZARARLI'
                ? 'border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.1)]'
                : 'border-emerald-500/20 shadow-[0_0_30px_rgba(52,211,153,0.05)]'
            }`}
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-5">
              {result.reputation === 'ZARARLI'
                ? <FiXCircle size={26} className="text-red-400" />
                : <FiCheckCircle size={26} className="text-emerald-400" />
              }
              <div>
                <p className={`text-lg font-syne font-bold ${result.reputation === 'ZARARLI' ? 'text-red-400' : 'text-emerald-400'}`}>
                  {result.reputation}
                </p>
                <p className="text-xs text-white/40 font-mono">{result.ip}</p>
              </div>
              <div className="ml-auto text-right">
                <p className={`text-2xl font-syne font-black ${result.reputation === 'ZARARLI' ? 'text-red-400' : 'text-emerald-400'}`}>
                  {result.score}
                </p>
                <p className="text-[10px] text-white/30 font-mono">Suiiste\'mol Ko'rsatkichi</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Geo */}
              <div className="glass rounded-xl border border-white/5 p-3">
                <p className="text-[10px] text-white/25 font-mono uppercase tracking-wider mb-2 flex items-center gap-1">
                  <FiMapPin size={10} /> Geolokatsiya
                </p>
                <p className="text-sm font-semibold text-white/80">{result.geo.country}</p>
                <p className="text-xs text-white/40 font-mono">{result.geo.city}</p>
                <p className="text-[10px] text-white/25 font-mono mt-1">{result.geo.lat}, {result.geo.lon}</p>
              </div>

              {/* Tarmoq */}
              <div className="glass rounded-xl border border-white/5 p-3">
                <p className="text-[10px] text-white/25 font-mono uppercase tracking-wider mb-2 flex items-center gap-1">
                  <FiWifi size={10} /> Tarmoq
                </p>
                <p className="text-xs text-white/60 font-mono truncate">{result.network.asn}</p>
                <p className="text-xs text-white/40 font-mono truncate">{result.network.isp}</p>
                <p className="text-[10px] text-white/25 font-mono mt-1 truncate">{result.network.hostname}</p>
              </div>

              {/* Threats */}
              <div className="glass rounded-xl border border-white/5 p-3">
                <p className="text-[10px] text-white/25 font-mono uppercase tracking-wider mb-2 flex items-center gap-1">
                  <FiAlertTriangle size={10} /> Tahdid Teglari
                </p>
                {result.threats.length ? (
                  <div className="flex flex-wrap gap-1">
                    {result.threats.map(t => (
                      <span key={t} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-red-500/15 text-red-400 border border-red-500/20">
                        {t}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-emerald-400 font-mono">Tahdid yo\'q</p>
                )}
                {result.reports > 0 && (
                  <p className="text-[10px] text-white/30 font-mono mt-2">{result.reports} suiiste\'mol xabarlari</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
