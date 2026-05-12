import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { CtaSection } from '@/components/sections/CtaSection'
import { SERVICES, WEBSITE_TYPES, SITE_NAME } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Web Design Services',
  description: `Full-service web design, development, SEO, and e-commerce solutions from ${SITE_NAME}. We build websites that convert visitors into clients.`,
}

const colorMap = {
  cyan: { border: 'rgba(34,211,238,0.25)', accent: '#22d3ee', bg: 'rgba(34,211,238,0.08)' },
  lime: { border: 'rgba(163,230,53,0.25)', accent: '#a3e635', bg: 'rgba(163,230,53,0.08)' },
  purple: { border: 'rgba(167,139,250,0.25)', accent: '#a78bfa', bg: 'rgba(167,139,250,0.08)' },
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ padding: '8rem 0 5rem', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 60% 40% at 50% 30%, rgba(34,211,238,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div className="container-site" style={{ textAlign: 'center', position: 'relative' }}>
          <FadeIn>
            <span className="tag" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>What We Offer</span>
            <h1 className="heading-xl" style={{ color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
              Services built to{' '}
              <span style={{ background: 'linear-gradient(135deg, #00d4ff, #a3e635)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                grow your business
              </span>
            </h1>
            <p className="body-lg" style={{ color: 'var(--text-muted)', maxWidth: '580px', margin: '0 auto 2.5rem' }}>
              From strategy to launch and beyond — we handle every layer of your web presence so you can focus on what you do best.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/consultation" className="btn-primary"><span>Start a Project</span><ArrowRight size={16} /></Link>
              <Link href="/portfolio" className="btn-secondary">View Our Work</Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services grid */}
      <section aria-labelledby="services-grid-heading" style={{ padding: '5rem 0', background: 'var(--bg-secondary)' }}>
        <div className="container-site">
          <FadeIn style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 id="services-grid-heading" className="heading-md" style={{ color: 'var(--text-primary)' }}>Everything under one roof</h2>
          </FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {SERVICES.map((service, i) => {
              const colors = colorMap[service.color as keyof typeof colorMap]
              return (
                <FadeIn key={service.id} delay={i * 0.07}>
                  <article className="glass-card" style={{ padding: '2rem', height: '100%', border: `1px solid ${colors.border}` }}>
                    <div style={{
                      width: '52px', height: '52px', borderRadius: '12px',
                      background: colors.bg, border: `1px solid ${colors.border}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.5rem', marginBottom: '1.25rem',
                    }}>{service.icon}</div>
                    <h3 style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>{service.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '1.25rem' }}>{service.description}</p>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {service.features.map((f) => (
                        <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                          <Check size={14} style={{ color: colors.accent, flexShrink: 0 }} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </article>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Website Types */}
      <section aria-labelledby="types-heading" style={{ padding: '5rem 0', background: 'var(--bg-primary)' }}>
        <div className="container-site">
          <FadeIn style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 id="types-heading" className="heading-md" style={{ color: 'var(--text-primary)', marginBottom: '0.75rem' }}>Industries we serve</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto' }}>Every industry has unique needs. We've built sites for them all.</p>
          </FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {WEBSITE_TYPES.map((type, i) => (
              <FadeIn key={type.id} delay={i * 0.06}>
                <Link href={type.href} style={{ textDecoration: 'none', display: 'block' }}>
                  <div className="glass-card img-card" style={{ height: '220px', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={type.image} alt={type.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 30%, rgba(3,4,26,0.88) 100%)' }} />
                    <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.25rem', right: '1.25rem' }}>
                      <h3 style={{ fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: '0.25rem' }}>{type.title}</h3>
                      <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.4 }}>{type.description}</p>
                    </div>
                    <div style={{ position: 'absolute', top: '12px', right: '12px' }}>
                      <ArrowRight size={16} color="rgba(255,255,255,0.6)" />
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
