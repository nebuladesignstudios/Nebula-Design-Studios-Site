'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { WEBSITE_TYPES } from '@/lib/constants'

const colorMap = {
  cyan: { border: 'rgba(34,211,238,0.3)', glow: 'rgba(34,211,238,0.15)', tag: '#22d3ee', bg: 'rgba(34,211,238,0.08)' },
  lime: { border: 'rgba(163,230,53,0.3)', glow: 'rgba(163,230,53,0.15)', tag: '#a3e635', bg: 'rgba(163,230,53,0.08)' },
  purple: { border: 'rgba(167,139,250,0.3)', glow: 'rgba(167,139,250,0.15)', tag: '#a78bfa', bg: 'rgba(167,139,250,0.08)' },
}

export function WebsiteTypesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      style={{ padding: '6rem 0', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Nebula */}
      <div aria-hidden="true" style={{
        position: 'absolute', width: '600px', height: '600px', borderRadius: '50%',
        filter: 'blur(100px)', pointerEvents: 'none', right: '-15%', top: '20%',
        background: 'radial-gradient(circle, rgba(163,230,53,0.06) 0%, transparent 70%)',
      }} />

      <div className="container-site">
        <FadeIn style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="tag" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>Services Built for Growth</span>
          <h2 id="services-heading" className="heading-lg" style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>
            Whatever your business, we&apos;ve{' '}
            <span className="gradient-text-cyan-lime" style={{ background: 'linear-gradient(135deg, #00d4ff, #a3e635)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              got you covered
            </span>
          </h2>
          <p className="body-lg" style={{ color: 'var(--text-muted)', maxWidth: '560px', margin: '0 auto' }}>
            From first impression to final conversion — we build websites that work hard for your business, 24/7.
          </p>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {WEBSITE_TYPES.map((type, i) => {
            const colors = colorMap[type.color as keyof typeof colorMap]
            return (
              <FadeIn key={type.id} delay={i * 0.08}>
                <Link href={type.href} style={{ textDecoration: 'none', display: 'block' }}>
                  <motion.article
                    whileHover={{ y: -6, boxShadow: `0 20px 60px ${colors.glow}` }}
                    transition={{ duration: 0.25 }}
                    className="glass-card img-card"
                    style={{ border: `1px solid ${colors.border}`, overflow: 'hidden', height: '340px', cursor: 'pointer' }}
                    aria-label={`${type.title} — view portfolio`}
                  >
                    {/* Image */}
                    <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={type.image}
                        alt={type.title}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)' }}
                        className="type-img"
                      />
                      {/* Overlay */}
                      <div style={{
                        position: 'absolute', inset: 0,
                        background: 'linear-gradient(to bottom, transparent 40%, rgba(3,4,26,0.85) 100%)',
                      }} />
                      {/* Arrow */}
                      <div style={{
                        position: 'absolute', top: '12px', right: '12px',
                        width: '32px', height: '32px', borderRadius: '50%',
                        background: colors.bg, border: `1px solid ${colors.border}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: colors.tag,
                      }}>
                        <ArrowUpRight size={15} />
                      </div>
                    </div>

                    {/* Content */}
                    <div style={{ padding: '1.25rem' }}>
                      <h3 style={{ fontWeight: 700, fontSize: '1.0625rem', color: 'var(--text-primary)', marginBottom: '0.375rem' }}>{type.title}</h3>
                      <p style={{ fontSize: '0.8625rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{type.description}</p>
                    </div>
                  </motion.article>
                </Link>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
