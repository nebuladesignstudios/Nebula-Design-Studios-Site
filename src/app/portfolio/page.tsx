'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { CtaSection } from '@/components/sections/CtaSection'
import { PORTFOLIO_PROJECTS } from '@/lib/constants'

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'business', label: 'Business' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'restaurant', label: 'Restaurant' },
  { id: 'health', label: 'Health & Wellness' },
  { id: 'law', label: 'Law Firm' },
  { id: 'landing', label: 'Landing Pages' },
]

export default function PortfolioPage() {
  const [active, setActive] = useState('all')

  const filtered = active === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter((p) => p.category === active)

  return (
    <>
      {/* Hero */}
      <section style={{ padding: '8rem 0 5rem', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 60% 40% at 50% 30%, rgba(163,230,53,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div className="container-site" style={{ textAlign: 'center', position: 'relative' }}>
          <FadeIn>
            <span className="tag" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>Our Work</span>
            <h1 className="heading-xl" style={{ color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
              Real results for{' '}
              <span style={{ background: 'linear-gradient(135deg, #a3e635, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                real businesses
              </span>
            </h1>
            <p className="body-lg" style={{ color: 'var(--text-muted)', maxWidth: '560px', margin: '0 auto' }}>
              Every project tells a story of growth. Browse our case studies and see what&apos;s possible for your business.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filter + Grid */}
      <section style={{ padding: '3rem 0 6rem', background: 'var(--bg-primary)' }}>
        <div className="container-site">

          {/* Filter tabs */}
          <FadeIn style={{ display: 'flex', gap: '0.625rem', flexWrap: 'wrap', marginBottom: '3rem', justifyContent: 'center' }}>
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={`filter-btn${active === f.id ? ' active' : ''}`}
              >
                {f.label}
              </button>
            ))}
          </FadeIn>

          {/* Featured projects (first 3) */}
          {active === 'all' && (
            <div style={{ marginBottom: '3rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
                {PORTFOLIO_PROJECTS.filter((p) => p.featured).map((project, i) => (
                  <FadeIn key={project.id} delay={i * 0.1}>
                    <Link href={project.href} style={{ textDecoration: 'none', display: 'block' }}>
                      <motion.article
                        whileHover={{ y: -6 }}
                        transition={{ duration: 0.25 }}
                        className="glass-card"
                        style={{ overflow: 'hidden', cursor: 'pointer', border: '1px solid rgba(34,211,238,0.2)' }}
                      >
                        <div style={{ position: 'relative', height: '260px', overflow: 'hidden' }}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={project.image} alt={project.title} loading="lazy"
                            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                          />
                          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 50%, rgba(3,4,26,0.9) 100%)' }} />
                          <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
                            <span style={{ background: 'linear-gradient(135deg, #00d4ff, #a3e635)', color: '#03041a', fontWeight: 700, fontSize: '0.7rem', padding: '3px 10px', borderRadius: '9999px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                              Featured
                            </span>
                          </div>
                          <div style={{ position: 'absolute', top: '12px', right: '12px', width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(3,4,26,0.6)', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                            <ArrowUpRight size={15} />
                          </div>
                        </div>
                        <div style={{ padding: '1.5rem' }}>
                          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                            {project.tags.map((tag) => (
                              <span key={tag} style={{ fontSize: '0.7rem', fontWeight: 600, padding: '3px 10px', borderRadius: '9999px', background: 'var(--bg-secondary)', color: 'var(--text-muted)', border: '1px solid var(--border-color)' }}>{tag}</span>
                            ))}
                          </div>
                          <h2 style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{project.title}</h2>
                          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.25rem', lineHeight: 1.5 }}>{project.description}</p>
                          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            {project.metrics.map((m) => (
                              <span key={m} style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#22d3ee' }}>{m}</span>
                            ))}
                          </div>
                        </div>
                      </motion.article>
                    </Link>
                  </FadeIn>
                ))}
              </div>
            </div>
          )}

          {/* All/filtered projects */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}
            >
              {(active === 'all' ? PORTFOLIO_PROJECTS.filter((p) => !p.featured) : filtered).map((project, i) => (
                <Link key={project.id} href={project.href} style={{ textDecoration: 'none' }}>
                  <motion.article
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -4 }}
                    className="glass-card"
                    style={{ overflow: 'hidden', cursor: 'pointer', height: '100%' }}
                  >
                    <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={project.image} alt={project.title} loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                      />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(3,4,26,0.85) 100%)' }} />
                    </div>
                    <div style={{ padding: '1.25rem' }}>
                      <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.375rem' }}>{project.title}</h3>
                      <p style={{ fontSize: '0.8375rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.5 }}>{project.description}</p>
                      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                        {project.metrics.map((m) => (
                          <span key={m} style={{ fontSize: '0.75rem', fontWeight: 700, color: '#a3e635' }}>{m}</span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
              No projects in this category yet. <Link href="/contact" style={{ color: '#22d3ee' }}>Be the first!</Link>
            </div>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  )
}
