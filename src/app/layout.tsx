import type { Metadata, Viewport } from 'next'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from '@/lib/constants'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Premium Web Design Agency`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'web design agency', 'custom website design', 'professional website', 'SEO website',
    'e-commerce website', 'small business website', 'responsive web design',
    'website development', 'conversion optimization', 'local SEO',
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Websites That Work As Hard As You Do`,
    description: SITE_DESCRIPTION,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${SITE_NAME} Web Design Agency` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — Websites That Work As Hard As You Do`,
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
    creator: '@nebuladesignstudios',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: SITE_URL },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#03041a' },
    { media: '(prefers-color-scheme: light)', color: '#f4f7ff' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: SITE_NAME,
              description: SITE_DESCRIPTION,
              url: SITE_URL,
              '@id': SITE_URL,
              serviceType: 'Web Design Agency',
              areaServed: { '@type': 'Country', name: 'United States' },
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Web Design Services',
                itemListElement: [
                  { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Business Website Design' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'E-Commerce Development' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SEO Optimization' } },
                ],
              },
              aggregateRating: { '@type': 'AggregateRating', ratingValue: '5', reviewCount: '47' },
            }),
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <Navigation />
          <main id="main-content">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
