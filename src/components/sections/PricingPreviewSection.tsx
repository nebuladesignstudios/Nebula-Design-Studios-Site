'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Check, ArrowRight, Star } from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { PACKAGES } from '@/lib/constants'

export function PricingPreviewSection() {
  return (
    <section
      aria-labelledby="pricing-heading"
      style={{ padding: '6rem 0', background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}
    >
      <div aria-hidden="true" style={{
        position: 'absolute', width: '700px', height: '700px', borderRadius: '50%',
        filter: 'blur(120px)', pointerEvents: 'none', left: '-15%', bottom: '-20%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
      }} />

      <div className="container-site">
        <FadeIn style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="tag" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>Clear, Honest Pricing</span>
          <h2 id="pricing-heading" className="heading-lg" style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>
            No hidden fees.{' '}
            <span className="gradient-text" style={{ backgroundSize: '200%' }}>No surprises.</span>
          </h2>
          <p className="body-lg" style={{ color: 'var(--text-muted)', maxWidth: '540px', margin: '0 auto' }}>
            Pay upfront and own it outright, or get everything included for $175/month. Every path starts with a free strategy call.
          </p>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
          {PACKAGES.map((pkg, i) => (
            <FadeIn key={pkg.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="glass-card"
                style={{
                  padding: '2rem',
                  position: 'relative',
                  border: pkg.popular
                    ? '1px solid rgba(34,211,238,0.5)'
                    : '1px solid var(--border-color)',
                  boxShadow: pkg.popular ? '0 0 40px rgba(34,211,238,0.12)' : undefined,
                }}
              >
                {pkg.popular && (
                  <div style={{
                    position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #00d4ff, #a3e635)',
                    color: '#03041a', fontWeight: 700, fontSize: '0.75rem',
                    padding: '4px 16px', borderRadius: '9999px',
                    display: 'flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap',
                  }}>
                    <Star size={11} fill="#03041a" /> Most Popular
                  </div>
                )}

                <div style={{ marginBottom: '1.5rem' }}>
                  <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.375rem' }}>
                    {pkg.name}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 800, color: 'var(--text-primary)' }}>
                      ${Math.floor(pkg.price / 100)}
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>one-time</span>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>{pkg.description}</p>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                  {pkg.features.slice(0, 6).map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      <Check size={15} style={{ color: '#a3e635', flexShrink: 0, marginTop: '1px' }} />
                      {f}
                    </li>
                  ))}
                  {pkg.features.length > 6 && (
                    <li style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', paddingLeft: '1.5rem' }}>
                      +{pkg.features.length - 6} more included
                    </li>
                  )}
                </ul>

                <Link
                  href="/pricing"
                  className={pkg.popular ? 'btn-primary' : 'btn-secondary'}
                  style={{ width: '100%', justifyContent: 'center', display: 'flex' }}
                >
                  <span>{pkg.cta}</span>
                  <ArrowRight size={15} />
                </Link>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4} style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link href="/pricing" style={{ color: '#22d3ee', fontSize: '0.9375rem', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.375rem' }}>
            View full pricing details & monthly plans
            <ArrowRight size={15} />
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}
