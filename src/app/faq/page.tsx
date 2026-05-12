'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { FAQ_ITEMS } from '@/lib/constants'

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <>
      <section style={{ padding: '8rem 0 4rem', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 40% at 50% 30%, rgba(163,230,53,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="container-site" style={{ textAlign: 'center', position: 'relative' }}>
          <FadeIn>
            <span className="tag" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>Frequently Asked Questions</span>
            <h1 className="heading-xl" style={{ color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
              Got questions?{' '}
              <span style={{ background: 'linear-gradient(135deg, #a3e635, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                We&apos;ve got answers.
              </span>
            </h1>
            <p className="body-lg" style={{ color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto' }}>
              Everything you need to know about working with us. Can&apos;t find what you&apos;re looking for? Reach out — we&apos;re happy to help.
            </p>
          </FadeIn>
        </div>
      </section>

      <section style={{ padding: '2rem 0 6rem', background: 'var(--bg-primary)' }}>
        <div className="container-site" style={{ maxWidth: '760px', margin: '0 auto' }}>
          <dl>
            {FAQ_ITEMS.map((item, i) => (
              <FadeIn key={i} delay={i * 0.04}>
                <div className="glass-card" style={{ marginBottom: '0.75rem', overflow: 'hidden', border: open === i ? '1px solid rgba(34,211,238,0.3)' : '1px solid var(--border-color)' }}>
                  <dt>
                    <button
                      onClick={() => setOpen(open === i ? null : i)}
                      aria-expanded={open === i}
                      style={{
                        width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '1.375rem 1.5rem', background: 'transparent', border: 'none',
                        cursor: 'pointer', textAlign: 'left', gap: '1rem',
                      }}
                    >
                      <span style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--text-primary)', flex: 1 }}>{item.question}</span>
                      <span style={{ flexShrink: 0, color: open === i ? '#22d3ee' : 'var(--text-muted)', transition: 'color 0.2s' }}>
                        {open === i ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>
                  </dt>
                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.dd
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden', margin: 0 }}
                      >
                        <p style={{ padding: '0 1.5rem 1.375rem', color: 'var(--text-muted)', lineHeight: 1.75, fontSize: '0.9375rem' }}>
                          {item.answer}
                        </p>
                      </motion.dd>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            ))}
          </dl>

          <FadeIn delay={0.2} style={{ textAlign: 'center', marginTop: '3rem' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Still have questions? We&apos;re just a message away.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/consultation" className="btn-primary"><span>Book Free Call</span><ArrowRight size={15} /></Link>
              <Link href="/contact" className="btn-secondary">Send a Message</Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
