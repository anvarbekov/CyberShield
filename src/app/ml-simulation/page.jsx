'use client'

/**
 * CyberShield — ML Simulatsiya Page
 * AI-driven threat prediction interface with realistic model outputs,
 * anomaly detection charts, and smart recommendation engine.
 */

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, ScatterChart, Scatter,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts'
import Navbar from '@/components/layout/Navbar'
import DashboardSidebar from '@/components/layout/DashboardSidebar'
import { generateMLPredictions, generateTimeSeriesData } from '@/utils/mockData'
import { RiBrainLine, RiLoader4Line, RiAlertLine, RiCheckboxCircleLine, RiLightbulbLine } from 'react-icons/ri'
import { sleep } from '@/lib/utils'

/* ── Ishonch bar ──────────────────────── */
function IshonchBar({ value, max = 100 }) {
  const pct   = (value / max) * 100
  const color = pct >= 80 ? '#22d3a7' : pct >= 60 ? '#f59e0b' : '#ef4444'

  return (
    <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="absolute inset-y-0 left-0 rounded-full"
        style={{ background: color, boxShadow: `0 0 8px ${color}60` }}
      />
    </div>
  )
}

/* ── Threat prediction card ─────────────── */
function PredictionCard({ type, probability, timeframe, index }) {
  const color = probability >= 80 ? 'red' : probability >= 60 ? 'orange' : 'yellow'
  const colorMap = {
    red:    { text: 'text-red-400',    border: 'border-red-500/20',    bg: 'bg-red-500/8'    },
    orange: { text: 'text-orange-400', border: 'border-orange-500/20', bg: 'bg-orange-500/8' },
    yellow: { text: 'text-yellow-400', border: 'border-yellow-500/20', bg: 'bg-yellow-500/8' },
  }
  const c = colorMap[color]

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`glass border ${c.border} ${c.bg} rounded-xl p-4`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-sm font-medium text-white">{type}</p>
          <p className="text-xs text-slate-500 mt-0.5">ETA: {timeframe}</p>
        </div>
        <span className={`text-2xl font-display font-bold ${c.text}`}>{probability}%</span>
      </div>
      <IshonchBar value={probability} />
      <p className="text-xs text-slate-600 mt-2">Probability of occurrence</p>
    </motion.div>
  )
}

/* ── Main page ────────────────────────────── */
export default function MLSimulationPage() {
  const [predictions, setPredictions] = useState(null)
  const [isRunning, setIsRunning]     = useState(false)
  const [hasRun, setHasRun]           = useState(false)
  const [progress, setProgress]       = useState(0)
  const [currentStep, setCurrentStep] = useState('')
  const [anomalyData, setAnomalyData] = useState([])
  const [timeData, setTimeData]       = useState([])

  const ANALYSIS_STEPS = [
    'Loading threat intelligence database...',
    'Initializing neural network model (97.3% accuracy)...',
    'Analyzing network traffic patterns...',
    'Processing endpoint telemetry data...',
    'Running LSTM sequence prediction...',
    'Detecting behavioral anomalies...',
    'Correlating with global threat feeds...',
    'Generating risk predictions...',
    'Compiling recommendations...',
    'Analysis complete.',
  ]

  const runAnalysis = async () => {
    setIsRunning(true)
    setHasRun(false)
    setProgress(0)
    setPredictions(null)

    for (let i = 0; i < ANALYSIS_STEPS.length; i++) {
      setCurrentStep(ANALYSIS_STEPS[i])
      setProgress(Math.round(((i + 1) / ANALYSIS_STEPS.length) * 100))
      await sleep(400 + Math.random() * 300)
    }

    const data = generateMLPredictions()
    const ts   = generateTimeSeriesData(30).map((d, i) => ({
      ...d,
      anomalyScore: +(0.1 + Math.random() * 0.6 + (i > 20 ? 0.3 : 0)).toFixed(2),
      baseline:     0.25,
    }))

    setPredictions(data)
    setTimeData(ts)
    setAnomalyData(data.anomalies.map(a => ({
      x:     a.baseline,
      y:     a.observed,
      z:     a.zscore * 10,
      name:  a.feature,
    })))
    setIsRunning(false)
    setHasRun(true)
  }

  return (
    <div className="min-h-screen bg-surface-dark flex flex-col">
      <Navbar />
      <div className="flex flex-1 pt-16">
        <DashboardSidebar />

        <main className="flex-1 lg:ml-64 p-4 md:p-6 lg:p-8">

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                <RiBrainLine className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h1 className="font-display font-bold text-2xl text-white">AI Threat Engine</h1>
                <p className="text-xs text-slate-500 font-mono mt-0.5">Machine learning threat prediction system</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
              <span className="text-xs font-mono text-purple-400">Model v4.2.1</span>
            </div>
          </div>

          {/* Model info cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Model Accuracy',    value: '97.3%',  color: 'text-green-400'  },
              { label: 'Training Samples',  value: '12.4M',  color: 'text-cyber-400'  },
              { label: 'False Positive Rate',value: '0.3%',  color: 'text-yellow-400' },
              { label: 'Inference Latency', value: '28ms',   color: 'text-purple-400' },
            ].map(({ label, value, color }) => (
              <div key={label} className="glass border border-white/8 rounded-xl p-4">
                <div className={`text-xl font-display font-bold ${color}`}>{value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{label}</div>
              </div>
            ))}
          </div>

          {/* Run button + progress */}
          <div className="glass border border-white/8 rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-semibold text-white">Run Threat Analysis</h3>
                <p className="text-sm text-slate-500 mt-0.5">
                  Execute full ML pipeline: data ingestion → feature extraction → prediction
                </p>
              </div>
              <button
                onClick={runAnalysis}
                disabled={isRunning}
                className="btn-cyber-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isRunning ? (
                  <>
                    <RiLoader4Line className="w-4 h-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <RiBrainLine className="w-4 h-4" />
                    {hasRun ? 'Re-run Analysis' : 'Run Analysis'}
                  </>
                )}
              </button>
            </div>

            {/* Progress bar */}
            {isRunning && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-cyber-400">{currentStep}</span>
                  <span className="text-xs font-mono text-slate-500">{progress}%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                    className="h-full bg-gradient-to-r from-cyber-500 to-purple-500 rounded-full"
                    style={{ boxShadow: '0 0 12px rgba(0,212,204,0.5)' }}
                  />
                </div>
                {/* Step indicators */}
                <div className="flex gap-1 mt-2">
                  {ANALYSIS_STEPS.map((_, i) => (
                    <div
                      key={i}
                      className={`flex-1 h-0.5 rounded-full transition-all duration-300 ${
                        (i + 1) / ANALYSIS_STEPS.length <= progress / 100
                          ? 'bg-cyber-400'
                          : 'bg-white/10'
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Results */}
          <AnimatePresence>
            {hasRun && predictions && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Threat predictions */}
                <div className="grid lg:grid-cols-3 gap-4">
                  <div className="lg:col-span-2 glass border border-white/8 rounded-2xl p-5">
                    <h3 className="font-display font-semibold text-white mb-4">
                      Predicted Attack Probability
                    </h3>
                    <div className="space-y-3">
                      {predictions.predictedAttacks.map((p, i) => (
                        <PredictionCard key={p.type} {...p} index={i} />
                      ))}
                    </div>
                  </div>

                  {/* Overall risk */}
                  <div className="glass border border-white/8 rounded-2xl p-5 flex flex-col">
                    <h3 className="font-display font-semibold text-white mb-4">Model Ishonch</h3>
                    <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                      <div className="relative w-32 h-32">
                        <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                          <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                          <circle
                            cx="60" cy="60" r="50"
                            fill="none"
                            stroke="url(#confGrad)"
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeDasharray={`${2 * Math.PI * 50}`}
                            strokeDashoffset={`${2 * Math.PI * 50 * (1 - predictions.confidenceLevel / 100)}`}
                          />
                          <defs>
                            <linearGradient id="confGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#00d4cc" />
                              <stop offset="100%" stopColor="#bf5af2" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-2xl font-display font-bold text-white">{predictions.confidenceLevel}%</span>
                          <span className="text-xs text-slate-500">confidence</span>
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-slate-400">Anomaly Score</p>
                        <p className="text-xl font-bold text-orange-400">
                          {predictions.anomalyScore.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Anomaly timeline */}
                <div className="glass border border-white/8 rounded-2xl p-5">
                  <h3 className="font-display font-semibold text-white mb-4">Anomaly Score Over Time</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={timeData}>
                      <defs>
                        <linearGradient id="anomGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%"  stopColor="#bf5af2" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#bf5af2" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="time" tick={{ fill: '#475569', fontSize: 10 }} tickLine={false} axisLine={false} interval={4} />
                      <YAxis tick={{ fill: '#475569', fontSize: 10 }} tickLine={false} axisLine={false} domain={[0, 1]} />
                      <Tooltip contentStyle={{ background: 'rgba(13,17,23,0.95)', border: '1px solid rgba(191,90,242,0.2)', borderRadius: 8 }} />
                      <ReferenceLine y={0.25} stroke="#f59e0b" strokeDasharray="4 4" label={{ value: 'Chegara', fill: '#f59e0b', fontSize: 10 }} />
                      <Area type="monotone" dataKey="anomalyScore" stroke="#bf5af2" fill="url(#anomGrad)" strokeWidth={2} name="Anomaly Score" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* AI Recommendations */}
                <div className="glass border border-white/8 rounded-2xl p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <RiLightbulbLine className="w-5 h-5 text-yellow-400" />
                    <h3 className="font-display font-semibold text-white">AI Recommendations</h3>
                  </div>
                  <div className="space-y-3">
                    {[
                      { priority: 'critical', text: 'Immediately patch CVE-2024-1234 (CVSS 9.8) — remote code execution vulnerability detected in Apache server.' },
                      { priority: 'high',     text: 'Enable MFA for 12 privileged accounts with no second-factor authentication currently active.' },
                      { priority: 'high',     text: 'Rotate API keys for 3 services showing unusual access patterns in the last 48 hours.' },
                      { priority: 'medium',   text: 'Update firewall rules — 87 obsolete rules identified that may allow lateral movement.' },
                      { priority: 'low',      text: 'Schedule security awareness training: phishing simulation shows 23% click-through rate.' },
                    ].map((rec, i) => {
                      const pMap = {
                        critical: { icon: RiAlertLine,            color: 'text-red-400',    bg: 'bg-red-500/10',    border: 'border-red-500/20'    },
                        high:     { icon: RiAlertLine,            color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20' },
                        medium:   { icon: RiLightbulbLine,        color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
                        low:      { icon: RiCheckboxCircleLine,   color: 'text-green-400',  bg: 'bg-green-500/10',  border: 'border-green-500/20'  },
                      }
                      const { icon: Icon, color, bg, border } = pMap[rec.priority]

                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.08 }}
                          className={`flex items-start gap-3 p-3.5 rounded-xl ${bg} border ${border}`}
                        >
                          <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${color}`} />
                          <p className="text-sm text-slate-300">{rec.text}</p>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Empty state */}
          {!hasRun && !isRunning && (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto mb-4">
                <RiBrainLine className="w-10 h-10 text-purple-400/50" />
              </div>
              <p className="text-slate-500 text-sm">Click "Run Analysis" to execute the ML threat prediction pipeline</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
