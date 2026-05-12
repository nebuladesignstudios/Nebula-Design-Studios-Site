import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { CtaSection } from '@/components/sections/CtaSection'
import { PORTFOLIO_PROJECTS, SITE_NAME } from '@/lib/constants'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((p) => ({ slug: p.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = PORTFOLIO_PROJECTS.find((p) => p.id === slug)
  if (!project) return { title: 'Project Not Found' }
  return {
    title: `${project.title} — Case Study`,
    description: `${project.description} See the full case study and results on ${SITE_NAME}.`,
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const project = PORTFOLIO_PROJECTS.find((p) => p.id === slug)
  if (!project) notFound()

  const idx = PORTFOLIO_PROJECTS.indexOf(project)
  const prev = PORTFOLIO_PROJECTS[idx - 1]
  const next = PORTFOLIO_PROJECTS[idx + 1]

  return (
    <>
      {/* Hero image */}
      <section style={{ paddingTop: '72px', position: 'relative', background: 'var(--bg-primary)' }}>
        <div style={{ position: 'relative', height: 'clamp(300px, 45vw, 560px)', overflow: 'hidden' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(3,4,26,0.3) 0%, rgba(3,4,26,0.85) 100%)' }} />
          <div className="container-site" style={{ position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)', width: '100%' }}>
            <Link href="/portfolio" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', textDecoration: 'none', marginBottom: '1rem' }}>
              <ArrowLeft size={14} /> Back to Portfolio
            </Link>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
              {project.tags.map((tag) => (
                <span key={tag} style={{ fontSize: '0.75rem', fontWeight: 600, padding: '3px 12px', borderRadius: '9999px', background: 'rgba(34,211,238,0.2)', color: '#67e8f9', border: '1px solid rgba(34,211,238,0.3)' }}>{tag}</span>
              ))}
            </div>
            <h1 className="heading-lg" style={{ color: '#fff', marginBottom: '0.5rem' }}>{project.title}</h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.0625rem', maxWidth: '600px' }}>{project.description}</p>
          </div>
        </div>
      </section>

      {/* Metrics bar */}
      <section style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container-site" style={{ display: 'flex', gap: 0, overflow: 'hidden', borderLeft: '1px solid var(--border-color)' }}>
          {project.metrics.map((m) => (
            <div key={m} style={{ flex: 1, padding: '1.75rem 1.5rem', textAlign: 'center', borderRight: '1px solid var(--border-color)', minWidth: '120px' }}>
              <div style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)', fontWeight: 800, color: '#22d3ee', marginBottom: '0.25rem' }}>{m}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Case study body */}
      <section style={{ padding: '5rem 0', background: 'var(--bg-primary)' }}>
        <div className="container-site" style={{ maxWidth: '860px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem' }}>

            <FadeIn>
              <div>
                <h2 className="heading-sm" style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>The Challenge</h2>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '1.5rem' }}>
                  {project.title} came to us with a website that wasn&apos;t converting. Despite great service, their digital presence wasn&apos;t reflecting the quality of their work or attracting the right clients.
                </p>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.75 }}>
                  They needed a complete digital overhaul — one that would build trust, rank on Google, and turn website visitors into leads and paying clients.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div>
                <h2 className="heading-sm" style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Our Approach</h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    'Deep competitive & audience research',
                    'Custom design system aligned with brand',
                    'Conversion-focused UX architecture',
                    'Technical SEO implementation',
                    'Performance optimization (95+ Lighthouse)',
                    'Analytics & tracking setup',
                  ].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>
                      <Check size={15} style={{ color: '#a3e635', flexShrink: 0, marginTop: '2px' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.15} style={{ marginTop: '3.5rem' }}>
            <div className="glass-card" style={{ padding: '2rem', border: '1px solid rgba(34,211,238,0.2)' }}>
              <h2 className="heading-sm" style={{ color: 'var(--text-primary)', marginBottom: '1.25rem' }}>The Results</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '1.5rem' }}>
                Within 90 days of launch, {project.title} saw dramatic improvements across every key metric. The new website delivered measurable ROI from day one — proving that a strategic, well-executed web presence is one of the highest-return investments a business can make.
              </p>
              <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                {project.metrics.map((m) => (
                  <div key={m}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#22d3ee' }}>{m}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Next/Prev nav */}
      <section style={{ padding: '3rem 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container-site" style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          {prev ? (
            <Link href={prev.href} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', textDecoration: 'none' }}>
              <ArrowLeft size={15} /> {prev.title}
            </Link>
          ) : <div />}
          {next ? (
            <Link href={next.href} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', textDecoration: 'none' }}>
              {next.title} <ArrowRight size={15} />
            </Link>
          ) : <div />}
        </div>
      </section>

      <CtaSection />
    </>
  )
}
