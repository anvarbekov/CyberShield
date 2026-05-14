# 🛡️ CyberShield — Cybersecurity BMI Platform

> **Kiberxavfsizlikda tahdidlarni aniqlash va risklarni kamaytirish usullari**  
> Advanced threat detection and risk mitigation platform — Final Year BMI Project

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![Firebase](https://img.shields.io/badge/Firebase-10-orange?logo=firebase)](https://firebase.google.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Quick Start](#quick-start)
5. [Firebase Setup](#firebase-setup)
6. [Feature Modules](#feature-modules)
7. [Design System](#design-system)
8. [Build & Deploy](#build--deploy)
9. [Academic Contribution](#academic-contribution)

---

## Overview

CyberShield is a full-stack cybersecurity SaaS platform demonstrating:

- **Real-time threat detection** using simulated ML pipeline with LSTM anomaly detection
- **Risk assessment** across 6 security domains with interactive radar/bar charts
- **Attack map** with global threat visualization using Three.js WebGL globe
- **Phishing detection** with NLP-inspired URL/email analysis
- **IP reputation** lookup with geolocation and threat intelligence
- **Multi-engine malware scanner** simulation
- **SOC dashboard** with live attack feeds, KPI cards, and system health monitoring
- **Cyber terminal** with 12+ interactive security commands
- **Admin panel** with user management, role editing, and platform statistics

---

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 14 (App Router, JSX only) |
| Styling | Tailwind CSS + DaisyUI + custom cyber theme |
| Auth | Firebase Authentication (Email/Google/GitHub) |
| Database | Firestore (real-time subscriptions) |
| Storage | Firebase Storage + Cloudinary |
| Animation | Framer Motion + GSAP + Lenis |
| 3D | React Three Fiber + Three.js |
| Charts | Recharts + Chart.js |
| State | React Context + Zustand |
| UI Components | shadcn/ui + Lucide + React Icons |
| Notifications | Sonner |
| Fonts | Syne (display) + DM Sans (body) + JetBrains Mono |

---

## Project Structure

```
cybershield/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.jsx            # Landing page
│   │   ├── layout.jsx          # Root layout (fonts, providers, SEO)
│   │   ├── globals.css         # CSS variables, animations, utilities
│   │   ├── dashboard/
│   │   │   ├── page.jsx        # SOC dashboard
│   │   │   └── admin/page.jsx  # Admin user management
│   │   ├── threats/page.jsx    # Threat detection (5 tabs)
│   │   ├── risk-assessment/    # Risk scoring + checklist
│   │   ├── ml-simulation/      # ML pipeline walkthrough
│   │   ├── blog/               # Knowledge base + article detail
│   │   ├── contact/            # Contact form
│   │   └── auth/
│   │       ├── login/          # Split-panel login
│   │       └── register/       # Register with password strength
│   ├── components/
│   │   ├── animations/         # MatrixRain, ParticleField, CyberGlobe
│   │   ├── layout/             # Navbar, DashboardSidebar, Footer
│   │   ├── dashboard/          # TerminalConsole, LiveAttackFeed, SystemHealthPanel
│   │   ├── threats/            # ThreatTable, PhishingChecker, IPChecker, MalwareScanner
│   │   ├── charts/             # RiskMeter (canvas gauge)
│   │   └── cards/              # ThreatCard
│   ├── sections/landing/       # Hero, Features, Stats, ThreatTypes, ML, Pricing, CTA
│   ├── context/AuthContext.jsx # Firebase auth + Firestore profile
│   ├── firebase/config.js      # Firebase init singleton
│   ├── services/               # threatService.js, riskService.js (Firestore CRUD)
│   ├── hooks/                  # useThreats, useRiskScore, useLenis
│   ├── utils/mockData.js       # Mock data generators
│   ├── lib/utils.js            # Utility functions
│   └── middleware.js           # Route protection
├── public/manifest.json        # PWA manifest
├── tailwind.config.js          # Cyber color palette + animations
├── next.config.js              # Image domains, security headers
├── firestore.rules             # Firestore security rules
├── postcss.config.js
└── .env.example                # Environment variables template
```

---

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Firebase project (free tier works)

### 1. Clone & Install

```bash
git clone https://github.com/your-username/cybershield.git
cd cybershield
npm install
```

### 2. Environment Setup

```bash
cp .env.example .env.local
# Fill in your Firebase credentials (see Firebase Setup below)
```

### 3. Run Development Server

```bash
npm run dev
# Open http://localhost:3000
```

---

## Firebase Setup

### Step 1: Create Firebase Project
1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Click **Add project** → name it `cybershield`
3. Disable Google Analytics (optional)

### Step 2: Enable Authentication
1. Authentication → Get started
2. Enable: **Email/Password**, **Google**, **GitHub**
3. For GitHub: Create OAuth App at github.com/settings/developers

### Step 3: Create Firestore Database
1. Firestore Database → Create database
2. Start in **production mode**
3. Copy the contents of `firestore.rules` to the Rules tab

### Step 4: Get Config Keys
1. Project Settings → Your apps → Add app → Web
2. Register app as `cybershield-web`
3. Copy the `firebaseConfig` values to `.env.local`

### Step 5: Deploy Firestore Rules
```bash
npm install -g firebase-tools
firebase login
firebase init firestore
firebase deploy --only firestore:rules
```

---

## Feature Modules

### 🏠 Landing Page
- Full-screen hero with WebGL 3D globe and particle field
- 6-section layout: Hero → Features → Stats → Threat Types → ML Preview → Pricing → CTA
- Animated typography with typing effect cycling through security terms

### 📊 SOC Dashboard (`/dashboard`)
- Real-time KPI cards: Threats blocked, risk score, active incidents, system health
- Area chart with threat timeline (auto-refreshes every 8s)
- Radar chart for attack surface coverage
- Live attack feed with AnimatePresence animations
- System health panel with service status and resource metrics
- Interactive cyber terminal (12 commands: help, scan, trace, analyze, report, etc.)

### 🔍 Threat Detection (`/threats`)
- **Live Monitor**: Real-time threat table with sort/filter/search
- **Phishing Checker**: URL/email analysis with risk scoring and indicators
- **IP Scanner**: Geolocation, ASN, threat tags, reputation score
- **Malware Scanner**: File upload with multi-step scan simulation
- **Cyber Console**: Full interactive terminal

### 📈 Risk Assessment (`/risk-assessment`)
- Overall risk score gauge (canvas-based)
- Radar chart across 6 domains: Network, Endpoint, Identity, Data, Application, Cloud
- Horizontal bar chart with domain breakdown
- Interactive remediation checklist with progress tracking

### 🤖 ML Simulation (`/ml-simulation`)
- Step-by-step ML pipeline visualization (8 stages)
- Live anomaly detection chart updating every 3s
- Prediction results with confidence percentages
- AI security recommendations

### 👑 Admin Panel (`/dashboard/admin`)
- User management table with role editing
- Account suspension toggle
- Platform-wide statistics
- Search/filter users

---

## Design System

### Color Palette (Cyber Theme)

```javascript
cyber: {
  400: '#33ddd5',  // Light
  500: '#00d4cc',  // Primary
  600: '#00b8b1',  // Dark
}
// Threat colors: red (critical), orange (high), amber (medium), sky (low)
// Neon accents: violet, emerald, pink
```

### Typography
- **Display/Headings**: Syne (geometric, bold)
- **Body**: DM Sans (clean, readable)
- **Code/Data**: JetBrains Mono (developer-friendly)

### Key CSS Utilities
```css
.glass          /* Glassmorphism card background */
.gradient-text  /* Cyber gradient text */
.cyber-badge    /* Small feature badge */
.shadow-neon    /* Cyan neon glow */
.neon-text      /* Glowing text effect */
.scan-lines     /* CRT scan line overlay */
.aurora-bg      /* Animated aurora gradient */
```

---

## Build & Deploy

### Production Build
```bash
npm run build
npm start
```

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
# Set env variables in Vercel dashboard
```

### Deploy to Firebase Hosting
```bash
npm run build
firebase init hosting
firebase deploy
```

---

## Academic Contribution

This project demonstrates the following cybersecurity concepts:

1. **Threat Detection Methodologies**: Signature-based vs behavioral analysis, ML anomaly detection
2. **Risk Assessment Frameworks**: NIST CSF, CIS Controls mapping across 6 security domains  
3. **Attack Classification**: MITRE ATT&CK technique mapping, CVSS severity scoring
4. **Security Operations**: SOC workflow simulation, incident response lifecycle
5. **Defense in Depth**: Multi-layer security architecture visualization
6. **Threat Intelligence**: IOC types, TTP analysis, geolocation-based threat correlation
7. **ML in Cybersecurity**: LSTM sequence modeling, behavioral baselining, ensemble classification

---

## License

MIT © 2025 CyberShield — BMI Platform  
Built with ❤️ for academic research in cybersecurity
# CyberShield
