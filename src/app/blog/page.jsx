'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiSearch, FiClock, FiTag, FiArrowRight } from 'react-icons/fi';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const POSTS = [
  {
    slug: 'zero-day-vulnerability-detection',
    title: 'Detecting Zero-Day Vulnerabilities with Machine Learning',
    excerpt: 'How CyberShield\'s LSTM models identify previously unseen attack patterns with 94.7% accuracy, even without existing signatures.',
    category: 'ML Security',
    readTime: '8 min',
    date: '2025-01-10',
    tags: ['machine-learning', 'zero-day', 'detection'],
    featured: true,
  },
  {
    slug: 'ransomware-defense-strategies',
    title: 'Modern Ransomware Defense: A 2025 Playbook',
    excerpt: 'Ransomware attacks increased 87% last year. This guide covers layered defense, backup strategies, and incident response.',
    category: 'Threat Defense',
    readTime: '12 min',
    date: '2025-01-08',
    tags: ['ransomware', 'defense', 'incident-response'],
    featured: false,
  },
  {
    slug: 'threat-intelligence-feeds',
    title: 'Building a Threat Intelligence Program from Scratch',
    excerpt: 'Step-by-step guide to creating internal threat intelligence capabilities, integrating external feeds, and operationalizing TI.',
    category: 'Threat Intel',
    readTime: '10 min',
    date: '2025-01-05',
    tags: ['threat-intelligence', 'CTI', 'operations'],
    featured: false,
  },
  {
    slug: 'mitre-attack-framework',
    title: 'Operationalizing MITRE ATT&CK in Your SOC',
    excerpt: 'A practical guide to mapping detections, measuring coverage gaps, and improving SOC efficiency with the ATT&CK framework.',
    category: 'SOC Operations',
    readTime: '15 min',
    date: '2025-01-03',
    tags: ['mitre', 'SOC', 'detections'],
    featured: false,
  },
  {
    slug: 'phishing-simulation-guide',
    title: 'Running Effective Phishing Simulations',
    excerpt: 'Best practices for phishing simulation programs, measuring click rates, and building a security-aware culture.',
    category: 'Awareness',
    readTime: '7 min',
    date: '2024-12-28',
    tags: ['phishing', 'simulation', 'awareness'],
    featured: false,
  },
  {
    slug: 'cloud-security-posture',
    title: 'Cloud Security Posture Management (CSPM) Deep Dive',
    excerpt: 'Comprehensive overview of CSPM tooling, common misconfiguration patterns, and automated remediation pipelines.',
    category: 'Cloud Security',
    readTime: '11 min',
    date: '2024-12-22',
    tags: ['cloud', 'CSPM', 'AWS', 'Azure'],
    featured: false,
  },
];

const CATEGORIES = ['Barchasi', 'ML Security', 'Threat Defense', 'Threat Intel', 'SOC Operations', 'Cloud Security', 'Awareness'];

const CATEGORY_COLOR = {
  'ML Security': 'bg-cyber-500/15 text-cyber-400 border-cyber-500/20',
  'Threat Defense': 'bg-red-500/15 text-red-400 border-red-500/20',
  'Threat Intel': 'bg-violet-500/15 text-violet-400 border-violet-500/20',
  'SOC Operations': 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  'Cloud Security': 'bg-sky-500/15 text-sky-400 border-sky-500/20',
  'Awareness': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
};

function PostCard({ post, index, featured = false }) {
  const catColor = CATEGORY_COLOR[post.category] || 'bg-white/10 text-white/50';

  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="col-span-full"
      >
        <Link href={`/blog/${post.slug}`}>
          <div className="glass rounded-2xl border border-cyber-500/20 hover:border-cyber-500/35 p-6 md:p-8 transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyber-500/5 blur-3xl rounded-full pointer-events-none" />
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
              <span className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border w-fit ${catColor}`}>{post.category}</span>
              <span className="text-[10px] text-white/25 font-mono">TANLANGAN</span>
            </div>
            <h2 className="text-xl md:text-2xl font-syne font-bold text-white mb-3 group-hover:text-cyber-400 transition-colors">
              {post.title}
            </h2>
            <p className="text-white/40 text-sm leading-relaxed mb-4 max-w-2xl">{post.excerpt}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-white/25 font-mono">
                <span className="flex items-center gap-1"><FiClock size={11} /> {post.readTime} read</span>
                <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <span className="flex items-center gap-1 text-cyber-400 text-xs font-medium group-hover:gap-2 transition-all">
                Ko\'proq o\'qish <FiArrowRight size={12} />
              </span>
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
    >
      <Link href={`/blog/${post.slug}`}>
        <div className="glass rounded-2xl border border-white/8 hover:border-white/15 p-5 h-full transition-all group flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${catColor}`}>{post.category}</span>
            <span className="text-[10px] text-white/20 font-mono flex items-center gap-1">
              <FiClock size={9} /> {post.readTime}
            </span>
          </div>
          <h3 className="text-sm font-syne font-bold text-white/85 mb-2 group-hover:text-white transition-colors leading-snug flex-1">
            {post.title}
          </h3>
          <p className="text-xs text-white/35 leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
          <div className="flex items-center justify-between mt-auto">
            <span className="text-[10px] text-white/20 font-mono">
              {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
            <div className="flex gap-1.5">
              {post.tags.slice(0, 2).map(t => (
                <span key={t} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-white/30 border border-white/8">
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function BlogPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Barchasi');

  const filtered = POSTS.filter(p => {
    const matchSearch = !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'Barchasi' || p.category === category;
    return matchSearch && matchCat;
  });

  const featured = filtered.find(p => p.featured);
  const rest = filtered.filter(p => !p.featured);

  return (
    <div className="min-h-screen bg-[#030305]">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-16 pt-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="cyber-badge mb-4">Bilim Bazasi</span>
          <h1 className="text-3xl md:text-5xl font-syne font-black mb-4">
            Security <span className="gradient-text">Intelligence</span>
          </h1>
          <p className="text-white/35 text-sm max-w-md mx-auto">
            Kiber tahdidlar, mudofaa strategiyalari va xavfsizlik tadqiqotlari
          </p>
        </motion.div>

        {/* Search + filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <FiSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
            <input
              type="text"
              placeholder="Maqolalar qidiring..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-white/3 border border-white/8 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white/70 placeholder-white/20 focus:outline-none focus:border-cyber-500/40 font-mono"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`text-xs px-3 py-2 rounded-xl whitespace-nowrap transition-all ${
                  category === cat
                    ? 'bg-cyber-500/20 text-cyber-400 border border-cyber-500/30'
                    : 'glass border border-white/8 text-white/40 hover:text-white/70'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured && <PostCard post={featured} index={0} featured />}
          {rest.map((post, i) => <PostCard key={post.slug} post={post} index={i} />)}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-16 text-white/25 text-sm font-mono">
              Qidiruvingizga mos maqola topilmadi.
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
