import type { MetadataRoute } from 'next'
import { SITE_URL, PORTFOLIO_PROJECTS } from '@/lib/constants'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: SITE_URL, changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${SITE_URL}/services`, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${SITE_URL}/portfolio`, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${SITE_URL}/about`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${SITE_URL}/pricing`, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${SITE_URL}/contact`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${SITE_URL}/faq`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${SITE_URL}/consultation`, changeFrequency: 'monthly' as const, priority: 0.9 },
  ]

  const caseStudies = PORTFOLIO_PROJECTS.map((p) => ({
    url: `${SITE_URL}/portfolio/${p.id}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [...staticPages, ...caseStudies]
}
