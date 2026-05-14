/**
 * CyberShield — Mock Data Generators
 * Realistic simulated cybersecurity data for dashboard, charts, and demos.
 * Follows real-world patterns: temporal clustering, geo-distribution, CVSS scores.
 */

import { v4 as uuidv4 } from 'uuid'
import { format, subHours, subMinutes } from 'date-fns'

/* ── Constants ────────────────────────────── */
const THREAT_TYPES = [
  'SQL Kiritish', 'XSS Hujum', 'DDoS', 'Fishing', 'Ransomware',
  'Qo\'pol Kuch', 'O\'rtadagi Odam', 'Nol-kun Ekspluatatsiya', 'APT Bosqin',
  'Zararli Kod Kiritish', 'DNS Zaharlanish', 'ARP Soxtalash', 'Hisob Ma\'lumotlari Hujum',
  'Port Skanerlash', 'Buyruq va Nazorat', 'Ma\'lumot O\'g\'irlash', 'Rootkit',
]

const SEVERITIES = [
  { level: 'critical', weight: 0.15, color: '#ef4444', score: [9.0, 10.0] },
  { level: 'high',     weight: 0.25, color: '#f97316', score: [7.0, 8.9] },
  { level: 'medium',   weight: 0.35, color: '#f59e0b', score: [4.0, 6.9] },
  { level: 'low',      weight: 0.25, color: '#22d3a7', score: [1.0, 3.9] },
]

const COUNTRIES = [
  { code: 'CN', name: 'China',         lat: 39.9,  lng: 116.3 },
  { code: 'RU', name: 'Russia',        lat: 55.7,  lng: 37.6  },
  { code: 'US', name: 'United States', lat: 40.7,  lng: -74.0 },
  { code: 'KP', name: 'North Korea',   lat: 39.0,  lng: 125.7 },
  { code: 'IR', name: 'Iran',          lat: 35.7,  lng: 51.4  },
  { code: 'BR', name: 'Brazil',        lat: -23.5, lng: -46.6 },
  { code: 'DE', name: 'Germany',       lat: 52.5,  lng: 13.4  },
  { code: 'IN', name: 'India',         lat: 28.6,  lng: 77.2  },
  { code: 'UA', name: 'Ukraine',       lat: 50.4,  lng: 30.5  },
  { code: 'GB', name: 'United Kingdom',lat: 51.5,  lng: -0.1  },
  { code: 'NG', name: 'Nigeria',       lat: 9.0,   lng: 7.5   },
  { code: 'RO', name: 'Romania',       lat: 44.4,  lng: 26.1  },
]

const MALWARE_FAMILIES = [
  'Emotet', 'TrickBot', 'Ryuk', 'WannaCry', 'Maze', 'REvil',
  'Conti', 'LockBit', 'BlackMatter', 'Hive', 'ALPHV', 'Cl0p',
]

const STATUS_LIST = ['aniqlandi', 'bloklandi', 'tekshirilmoqda', 'kamaytrildi', 'ko\'tarildi']

/* ── Helpers ──────────────────────────────── */
function weightedRandom(items, key = 'weight') {
  const total = items.reduce((sum, item) => sum + item[key], 0)
  let rand = Math.random() * total
  for (const item of items) {
    rand -= item[key]
    if (rand <= 0) return item
  }
  return items[items.length - 1]
}

function randomBetween(min, max, decimals = 0) {
  const val = Math.random() * (max - min) + min
  return decimals ? +val.toFixed(decimals) : Math.floor(val)
}

function randomFromArray(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generateIP() {
  const reserved = ['10.', '172.', '192.168.', '127.']
  let ip
  do {
    ip = `${randomBetween(1, 254)}.${randomBetween(0, 255)}.${randomBetween(0, 255)}.${randomBetween(1, 254)}`
  } while (reserved.some(r => ip.startsWith(r)))
  return ip
}

/* ── Mock Threat Generator ───────────────── */
export function generateMockThreats(count = 10) {
  return Array.from({ length: count }, (_, i) => {
    const severityObj = weightedRandom(SEVERITIES)
    const country     = randomFromArray(COUNTRIES)
    const type        = randomFromArray(THREAT_TYPES)
    const minutesAgo  = randomBetween(1, 240)
    const cvss        = randomBetween(severityObj.score[0], severityObj.score[1], 1)

    return {
      id:          uuidv4(),
      type,
      severity:    severityObj.level,
      color:       severityObj.color,
      cvssScore:   cvss,
      sourceIP:    generateIP(),
      sourceCountry: country.name,
      countryCode: country.code,
      lat: country.lat,
      lng: country.lng,
      targetPort:  randomFromArray([22, 80, 443, 3306, 5432, 6379, 8080, 27017, 9200]),
      protocol:    randomFromArray(['TCP', 'UDP', 'HTTP', 'HTTPS', 'DNS', 'SMTP']),
      malwareFamily: Math.random() > 0.5 ? randomFromArray(MALWARE_FAMILIES) : null,
      status:      randomFromArray(STATUS_LIST),
      timestamp:   subMinutes(new Date(), minutesAgo).toISOString(),
      packetsCount: randomBetween(100, 50000),
      bytesTransferred: randomBetween(1024, 10485760),
      description: generateDescription(type, country.name),
      indicators: generateIOCs(),
      mitreTechnique: randomFromArray(MITRE_TECHNIQUES),
    }
  })
}

function generateDescription(type, country) {
  const templates = [
    `${type} attempt originating from ${country} targeting authentication endpoints.`,
    `Suspicious ${type} pattern detected from ${country}-based IP address.`,
    `Active ${type} campaign attributed to threat actor in ${country}.`,
    `High-volume ${type} traffic originating from ${country} infrastructure.`,
  ]
  return randomFromArray(templates)
}

function generateIOCs() {
  return {
    ips:     Array.from({ length: randomBetween(1, 4) }, generateIP),
    domains: Array.from({ length: randomBetween(0, 3) }, () => `${randomString(8)}.${randomFromArray(['xyz', 'top', 'cc', 'ru', 'cn', 'tk'])}`),
    hashes:  Array.from({ length: randomBetween(0, 2) }, () => randomHash()),
  }
}

function randomString(len) {
  return Math.random().toString(36).substring(2, 2 + len)
}

function randomHash() {
  return Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
}

const MITRE_TECHNIQUES = [
  'T1059 - Command & Scripting Interpreter',
  'T1566 - Phishing',
  'T1071 - Application Layer Protocol',
  'T1078 - Valid Accounts',
  'T1190 - Exploit Public-Facing Application',
  'T1486 - Data Encrypted for Impact',
  'T1003 - OS Credential Dumping',
  'T1027 - Obfuscated Files or Information',
  'T1082 - System Information Discovery',
  'T1046 - Network Service Discovery',
]

/* ── Time Series Generator ───────────────── */
export function generateTimeSeriesData(hours = 24) {
  const now = new Date()
  return Array.from({ length: hours }, (_, i) => {
    const time = subHours(now, hours - 1 - i)
    const hour = time.getHours()

    /* Simulate business-hours pattern + night lull */
    const activityMultiplier = (hour >= 9 && hour <= 17)
      ? 1.5 + Math.random() * 0.5
      : hour >= 22 || hour <= 5
        ? 0.4 + Math.random() * 0.3
        : 1.0 + Math.random() * 0.3

    const base = 15 * activityMultiplier

    return {
      time:     format(time, 'HH:mm'),
      critical: Math.floor(base * 0.15 * (1 + Math.random() * 0.5)),
      high:     Math.floor(base * 0.25 * (1 + Math.random() * 0.5)),
      medium:   Math.floor(base * 0.35 * (1 + Math.random() * 0.5)),
      low:      Math.floor(base * 0.25 * (1 + Math.random() * 0.5)),
      blocked:  Math.floor(base * 0.8  * (1 + Math.random() * 0.3)),
    }
  })
}

/* ── Risk Assessment Generator ─────────── */
export function generateRiskAssessment() {
  const categories = [
    { name: 'Network Security',      weight: 0.25 },
    { name: 'Endpoint Protection',   weight: 0.20 },
    { name: 'Data Security',         weight: 0.20 },
    { name: 'Identity & Access',     weight: 0.15 },
    { name: 'Application Security',  weight: 0.10 },
    { name: 'Cloud Security',        weight: 0.10 },
  ]

  return categories.map(cat => ({
    ...cat,
    score:        randomBetween(20, 95),
    vulnerabilities: randomBetween(0, 25),
    criticalFindings: randomBetween(0, 5),
    lastScanned:  subHours(new Date(), randomBetween(1, 48)).toISOString(),
  }))
}

/* ── Attack Heatmap Data ────────────────── */
export function generateHeatmapData() {
  const days   = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const hours  = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`)

  return days.flatMap(day =>
    hours.map(hour => ({
      day,
      hour,
      value: randomBetween(0, 100),
    }))
  )
}

/* ── ML Prediction Data ─────────────────── */
export function generateMLPredictions() {
  return {
    threatProbability: randomBetween(15, 85),
    anomalyScore:      randomBetween(0, 100) / 100,
    confidenceLevel:   randomBetween(75, 99),
    predictedAttacks:  [
      { type: 'Phishing Campaign', probability: randomBetween(60, 95), timeframe: '2-4 hours' },
      { type: 'Brute Force Attempt', probability: randomBetween(40, 75), timeframe: '1-2 hours' },
      { type: 'SQL Kiritish', probability: randomBetween(20, 60), timeframe: '4-8 hours' },
    ],
    anomalies: Array.from({ length: randomBetween(3, 8) }, () => ({
      id:       uuidv4().slice(0, 8),
      feature:  randomFromArray(['login_frequency', 'data_transfer', 'process_tree', 'dns_query', 'network_port']),
      zscore:   randomBetween(20, 60) / 10,
      baseline: randomBetween(10, 100),
      observed: randomBetween(100, 500),
    })),
  }
}
