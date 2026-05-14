/**
 * CyberShield — Landing Page
 * Main marketing page that showcases all platform capabilities.
 */

import dynamic from 'next/dynamic'
import Navbar from '@/components/layout/Navbar'
import HeroSection from '@/sections/landing/HeroSection'
import FeaturesSection from '@/sections/landing/FeaturesSection'
import StatsSection from '@/sections/landing/StatsSection'
import ThreatTypesSection from '@/sections/landing/ThreatTypesSection'
import MLPreviewSection from '@/sections/landing/MLPreviewSection'
import PricingSection from '@/sections/landing/PricingSection'
import CTASection from '@/sections/landing/CTASection'
import Footer from '@/components/layout/Footer'

export const metadata = {
  title: 'CyberShield — Advanced Threat Detection Platform',
  description: 'Detect and mitigate cyber threats in real-time with AI-driven intelligence, risk assessment, and proactive defense strategies.',
}

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-surface-dark">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <ThreatTypesSection />
      <MLPreviewSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </main>
  )
}
