'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Star, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { TESTIMONIALS } from '@/lib/constants'

function StarRating({ rating }: { rating: number }) {
  return (
    <div style={{ display: 'flex', gap: '2px', marginBottom: '1rem' }}>
      {Array.from({ length: rating }).map((_, i) => (
        <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      style={{ padding: '6rem 0', background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}
    >
      <div aria-hidden="true" style={{
        position: 'absolute', width: '600px', height: '600px', borderRadius: '50%',
        filter: 'blur(100px)', pointerEvents: 'none', right: '-10%', top: '10%',
        background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)',
      }} />

      <div className="container-site">
        <FadeIn style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="tag" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>What Clients Say</span>
          <h2 id="testimonials-heading" className="heading-lg" style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>
            Real results from{' '}
            <span style={{ background: 'linear-gradient(135deg, #a3e635, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              real businesses
            </span>
          </h2>
          <p className="body-lg" style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto' }}>
            Don't take our word for it — here's what our clients have to say after working with us.
          </p>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {TESTIMONIALS.map((t, i) => (
            <FadeIn key={t.id} delay={i * 0.08}>
              <motion.blockquote
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="glass-card"
                style={{ padding: '1.75rem', height: '100%', display: 'flex', flexDirection: 'column' }}
              >
                <StarRating rating={t.rating} />
                <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.65, flex: 1, marginBottom: '1.5rem', fontStyle: 'italic' }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <footer style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0,
                    background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(139,92,246,0.2))',
                    border: '1px solid rgba(34,211,238,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.75rem', fontWeight: 700, color: '#22d3ee',
                  }}>
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <cite style={{ fontStyle: 'normal', fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-primary)' }}>{t.name}</cite>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.role}</p>
                  </div>
                </footer>
              </motion.blockquote>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3} style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href="/portfolio" className="btn-secondary" style={{ display: 'inline-flex' }}>
            See Case Studies
            <ArrowRight size={15} />
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}
