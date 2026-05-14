import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import { AuthProvider } from '@/context/AuthContext'
import './globals.css'

/* ── Font Loading ─────────────────────────── */
const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-body',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

/* ── Metadata ─────────────────────────────── */
export const metadata = {
  metadataBase: new URL('https://cybershield-platform.vercel.app'),
  title: {
    default: 'CyberShield — Advanced Threat Detection Platform',
    template: '%s | CyberShield',
  },
  description:
    'Enterprise-grade cybersecurity platform for real-time threat detection, risk assessment, and proactive defense against cyberattacks. Built for modern security operations.',
  keywords: [
    'cybersecurity', 'threat detection', 'risk assessment', 'malware detection',
    'phishing detection', 'security monitoring', 'SIEM', 'SOC platform',
    'cyber defense', 'vulnerability scanner',
  ],
  authors: [{ name: 'CyberShield Team' }],
  creator: 'CyberShield',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'CyberShield — Advanced Threat Detection Platform',
    description: 'Enterprise-grade cybersecurity platform for real-time threat detection and risk mitigation.',
    siteName: 'CyberShield',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CyberShield — Threat Detection Platform',
    description: 'Enterprise-grade cybersecurity platform.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)',  color: '#080c14' },
    { media: '(prefers-color-scheme: light)', color: '#080c14' },
  ],
}

/* ── Root Layout ──────────────────────────── */
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-body bg-surface-dark text-slate-200 antialiased overflow-x-hidden">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <AuthProvider>
            {/* Global noise texture overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-[1] opacity-[0.025]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              }}
            />

            {/* Page content */}
            <div className="relative z-[2]">
              {children}
            </div>

            {/* Toast notifications */}
            <Toaster
              theme="dark"
              toastOptions={{
                style: {
                  background: 'rgba(13, 17, 23, 0.95)',
                  border: '1px solid rgba(0, 212, 204, 0.2)',
                  color: '#e2e8f0',
                  backdropFilter: 'blur(16px)',
                },
              }}
            />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
