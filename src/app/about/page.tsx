import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, Heart, Zap, Shield, Star } from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { CtaSection } from '@/components/sections/CtaSection'
import { SITE_NAME, STATS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${SITE_NAME}, a premium web design agency obsessed with helping businesses grow through stunning, high-performance websites.`,
}

const VALUES = [
  { icon: Heart, title: 'People First', description: 'We build real relationships with our clients. Your success is our success — and we take that seriously.', color: '#f472b6' },
  { icon: Zap, title: 'Performance Obsessed', description: "Fast, clean code and optimized design isn't a bonus — it's a baseline. We don't ship anything we're not proud of.", color: '#22d3ee' },
  { icon: Shield, title: 'Honest & Transparent', description: "No hidden fees, no vague deliverables. You always know exactly what you're getting and what it costs.", color: '#a3e635' },
  { icon: Star, title: 'Results Driven', description: 'Pretty websites are nice. Websites that grow your business are better. We optimize for both.', color: '#a78bfa' },
]

const TEAM = [
  { name: 'Alex Rivera', role: 'Founder & Creative Director', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', bio: '10+ years designing for startups and Fortune 500s. Obsessed with the intersection of beauty and performance.' },
  { name: 'Morgan Chen', role: 'Lead Developer', image: 'https://images.unsplash.com/photo-1494790108755-2616b19aef34?w=400&q=80', bio: 'Full-stack engineer with a designer\'s eye. Turns complex ideas into fast, scalable, maintainable code.' },
  { name: 'Jordan Park', role: 'SEO & Growth Strategist', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80', bio: 'Ranked hundreds of local businesses #1 in Google. Combines data science with creative marketing strategy.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ padding: '8rem 0 5rem', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 60% 40% at 50% 30%, rgba(167,139,250,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div className="container-site" style={{ position: 'relative' }}>
          <div style={{ maxWidth: '740px' }}>
            <FadeIn>
              <span className="tag" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>Our Story</span>
              <h1 className="heading-xl" style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
                We don&apos;t just build{' '}
                <span style={{ background: 'linear-gradient(135deg, #a78bfa, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  websites
                </span>
                .<br />We build growth engines.
              </h1>
              <p className="body-lg" style={{ color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '600px' }}>
                {SITE_NAME} was founded on a simple belief: every great business deserves a website that does it justice. Too many talented entrepreneurs are held back by mediocre digital presence. We&apos;re here to change that.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/consultation" className="btn-primary"><span>Work With Us</span><ArrowRight size={16} /></Link>
                <Link href="/portfolio" className="btn-secondary">See Our Work</Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container-site" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 0 }}>
          {STATS.map(({ value, label }, i) => (
            <div key={label} style={{ padding: '2.5rem 2rem', textAlign: 'center', borderRight: i < STATS.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#22d3ee', marginBottom: '0.25rem' }}>{value}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section style={{ padding: '6rem 0', background: 'var(--bg-primary)' }}>
        <div className="container-site" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <FadeIn>
            <div style={{ position: 'relative', height: '400px', borderRadius: '1rem', overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" alt="Nebula Design Studios team collaborating" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(163,230,53,0.1))' }} />
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <span className="tag" style={{ marginBottom: '1rem', display: 'inline-flex' }}>Our Mission</span>
            <h2 className="heading-md" style={{ color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
              Building the web&apos;s most effective small business websites
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '1.25rem' }}>
              We started {SITE_NAME} after watching too many great businesses struggle online with templates that didn&apos;t convert and agencies that over-promised and under-delivered.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '1.75rem' }}>
              Our team brings together elite design, engineering, and marketing talent — united by a single goal: building websites that actually move the needle for your business.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {['No templates — every site is 100% custom', 'SEO built in from day one, not bolted on', 'Performance optimization on every project', 'Ongoing partnership, not a one-time transaction'].map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>
                  <Check size={15} style={{ color: '#a3e635', flexShrink: 0 }} />
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: '5rem 0', background: 'var(--bg-secondary)' }}>
        <div className="container-site">
          <FadeIn style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 className="heading-md" style={{ color: 'var(--text-primary)', marginBottom: '0.75rem' }}>What we stand for</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '480px', margin: '0 auto' }}>These aren&apos;t marketing words — they&apos;re the principles that guide every decision we make.</p>
          </FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {VALUES.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.08}>
                <div className="glass-card" style={{ padding: '2rem' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${v.color}18`, border: `1px solid ${v.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem', color: v.color }}>
                    <v.icon size={22} />
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: '1.0625rem', color: 'var(--text-primary)', marginBottom: '0.625rem' }}>{v.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>{v.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '5rem 0', background: 'var(--bg-primary)' }}>
        <div className="container-site">
          <FadeIn style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 className="heading-md" style={{ color: 'var(--text-primary)', marginBottom: '0.75rem' }}>The team behind your success</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '480px', margin: '0 auto' }}>Small, focused, and deeply invested in your results.</p>
          </FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', maxWidth: '900px', margin: '0 auto' }}>
            {TEAM.map((member, i) => (
              <FadeIn key={member.name} delay={i * 0.1}>
                <div className="glass-card" style={{ padding: '1.75rem', textAlign: 'center' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 1.25rem', border: '2px solid rgba(34,211,238,0.3)' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={member.image} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: '1.0625rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{member.name}</h3>
                  <p style={{ fontSize: '0.8125rem', color: '#22d3ee', marginBottom: '0.75rem' }}>{member.role}</p>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{member.bio}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
