'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiArrowLeft, FiClock, FiShare2, FiBookmark } from 'react-icons/fi';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const POSTS_CONTENT = {
  'zero-day-vulnerability-detection': {
    title: 'Detecting Zero-Day Vulnerabilities with Machine Learning',
    category: 'ML Security',
    date: '2025-01-10',
    daqiqaTime: '8 min',
    content: `
## Introduction

Zero-day vulnerabilities represent one of the most challenging aspects of modern cybersecurity. By definition, no signature exists for an unknown exploit — which is exactly where machine learning changes the game.

CyberShield's detection engine uses a multi-layer approach combining behavioral analysis, anomaly detection, and LSTM-based sequence modeling to identify suspicious patterns even when no prior signature exists.

## How It Works

### Layer 1: Behavioral Baseline

Every system develops a behavioral fingerprint over time. Normal process trees, network call sequences, and file access patterns become a baseline. Our models train on this baseline and flag deviations with high precision.

### Layer 2: LSTM Sequence Analysis

Long Short-Term Memory networks are particularly well-suited for security telemetry because attacks often unfold across time. A sequence of individually-benign syscalls can be collectively malicious — LSTM models catch this.

### Layer 3: Ensemble Voting

Multiple models vote on each event. A supermajority (5 of 7 models) must agree before an alert fires. This dramatically reduces false positives while maintaining detection sensitivity.

## Results

In production deployments, our ML pipeline achieves:
- **94.7%** detection rate on novel malware samples
- **0.3%** false positive rate (industry avg: 2.4%)
- **180ms** average inference latency

## Conclusion

Zero-day detection will never be perfect — but machine learning has pushed the ceiling far higher than signature-based approaches alone. The combination of behavioral baselines, sequence modeling, and ensemble voting gives defenders a meaningful advantage.
    `,
    tags: ['machine-learning', 'zero-day', 'detection'],
  },
};

const FALLBACK = {
  title: 'Security Intelligence Article',
  category: 'Research',
  date: new Date().toISOString().split('T')[0],
  daqiqaTime: '8 min',
  content: `## Article

This article explores key concepts in modern cybersecurity including threat detection, risk management, and defense strategies.

## Key Takeaways

- Layer your defenses — no single control is sufficient
- Behavioral analysis outperforms static signatures for novel threats  
- Continuous monitoring beats periodic assessments
- Automation is essential for SOC scalability

## Conclusion

The threat landscape evolves daily. Staying ahead requires investing in modern tooling, continuous training, and intelligence-driven operations.
  `,
  tags: ['security', 'research'],
};

function MarkdownRenderer({ content }) {
  const lines = content.trim().split('\n');
  return (
    <div className="prose-cyber space-y-4">
      {lines.map((line, i) => {
        if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-syne font-bold text-white mt-8 mb-3">{line.slice(3)}</h2>;
        if (line.startsWith('### ')) return <h3 key={i} className="text-base font-syne font-semibold text-white/85 mt-5 mb-2">{line.slice(4)}</h3>;
        if (line.startsWith('- ')) return <li key={i} className="text-white/55 text-sm leading-relaxed ml-4 list-disc">{line.slice(2)}</li>;
        if (line.startsWith('**') && line.endsWith('**')) return <p key={i} className="font-bold text-white/80 text-sm">{line.slice(2, -2)}</p>;
        if (line.trim() === '') return <div key={i} className="h-2" />;
        // Inline bold
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={i} className="text-white/50 text-sm leading-relaxed">
            {parts.map((p, j) =>
              p.startsWith('**') && p.endsWith('**')
                ? <strong key={j} className="text-white/80 font-semibold">{p.slice(2, -2)}</strong>
                : p
            )}
          </p>
        );
      })}
    </div>
  );
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = POSTS_CONTENT[slug] || { ...FALLBACK, title: slug?.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) };

  return (
    <div className="min-h-screen bg-[#030305]">
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 py-16 pt-28">
        {/* Back */}
        <Link href="/blog">
          <motion.div
            whileHover={{ x: -3 }}
            className="flex items-center gap-2 text-white/35 hover:text-white/70 transition-colors text-sm mb-8 w-fit"
          >
            <FiArrowLeft size={14} /> Blogga Qaytish
          </motion.div>
        </Link>

        {/* Article header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-cyber-500/15 text-cyber-400 border border-cyber-500/20">
              {post.category}
            </span>
            <span className="text-[10px] text-white/25 font-mono flex items-center gap-1">
              <FiClock size={10} /> {post.daqiqaTime} daqiqa
            </span>
            <span className="text-[10px] text-white/20 font-mono">
              {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
          </div>

          <h1 className="text-2xl md:text-4xl font-syne font-black text-white leading-tight mb-4">
            {post.title}
          </h1>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-4 border-t border-white/5">
            <button className="flex items-center gap-1.5 text-xs text-white/35 hover:text-white/60 transition-colors">
              <FiShare2 size={13} /> Ulashish
            </button>
            <button className="flex items-center gap-1.5 text-xs text-white/35 hover:text-white/60 transition-colors">
              <FiBookmark size={13} /> Saqlash
            </button>
          </div>
        </motion.div>

        {/* Content */}
        <motion.article
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl border border-white/8 p-6 md:p-8"
        >
          <MarkdownRenderer content={post.content} />
        </motion.article>

        {/* Tags */}
        {post.tags && (
          <div className="flex flex-wrap gap-2 mt-6">
            {post.tags.map(t => (
              <span key={t} className="text-xs font-mono px-3 py-1.5 rounded-full glass border border-white/8 text-white/35 hover:text-white/60 cursor-pointer transition-colors">
                #{t}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="glass rounded-2xl border border-cyber-500/20 p-6 mt-10 text-center">
          <p className="text-sm font-semibold text-white/80 mb-2">Infratuzilmangizni himoyalashga tayyormisiz?</p>
          <p className="text-xs text-white/35 mb-4">CyberShield tahdid aniqlashni 30 kun bepul sinab ko'ring.</p>
          <Link href="/auth/register">
            <button className="px-6 py-2.5 bg-gradient-to-r from-cyber-500 to-cyber-600 text-black font-bold rounded-xl text-sm shadow-neon hover:shadow-neon-lg transition-all">
              Bepul Boshlash
            </button>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
