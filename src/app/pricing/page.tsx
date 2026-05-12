'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, ArrowRight, Star, Shield, Zap, Calendar, Plus } from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { PACKAGES, MONTHLY_SUBSCRIPTION, CARE_PLANS, ADDONS } from '@/lib/constants'

export default function PricingPage() {
  const [billingType, setBillingType] = useState<'one-time' | 'monthly'>('one-time')

  return (
    <>
      {/* Hero */}
      <section style={{ padding: '8rem 0 5rem', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 70% 50% at 50% 30%, rgba(0,212,255,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div className="container-site" style={{ textAlign: 'center', position: 'relative' }}>
          <FadeIn>
            <span className="tag" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>Clear, Honest Pricing</span>
            <h1 className="heading-xl" style={{ color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
              Two ways to get{' '}
              <br />
              <span style={{ background: 'linear-gradient(135deg, #00d4ff, #a3e635)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                your website built
              </span>
            </h1>
            <p className="body-lg" style={{ color: 'var(--text-muted)', maxWidth: '560px', margin: '0 auto 2rem' }}>
              Own it outright with a one-time payment, or get everything included for a flat monthly rate. Either way, no hidden fees and no surprises.
            </p>

            {/* Toggle */}
            <div style={{ display: 'inline-flex', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '9999px', padding: '4px', marginBottom: '1rem' }}>
              {([
                { key: 'one-time', label: 'Upfront Payment' },
                { key: 'monthly', label: 'Monthly Plan' },
              ] as const).map(({ key, label }) => (
                <button key={key} onClick={() => setBillingType(key)} style={{
                  padding: '8px 22px', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 600,
                  cursor: 'pointer', transition: 'all 0.2s ease', border: 'none',
                  background: billingType === key ? 'linear-gradient(135deg, #00d4ff, #22d3ee)' : 'transparent',
                  color: billingType === key ? '#03041a' : 'var(--text-muted)',
                }}>
                  {label}
                </button>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Upfront Packages */}
      <AnimatePresence mode="wait">
        {billingType === 'one-time' && (
          <motion.div key="one-time" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
            <section style={{ padding: '2rem 0 5rem', background: 'var(--bg-primary)' }}>
              <div className="container-site">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
                  {PACKAGES.map((pkg, i) => (
                    <FadeIn key={pkg.id} delay={i * 0.1}>
                      <motion.div
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="glass-card"
                        style={{
                          padding: '2.25rem',
                          position: 'relative',
                          border: pkg.popular ? '1px solid rgba(34,211,238,0.5)' : '1px solid var(--border-color)',
                          boxShadow: pkg.popular ? '0 0 50px rgba(34,211,238,0.1)' : undefined,
                        }}
                      >
                        {pkg.popular && (
                          <div style={{
                            position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                            background: 'linear-gradient(135deg, #00d4ff, #a3e635)',
                            color: '#03041a', fontWeight: 700, fontSize: '0.75rem',
                            padding: '4px 18px', borderRadius: '9999px',
                            display: 'flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap',
                          }}>
                            <Star size={11} fill="#03041a" /> Most Popular
                          </div>
                        )}

                        <div style={{ marginBottom: '1.75rem' }}>
                          <p style={{ fontSize: '0.875rem', fontWeight: 700, color: '#22d3ee', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>{pkg.name}</p>
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.375rem', marginBottom: '0.25rem' }}>
                            <span style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, color: 'var(--text-primary)' }}>
                              ${Math.floor(pkg.price / 100)}
                            </span>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>one-time</span>
                          </div>
                          <p style={{ fontSize: '0.8125rem', color: '#a3e635', fontWeight: 600, marginBottom: '0.75rem' }}>Hosting included</p>
                          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{pkg.description}</p>
                        </div>

                        <div style={{ marginBottom: '1.75rem' }}>
                          <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: '0.875rem' }}>What&apos;s included</p>
                          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                            {pkg.features.map((f) => (
                              <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                <Check size={15} style={{ color: '#a3e635', flexShrink: 0, marginTop: '1px' }} />{f}
                              </li>
                            ))}
                          </ul>

                          {pkg.notIncluded.length > 0 && (
                            <>
                              <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: '0.625rem' }}>Not included</p>
                              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {pkg.notIncluded.map((f) => (
                                  <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                    <X size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />{f}
                                  </li>
                                ))}
                              </ul>
                            </>
                          )}
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <Link href={`/consultation?package=${pkg.id}`} className={pkg.popular ? 'btn-primary' : 'btn-secondary'} style={{ justifyContent: 'center', textAlign: 'center' }}>
                            <span>{pkg.cta}</span>
                            <ArrowRight size={15} />
                          </Link>
                          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem' }}>
                            <Calendar size={12} /> Free strategy call included
                          </p>
                        </div>
                      </motion.div>
                    </FadeIn>
                  ))}
                </div>

                {/* Add-ons */}
                <FadeIn delay={0.3} style={{ marginTop: '4rem' }}>
                  <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2 className="heading-sm" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Add-ons</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem' }}>Extend any package with what you need.</p>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                    {ADDONS.map((addon) => (
                      <div key={addon.id} className="glass-card" style={{ padding: '1.25rem 1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(163,230,53,0.12)', border: '1px solid rgba(163,230,53,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Plus size={14} style={{ color: '#a3e635' }} />
                        </div>
                        <div>
                          <p style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-primary)', marginBottom: '0.125rem' }}>{addon.name}</p>
                          <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '0.375rem' }}>{addon.description}</p>
                          <p style={{ fontSize: '0.875rem', fontWeight: 700, color: '#a3e635' }}>+${Math.floor(addon.price / 100)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </FadeIn>

                {/* Care Plans */}
                <FadeIn delay={0.35} style={{ marginTop: '4rem' }}>
                  <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2 className="heading-sm" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Care Plan Add-ons</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem' }}>Keep your site healthy, updated, and growing after launch.</p>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', maxWidth: '760px', margin: '0 auto' }}>
                    {CARE_PLANS.map((plan, i) => (
                      <FadeIn key={plan.id} delay={i * 0.1}>
                        <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="glass-card" style={{ padding: '2rem' }}>
                          <p style={{ fontSize: '0.875rem', fontWeight: 700, color: '#a78bfa', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>{plan.name}</p>
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.375rem', marginBottom: '0.875rem' }}>
                            <span style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>${Math.floor(plan.price / 100)}</span>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>/month</span>
                          </div>
                          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.5rem' }}>{plan.description}</p>
                          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                            {plan.features.map((f) => (
                              <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                <Check size={15} style={{ color: '#a3e635', flexShrink: 0, marginTop: '1px' }} />{f}
                              </li>
                            ))}
                          </ul>
                          <Link href={`/consultation?plan=${plan.id}`} className="btn-secondary" style={{ justifyContent: 'center', display: 'flex' }}>
                            Add to my project <ArrowRight size={15} />
                          </Link>
                        </motion.div>
                      </FadeIn>
                    ))}
                  </div>
                </FadeIn>

                {/* Custom note */}
                <FadeIn delay={0.4} style={{ textAlign: 'center', marginTop: '3rem' }}>
                  <div className="glass-card" style={{ padding: '1.75rem 2rem', display: 'inline-block', maxWidth: '560px' }}>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
                      <strong style={{ color: 'var(--text-primary)' }}>Need something custom?</strong> Every business is unique. We&apos;re happy to create a tailored proposal for your specific goals.{' '}
                      <Link href="/contact" style={{ color: '#22d3ee', textDecoration: 'none' }}>Let&apos;s talk →</Link>
                    </p>
                  </div>
                </FadeIn>
              </div>
            </section>
          </motion.div>
        )}

        {/* Monthly All-Inclusive */}
        {billingType === 'monthly' && (
          <motion.div key="monthly" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
            <section style={{ padding: '2rem 0 6rem', background: 'var(--bg-primary)' }}>
              <div className="container-site">
                <div style={{ maxWidth: '680px', margin: '0 auto' }}>
                  <FadeIn>
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="glass-card"
                      style={{
                        padding: '2.75rem',
                        border: '1px solid rgba(34,211,238,0.45)',
                        boxShadow: '0 0 60px rgba(34,211,238,0.08)',
                        position: 'relative',
                        textAlign: 'center',
                      }}
                    >
                      <div style={{
                        position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                        background: 'linear-gradient(135deg, #00d4ff, #a3e635)',
                        color: '#03041a', fontWeight: 700, fontSize: '0.75rem',
                        padding: '4px 18px', borderRadius: '9999px',
                        whiteSpace: 'nowrap',
                      }}>
                        Everything Included
                      </div>

                      <p style={{ fontSize: '0.875rem', fontWeight: 700, color: '#22d3ee', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
                        {MONTHLY_SUBSCRIPTION.name}
                      </p>

                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.375rem', justifyContent: 'center', marginBottom: '0.5rem' }}>
                        <span style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 800, color: 'var(--text-primary)' }}>
                          ${Math.floor(MONTHLY_SUBSCRIPTION.price / 100)}
                        </span>
                        <span style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>/month</span>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>No setup fees. Cancel anytime.</p>

                      <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '2.5rem', maxWidth: '480px', margin: '0 auto 2.5rem' }}>
                        {MONTHLY_SUBSCRIPTION.description}
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginBottom: '2.5rem', textAlign: 'left' }}>
                        {MONTHLY_SUBSCRIPTION.features.map((f) => (
                          <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                            <Check size={15} style={{ color: '#a3e635', flexShrink: 0, marginTop: '2px' }} />{f}
                          </div>
                        ))}
                      </div>

                      <Link href="/consultation?package=monthly" className="btn-primary" style={{ justifyContent: 'center', display: 'inline-flex', minWidth: '240px' }}>
                        <span>{MONTHLY_SUBSCRIPTION.cta}</span>
                        <ArrowRight size={15} />
                      </Link>
                      <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '0.875rem' }}>
                        Free strategy call included. We&apos;ll confirm the right fit before you commit.
                      </p>
                    </motion.div>
                  </FadeIn>

                  {/* Comparison note */}
                  <FadeIn delay={0.15} style={{ marginTop: '2.5rem' }}>
                    <div className="glass-card" style={{ padding: '1.75rem 2rem' }}>
                      <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Upfront vs. Monthly — which is right for you?</h3>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div>
                          <p style={{ fontWeight: 700, fontSize: '0.875rem', color: '#22d3ee', marginBottom: '0.5rem' }}>Upfront works best if you:</p>
                          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                            {['Want to own your website outright', 'Have budget available now', 'Have an in-house team to manage updates'].map(item => (
                              <li key={item} style={{ fontSize: '0.8375rem', color: 'var(--text-muted)', display: 'flex', gap: '0.375rem' }}>
                                <Check size={13} style={{ color: '#a3e635', flexShrink: 0, marginTop: '2px' }} />{item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p style={{ fontWeight: 700, fontSize: '0.875rem', color: '#a3e635', marginBottom: '0.5rem' }}>Monthly works best if you:</p>
                          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                            {['Want no large upfront cost', 'Need ongoing updates and support', 'Want a long-term web partner'].map(item => (
                              <li key={item} style={{ fontSize: '0.8375rem', color: 'var(--text-muted)', display: 'flex', gap: '0.375rem' }}>
                                <Check size={13} style={{ color: '#a3e635', flexShrink: 0, marginTop: '2px' }} />{item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                </div>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trust badges */}
      <section style={{ padding: '4rem 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container-site">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            {[
              { icon: Shield, title: 'Satisfaction Guarantee', text: "If you're not happy, we work until you are." },
              { icon: Zap, title: 'Fast Delivery', text: 'Starter sites in 48 hours. Premium in 2–4 weeks.' },
              { icon: Star, title: '5-Star Rated', text: '47+ reviews averaging 5.0 stars.' },
              { icon: Calendar, title: 'Free Strategy Call', text: 'Every package starts with a free consultation.' },
            ].map(({ icon: Icon, title, text }) => (
              <FadeIn key={title}>
                <div>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: '#22d3ee' }}>
                    <Icon size={20} />
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--text-primary)', marginBottom: '0.375rem' }}>{title}</h3>
                  <p style={{ fontSize: '0.8375rem', color: 'var(--text-muted)' }}>{text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
