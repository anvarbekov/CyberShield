'use client'

/**
 * CyberShield — Cyber Terminal Console
 * Interactive terminal simulation with cyber commands,
 * real-time log streaming, and hacker aesthetics.
 */

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { RiTerminalBoxLine, RiFileCopyLine, RiFullscreenLine } from 'react-icons/ri'

/* ── Command definitions ─────────────────── */
const COMMANDS = {
  help: () => [
    '┌─────────────────────────────────────────────┐',
    '│          CyberShield Terminal v2.4.1         │',
    '├─────────────────────────────────────────────┤',
    '│  help          Show available commands       │',
    '│  scan          Run network threat scan       │',
    '│  status        System security status        │',
    '│  threats       Faol tahdidlarni ko\'rsatish           │',
    '│  block <ip>    Block an IP address           │',
    '│  trace <ip>    Trace IP geolocation          │',
    '│  analyze <url> Analyze URL for threats       │',
    '│  report        Xavfsizlik hisobotini yaratish      │',
    '│  clear         Terminalni tozalash                │',
    '│  whoami        Current user info             │',
    '└─────────────────────────────────────────────┘',
  ],

  status: () => [
    '● System Health ──────────────────────────────',
    `  Firewall:        ${colorize('ACTIVE', 'green')}    (Rules: 2,847)`,
    `  IDS/IPS:         ${colorize('ACTIVE', 'green')}    (Sensitivity: HIGH)`,
    `  Threat Engine:   ${colorize('ACTIVE', 'green')}    (v4.2.1)`,
    `  ML Model:        ${colorize('ACTIVE', 'green')}    (Accuracy: 97.3%)`,
    `  VPN Gateway:     ${colorize('ACTIVE', 'green')}    (Connections: 128)`,
    `  SIEM:            ${colorize('ACTIVE', 'green')}    (Events/sec: 4,820)`,
    `  Backup Status:   ${colorize('ACTIVE', 'green')}    (Last: 2h ago)`,
    '',
    `  Active Threats:  ${colorize('2,847', 'red')}`,
    `  Risk Score:      ${colorize('62/100', 'yellow')} (MEDIUM)`,
    `  Uptime:          ${colorize('99.97%', 'green')}`,
  ],

  threats: () => [
    '● Active Threats ─────────────────────────────',
    `  ID       SEVERITY    TYPE                    SOURCE`,
    `  ─────────────────────────────────────────────────────`,
    `  T-0421   ${colorize('CRITICAL', 'red')}    APT Intrusion           185.220.101.45`,
    `  T-0420   ${colorize('CRITICAL', 'red')}    Ransomware Deploy       91.108.4.0`,
    `  T-0419   ${colorize('HIGH', 'orange')}        SQL Injection           45.33.32.156`,
    `  T-0418   ${colorize('HIGH', 'orange')}        Brute Force             194.165.16.11`,
    `  T-0417   ${colorize('MEDIUM', 'yellow')}      Phishing Campaign       77.88.55.80`,
    `  T-0416   ${colorize('MEDIUM', 'yellow')}      Port Scanning           203.0.113.42`,
    `  T-0415   ${colorize('LOW', 'green')}         XSS Attempt             192.0.2.146`,
    '',
    `  Total: ${colorize('2,847', 'red')} active | ${colorize('18,492', 'green')} blocked today`,
  ],

  scan: () => {
    const lines = [
      '● Initiating network threat scan...',
      '  ┌── Phase 1: Network discovery',
      `  │   Hosts detected: ${colorize('247', 'cyan')}`,
      `  │   Open ports:     ${colorize('1,842', 'cyan')}`,
      '  │   ✓ Complete',
      '  │',
      '  ├── Phase 2: Vulnerability assessment',
      `  │   CVEs checked:   ${colorize('85,000+', 'cyan')}`,
      `  │   Vulnerabilities: ${colorize('12 found', 'orange')}`,
      '  │   ✓ Complete',
      '  │',
      '  ├── Phase 3: Threat signature matching',
      `  │   Signatures:     ${colorize('2.4M', 'cyan')}`,
      `  │   Matches:        ${colorize('3 suspicious', 'yellow')}`,
      '  │   ✓ Complete',
      '  │',
      '  └── Phase 4: ML anomaly detection',
      `      Anomaly score:  ${colorize('0.73', 'orange')} (elevated)`,
      `      Confidence:     ${colorize('94.2%', 'green')}`,
      '      ✓ Complete',
      '',
      `● Scan complete. ${colorize('15 findings', 'orange')} require attention.`,
      `  Run 'threats' to view details.`,
    ]
    return lines
  },

  whoami: () => [
    `  User:     ${colorize('security_analyst', 'cyan')}`,
    `  Role:     ${colorize('ADMIN', 'orange')}`,
    `  Session:  ${colorize('SEC-' + Math.random().toString(36).slice(2, 10).toUpperCase(), 'cyan')}`,
    `  Auth:     2FA Active`,
    `  Last IP:  127.0.0.1`,
  ],

  report: () => [
    '● Generating security report...',
    '',
    `  ${colorize('CYBERSHIELD SECURITY REPORT', 'cyan')}`,
    `  Generated: ${new Date().toLocaleString()}`,
    '  ──────────────────────────────',
    '  Executive Summary:',
    `    Overall Risk Level:  ${colorize('MEDIUM (62/100)', 'yellow')}`,
    `    Critical Findings:   ${colorize('3', 'red')}`,
    `    High Findings:       ${colorize('9', 'orange')}`,
    `    Medium Findings:     ${colorize('18', 'yellow')}`,
    `    Blocked Attacks:     ${colorize('18,492', 'green')}`,
    '',
    '  Top Recommendations:',
    '    1. Patch CVE-2024-1234 (CVSS: 9.8) — URGENT',
    '    2. Enable MFA on 12 privileged accounts',
    '    3. Update firewall ruleset (87 obsolete rules)',
    '',
    `  Full report saved to ${colorize('/reports/sec-report-' + Date.now() + '.pdf', 'cyan')}`,
  ],
}

function colorize(text, color) {
  // These will be parsed and styled in JSX
  return `[[${color}]]${text}[[/]]`
}

/* ── Parse colored text to JSX ─────────────── */
function ParsedLine({ line }) {
  const colorClasses = {
    green:  'text-green-400',
    red:    'text-red-400',
    orange: 'text-orange-400',
    yellow: 'text-yellow-400',
    cyan:   'text-cyber-400',
    white:  'text-white',
  }

  const parts = line.split(/(\[\[(?:green|red|orange|yellow|cyan|white)\]\].*?\[\[\/\]\])/g)

  return (
    <span>
      {parts.map((part, i) => {
        const match = part.match(/\[\[(\w+)\]\](.*?)\[\[\/\]\]/)
        if (match) {
          return (
            <span key={i} className={colorClasses[match[1]] || 'text-green-400'}>
              {match[2]}
            </span>
          )
        }
        return <span key={i} className="text-green-300/70">{part}</span>
      })}
    </span>
  )
}

/* ── Stream log generator ───────────────── */
const LOG_EVENTS = [
  () => `[${new Date().toLocaleTimeString()}] FIREWALL  Blocked inbound connection from ${randomIP()} on port ${randomPort()}`,
  () => `[${new Date().toLocaleTimeString()}] IDS       Signature match: ${randomThreat()} — Source: ${randomIP()}`,
  () => `[${new Date().toLocaleTimeString()}] AUTH      Failed login attempt for user 'admin' from ${randomIP()}`,
  () => `[${new Date().toLocaleTimeString()}] NETWORK   Anomalous traffic pattern detected from ${randomIP()}`,
  () => `[${new Date().toLocaleTimeString()}] MALWARE   Quarantined: ${randomHash()}.exe in /tmp/uploads`,
  () => `[${new Date().toLocaleTimeString()}] AUDIT     Privileged access by user 'operator' — action: read /etc/shadow`,
  () => `[${new Date().toLocaleTimeString()}] VPN       New tunnel established from ${randomIP()} (identity verified)`,
  () => `[${new Date().toLocaleTimeString()}] DNS       Blocked DNS query to known C2 domain: ${randomDomain()}`,
]

function randomIP() { return `${r(1,254)}.${r(0,255)}.${r(0,255)}.${r(1,254)}` }
function randomPort() { return [22, 80, 443, 3306, 8080, 6379, 27017][r(0,6)] }
function randomThreat() { return ['SQL Injection', 'XSS', 'RCE Attempt', 'SSRF', 'XXE'][r(0,4)] }
function randomHash() { return Math.random().toString(36).slice(2, 12) }
function randomDomain() { return `${Math.random().toString(36).slice(2,10)}.${['xyz','ru','cc','top'][r(0,3)]}` }
function r(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min }

/* ── Component ────────────────────────────── */
export default function TerminalConsole() {
  const [lines, setLines]     = useState([
    '  ██████╗██╗   ██╗██████╗ ███████╗██████╗',
    '  ██╔════╝╚██╗ ██╔╝██╔══██╗██╔════╝██╔══██╗',
    '  ██║      ╚████╔╝ ██████╔╝█████╗  ██████╔╝',
    '  ██║       ╚██╔╝  ██╔══██╗██╔══╝  ██╔══██╗',
    '  ╚██████╗   ██║   ██████╔╝███████╗██║  ██║',
    '   ╚═════╝   ╚═╝   ╚═════╝ ╚══════╝╚═╝  ╚═╝',
    '',
    `  CyberShield Terminal v2.4.1 — ${new Date().toLocaleString()}`,
    '  "yordam" - mavjud buyruqlar.',
    '',
  ])
  const [input, setInput]     = useState('')
  const [history, setHistory] = useState([])
  const [histIdx, setHistIdx] = useState(-1)
  const [streaming, setStreaming] = useState(true)
  const bottomRef = useRef(null)
  const inputRef  = useRef(null)

  /* Auto-scroll */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [lines])

  /* Live log stream */
  useEffect(() => {
    if (!streaming) return
    const interval = setInterval(() => {
      const logFn = LOG_EVENTS[Math.floor(Math.random() * LOG_EVENTS.length)]
      const logLine = logFn()
      const colored = logLine
        .replace('FIREWALL', '[[red]]FIREWALL[[/]]')
        .replace('IDS', '[[orange]]IDS[[/]]')
        .replace('AUTH', '[[yellow]]AUTH[[/]]')
        .replace('NETWORK', '[[cyan]]NETWORK[[/]]')
        .replace('MALWARE', '[[red]]MALWARE[[/]]')
        .replace('AUDIT', '[[orange]]AUDIT[[/]]')
        .replace('VPN', '[[green]]VPN[[/]]')
        .replace('DNS', '[[cyan]]DNS[[/]]')

      setLines(prev => [...prev.slice(-200), colored])
    }, 2500)
    return () => clearInterval(interval)
  }, [streaming])

  /* Command execution */
  const executeCommand = useCallback((cmd) => {
    const parts   = cmd.trim().split(' ')
    const command = parts[0].toLowerCase()
    const args    = parts.slice(1)

    const prompt = `[[cyan]]analyst@cybershield[[/]]:~$ ${cmd}`
    setLines(prev => [...prev, prompt])

    if (command === 'clear') {
      setLines([])
      return
    }

    if (command === 'block' && args[0]) {
      setLines(prev => [
        ...prev,
        `  Blocking IP: [[red]]${args[0]}[[/]]...`,
        `  [[green]]✓ IP ${args[0]} added to blocklist[[/]]`,
        `  Rule #4829 created in firewall ruleset.`,
      ])
      return
    }

    if (command === 'trace' && args[0]) {
      setLines(prev => [
        ...prev,
        `  Tracing [[cyan]]${args[0]}[[/]]...`,
        `  ASN:      AS${Math.floor(Math.random() * 65000)}`,
        `  Country:  ${['China', 'Russia', 'Brazil', 'Germany', 'Iran'][Math.floor(Math.random() * 5)]}`,
        `  City:     Unknown`,
        `  ISP:      ${['Telecom Provider', 'Cloud Hosting', 'VPN Service'][Math.floor(Math.random() * 3)]}`,
        `  Abuse:    [[red]]${Math.random() > 0.5 ? 'Listed in threat intelligence feeds' : 'No records found'}[[/]]`,
      ])
      return
    }

    if (command === 'analyze' && args[0]) {
      setLines(prev => [
        ...prev,
        `  Analyzing URL: [[cyan]]${args[0]}[[/]]`,
        `  Checking threat databases...`,
        `  SSL:        [[${Math.random() > 0.5 ? 'green]]Valid' : 'red]]Invalid'}[[/]]`,
        `  Reputation: [[${Math.random() > 0.4 ? 'green]]Clean' : 'red]]Malicious'}[[/]]`,
        `  Category:   ${['Phishing', 'Clean', 'Suspicious', 'Malware Hosting'][Math.floor(Math.random() * 4)]}`,
        `  Risk Score: ${Math.floor(Math.random() * 100)}/100`,
      ])
      return
    }

    const handler = COMMANDS[command]
    if (handler) {
      setLines(prev => [...prev, ...handler(), ''])
    } else if (command) {
      setLines(prev => [
        ...prev,
        `  [[red]]Error: unknown command '${command}'[[/]]`,
        "  Type 'help' for available commands.",
        '',
      ])
    }
  }, [])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      if (input.trim()) {
        setHistory(prev => [input, ...prev.slice(0, 49)])
        setHistIdx(-1)
        executeCommand(input)
        setInput('')
      }
    } else if (e.key === 'ArrowUp') {
      const next = Math.min(histIdx + 1, history.length - 1)
      setHistIdx(next)
      setInput(history[next] || '')
    } else if (e.key === 'ArrowDown') {
      const next = Math.max(histIdx - 1, -1)
      setHistIdx(next)
      setInput(next === -1 ? '' : history[next])
    }
  }

  return (
    <div className="terminal" style={{ minHeight: 600 }} onClick={() => inputRef.current?.focus()}>
      {/* Terminal header */}
      <div className="terminal-header justify-between">
        <div className="flex items-center gap-2">
          <span className="terminal-dot bg-red-500" />
          <span className="terminal-dot bg-yellow-500" />
          <span className="terminal-dot bg-green-500" />
          <span className="text-xs text-slate-500 ml-2 font-mono">CyberShield Terminal — bash</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStreaming(s => !s)}
            className={`text-xs font-mono px-2 py-1 rounded border transition-colors ${
              streaming
                ? 'text-green-400 border-green-500/30 bg-green-500/10'
                : 'text-slate-500 border-white/10'
            }`}
          >
            {streaming ? '● LIVE' : '○ PAUSED'}
          </button>
          <button className="text-slate-500 hover:text-white transition-colors">
            <RiFullscreenLine className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Output */}
      <div className="terminal-body h-[480px] overflow-y-auto no-scrollbar">
        {lines.map((line, i) => (
          <div key={i} className="leading-relaxed">
            <ParsedLine line={line} />
          </div>
        ))}

        {/* Input line */}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-cyber-400 font-mono text-sm">analyst@cybershield:~$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-green-300 font-mono text-sm caret-cyber-400"
            spellCheck={false}
            autoComplete="off"
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
