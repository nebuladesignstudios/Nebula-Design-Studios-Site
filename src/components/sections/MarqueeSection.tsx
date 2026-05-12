import { MARQUEE_ITEMS } from '@/lib/constants'

function MarqueeTrack({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items]
  return (
    <div style={{ overflow: 'hidden', maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)' }}>
      <div className={reverse ? 'animate-marquee-reverse' : 'animate-marquee'} aria-hidden="true">
        {doubled.map((item, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', paddingRight: '2.5rem', whiteSpace: 'nowrap' }}>
            <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: i % 3 === 0 ? '#22d3ee' : i % 3 === 1 ? '#a3e635' : '#a78bfa', flexShrink: 0 }} />
            <span style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.01em' }}>{item}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function MarqueeSection() {
  return (
    <section
      aria-label="Services we offer"
      style={{
        paddingTop: '1px',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
        background: 'var(--bg-secondary)',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <div style={{ padding: '1.25rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <MarqueeTrack items={MARQUEE_ITEMS} />
        <MarqueeTrack items={[...MARQUEE_ITEMS].reverse()} reverse />
      </div>
    </section>
  )
}
