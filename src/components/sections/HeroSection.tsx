'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Star } from 'lucide-react'
import { StarField } from '@/components/animations/StarField'
import { MouseGlow } from '@/components/animations/MouseGlow'
import { STATS } from '@/lib/constants'

export function HeroSection() {
  return (
    <section
      aria-label="Hero"
      style={{
        position: 'relative', minHeight: '100vh',
        display: 'flex', alignItems: 'center',
        overflow: 'hidden',
        background: 'var(--bg-primary)',
        paddingTop: '80px',
      }}
    >
      {/* Grid background */}
      <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.6 }} aria-hidden="true" />

      {/* Nebula glows */}
      <div aria-hidden="true">
        <div style={{
          position: 'absolute', width: '800px', height: '800px',
          borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none',
          top: '-20%', left: '-10%',
          background: 'radial-gradient(circle, rgba(0,212,255,0.12) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', width: '600px', height: '600px',
          borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none',
          top: '10%', right: '-5%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', width: '500px', height: '500px',
          borderRadius: '50%', filter: 'blur(90px)', pointerEvents: 'none',
          bottom: '5%', left: '30%',
          background: 'radial-gradient(circle, rgba(163,230,53,0.08) 0%, transparent 70%)',
        }} />
      </div>

      <StarField />
      <MouseGlow />

      <div className="container-site" style={{ position: 'relative', zIndex: 2, paddingTop: '2rem', paddingBottom: '4rem' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '1.75rem' }}
          >
            <span className="tag">
              <span style={{ display: 'inline-block', width: '7px', height: '7px', borderRadius: '50%', background: '#a3e635', animation: 'pulse-glow 2s infinite' }} />
              Now accepting new projects for 2026
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="heading-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}
          >
            Websites That Work{' '}
            <br />
            <span style={{ position: 'relative', display: 'inline-block' }}>
              <span className="gradient-text" style={{ display: 'inline-block' }}>As Hard As You Do</span>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                style={{
                  position: 'absolute', top: '-16px', right: '-48px',
                  fontSize: '1.5rem', opacity: 0.7,
                }}
                aria-hidden="true"
              >✦</motion.span>
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="body-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '620px', margin: '0 auto 2.5rem' }}
          >
            Get more customers. Book more clients. Land more sales. We build websites that do the heavy lifting for your business — beautifully designed, built to rank, and engineered to convert.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}
          >
            <Link href="/consultation" className="btn-primary">
              <span>Book a Free Consultation</span>
              <ArrowRight size={17} />
            </Link>
            <Link href="/contact" className="btn-secondary">
              <Play size={15} />
              Get Your Website Blueprint
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '4rem', flexWrap: 'wrap' }}
          >
            <div style={{ display: 'flex', gap: '-6px' }}>
              {[
                { initials: 'SC', bg: 'rgba(0,212,255,0.25)' },
                { initials: 'MR', bg: 'rgba(163,230,53,0.25)' },
                { initials: 'JP', bg: 'rgba(139,92,246,0.25)' },
                { initials: 'DK', bg: 'rgba(0,212,255,0.2)' },
              ].map(({ initials, bg }, i) => (
                <div key={i} style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  border: '2px solid var(--bg-primary)',
                  marginLeft: i > 0 ? '-8px' : 0,
                  background: bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.6rem', fontWeight: 700, color: '#f0f4ff',
                }}>
                  {initials}
                </div>
              ))}
            </div>
            <div>
              <div style={{ display: 'flex', gap: '2px', marginBottom: '2px' }}>
                {[1,2,3,4,5].map(i => <Star key={i} size={13} fill="#f59e0b" color="#f59e0b" />)}
              </div>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>5.0</strong> from 47+ happy clients
              </p>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.5px',
              borderRadius: '1rem',
              overflow: 'hidden',
              border: '1px solid var(--border-color)',
              background: 'var(--border-color)',
            }}
          >
            {STATS.map(({ value, label }) => (
              <div key={label} className="glass-card" style={{
                padding: '1.5rem 1rem', textAlign: 'center', borderRadius: 0, border: 'none',
              }}>
                <div style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: '#22d3ee', marginBottom: '0.25rem' }}>{value}</div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div aria-hidden="true" style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '120px',
        background: 'linear-gradient(to bottom, transparent, var(--bg-primary))',
        pointerEvents: 'none',
      }} />
    </section>
  )
}
