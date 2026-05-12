import { FadeIn } from '@/components/animations/FadeIn'

const STEPS = [
  {
    number: '01',
    title: 'Discovery Call',
    description: 'We learn everything about your business, goals, audience, and competition in a free 30-minute strategy session.',
    color: '#22d3ee',
  },
  {
    number: '02',
    title: 'Design & Build',
    description: 'We craft your custom design and develop a high-performance site using modern tools and conversion-focused architecture.',
    color: '#a3e635',
  },
  {
    number: '03',
    title: 'Review & Refine',
    description: 'You review every detail. We revise until you love it — no timelines cut short, no nickel-and-diming.',
    color: '#a78bfa',
  },
  {
    number: '04',
    title: 'Launch & Grow',
    description: 'We deploy your site, set up analytics and SEO, and stay with you post-launch to ensure your success.',
    color: '#f472b6',
  },
]

export function ProcessSection() {
  return (
    <section
      aria-labelledby="process-heading"
      style={{ padding: '6rem 0', background: 'var(--bg-primary)', position: 'relative' }}
    >
      <div className="container-site">
        <FadeIn style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="tag" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>How It Works</span>
          <h2 id="process-heading" className="heading-lg" style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>
            Simple{' '}
            <span style={{ background: 'linear-gradient(135deg, #a78bfa, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              4-step process
            </span>
          </h2>
          <p className="body-lg" style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto' }}>
            From first call to live site — we make it smooth, collaborative, and stress-free.
          </p>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {STEPS.map((step, i) => (
            <FadeIn key={step.number} delay={i * 0.1}>
              <div className="glass-card" style={{ padding: '2rem', height: '100%', position: 'relative', overflow: 'hidden' }}>
                {/* Number bg */}
                <div aria-hidden="true" style={{
                  position: 'absolute', top: '-10px', right: '-10px',
                  fontSize: '5rem', fontWeight: 900, opacity: 0.06,
                  color: step.color, lineHeight: 1, pointerEvents: 'none',
                  userSelect: 'none',
                }}>
                  {step.number}
                </div>

                <div style={{
                  width: '44px', height: '44px', borderRadius: '50%',
                  background: `${step.color}20`,
                  border: `1.5px solid ${step.color}50`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 800, fontSize: '0.875rem', color: step.color,
                  marginBottom: '1.25rem',
                }}>
                  {step.number}
                </div>

                <h3 style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--text-primary)', marginBottom: '0.625rem' }}>{step.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{step.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
