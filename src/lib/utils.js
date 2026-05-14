/**
 * CyberShield — Utility Functions
 * Shared helpers used across the platform.
 */

import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { formatDistanceToNow, format, parseISO } from 'date-fns'

/* ── Classname merger ─────────────────────── */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

/* ── Threat severity helpers ─────────────── */
export function getSeverityColor(severity) {
  const map = {
    critical: { text: 'text-red-400',    bg: 'bg-red-500/10',    border: 'border-red-500/25',    dot: 'bg-red-400'    },
    high:     { text: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/25', dot: 'bg-orange-400' },
    medium:   { text: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/25', dot: 'bg-yellow-400' },
    low:      { text: 'text-green-400',  bg: 'bg-green-500/10',  border: 'border-green-500/25',  dot: 'bg-green-400'  },
  }
  return map[severity?.toLowerCase()] || map.low
}

export function getSeverityLabel(score) {
  if (score >= 9.0) return 'critical'
  if (score >= 7.0) return 'high'
  if (score >= 4.0) return 'medium'
  return 'low'
}

export function getRiskLabel(score) {
  if (score >= 80) return { label: 'Critical', color: 'text-red-400',    bg: 'bg-red-500/10'    }
  if (score >= 60) return { label: 'High',     color: 'text-orange-400', bg: 'bg-orange-500/10' }
  if (score >= 40) return { label: 'Medium',   color: 'text-yellow-400', bg: 'bg-yellow-500/10' }
  return                  { label: 'Low',      color: 'text-green-400',  bg: 'bg-green-500/10'  }
}

/* ── Date / time ──────────────────────────── */
export function timeAgo(dateString) {
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : dateString
    return formatDistanceToNow(date, { addSuffix: true })
  } catch {
    return 'Unknown'
  }
}

export function formatDateTime(dateString) {
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : dateString
    return format(date, 'MMM d, yyyy HH:mm:ss')
  } catch {
    return 'Unknown'
  }
}

/* ── Number formatting ────────────────────── */
export function formatNumber(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000)     return `${(n / 1_000).toFixed(1)}K`
  return n.toString()
}

export function formatBytes(bytes) {
  if (bytes < 1024)          return `${bytes} B`
  if (bytes < 1024 ** 2)     return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 ** 3)     return `${(bytes / 1024 ** 2).toFixed(1)} MB`
  return `${(bytes / 1024 ** 3).toFixed(1)} GB`
}

/* ── Validation ───────────────────────────── */
export function isValidIP(ip) {
  const ipv4Regex = /^(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)$/
  const ipv6Regex = /^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/
  return ipv4Regex.test(ip) || ipv6Regex.test(ip)
}

export function isValidURL(url) {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isValidDomain(domain) {
  return /^([a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/.test(domain)
}

/* ── Security score calculation ─────────── */
export function calculateRiskScore(factors) {
  const weights = {
    openVulnerabilities:  0.30,
    criticalVulnerabilities: 0.25,
    outdatedSoftware:     0.15,
    misconfigurations:    0.15,
    exposedServices:      0.10,
    weakPasswords:        0.05,
  }

  let score = 0
  for (const [key, weight] of Object.entries(weights)) {
    score += (factors[key] || 0) * weight
  }

  return Math.min(100, Math.max(0, score))
}

/* ── Truncation ───────────────────────────── */
export function truncate(str, maxLen = 50) {
  if (!str || str.length <= maxLen) return str
  return str.slice(0, maxLen) + '…'
}

export function truncateMiddle(str, maxLen = 20) {
  if (!str || str.length <= maxLen) return str
  const half = Math.floor((maxLen - 3) / 2)
  return str.slice(0, half) + '...' + str.slice(-half)
}

/* ── Copy to clipboard ───────────────────── */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    /* Fallback */
    const el = document.createElement('textarea')
    el.value = text
    el.style.position = 'fixed'
    el.style.opacity = '0'
    document.body.appendChild(el)
    el.select()
    document.execCommand('copy')
    document.body.removeChild(el)
    return true
  }
}

/* ── Sleep / delay ───────────────────────── */
export const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

/* ── Random utilities ────────────────────── */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function randomFloat(min, max, decimals = 2) {
  return +(Math.random() * (max - min) + min).toFixed(decimals)
}

/* ── Debounce ────────────────────────────── */
export function debounce(fn, delay) {
  let timer
  return function (...args) {
    clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), delay)
  }
}

/* ── Throttle ────────────────────────────── */
export function throttle(fn, limit) {
  let lastCall = 0
  return function (...args) {
    const now = Date.now()
    if (now - lastCall >= limit) {
      lastCall = now
      return fn.apply(this, args)
    }
  }
}

/* ── Environment helpers ─────────────────── */
export const isDev  = process.env.NODE_ENV === 'development'
export const isProd = process.env.NODE_ENV === 'production'
export const isServer = typeof window === 'undefined'
export const isClient = !isServer
