import type { Metadata } from 'next'
import { HeroSection } from '@/components/sections/HeroSection'
import { MarqueeSection } from '@/components/sections/MarqueeSection'
import { WebsiteTypesSection } from '@/components/sections/WebsiteTypesSection'
import { ProcessSection } from '@/components/sections/ProcessSection'
import { PricingPreviewSection } from '@/components/sections/PricingPreviewSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { CtaSection } from '@/components/sections/CtaSection'
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: `${SITE_NAME} — Premium Web Design Agency | Websites That Convert & Impress`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: `${SITE_NAME} — Websites That Convert & Impress`,
    description: SITE_DESCRIPTION,
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <WebsiteTypesSection />
      <ProcessSection />
      <PricingPreviewSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  )
}
