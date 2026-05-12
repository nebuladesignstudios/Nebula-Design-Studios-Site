'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar, Zap } from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'

export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      style={{ padding: '7rem 0', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Nebula */}
      <div aria-hidden="true">
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(34,211,238,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
      </div>

      <div className="container-site" style={{ position: 'relative', zIndex: 1 }}>
        <FadeIn>
          <div className="glass-card" style={{
            padding: 'clamp(2.5rem, 5vw, 4rem)',
            textAlign: 'center',
            border: '1px solid rgba(34,211,238,0.2)',
            background: 'linear-gradient(135deg, rgba(0,212,255,0.05), rgba(163,230,53,0.03), rgba(139,92,246,0.05))',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Corner stars */}
            <div aria-hidden="true">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', top: '2rem', left: '2rem', fontSize: '1.5rem', opacity: 0.4, color: '#22d3ee' }}>✦</motion.div>
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', bottom: '2rem', right: '2rem', fontSize: '1.25rem', opacity: 0.3, color: '#a3e635' }}>✦</motion.div>
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', top: '2rem', right: '8rem', fontSize: '1rem', opacity: 0.25, color: '#a78bfa' }}>✦</motion.div>
            </div>

            <span className="tag" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#a3e635', animation: 'pulse-glow 2s infinite', display: 'inline-block' }} />
              Let's build something amazing
            </span>

            <h2 id="cta-heading" className="heading-lg" style={{ color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
              Ready to{' '}
              <span className="gradient-text" style={{ backgroundSize: '200%' }}>launch your website?</span>
            </h2>

            <p className="body-lg" style={{ color: 'var(--text-muted)', maxWidth: '560px', margin: '0 auto 2.5rem' }}>
              Book a free 30-minute strategy call. We'll discuss your goals, share ideas, and give you a clear roadmap — no hard sell, ever.
            </p>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
              <Link href="/consultation" className="btn-primary">
                <Calendar size={16} />
                <span>Book Free Consultation</span>
              </Link>
              <Link href="/contact" className="btn-secondary">
                <Zap size={16} />
                Start Your Project
              </Link>
            </div>

            <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
              No commitment required. Free 30-min call. Results guaranteed or we'll work for free.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
