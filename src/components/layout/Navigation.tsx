'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { NAV_LINKS, SITE_NAME } from '@/lib/constants'

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  return (
    <>
      <header
        role="banner"
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          transition: 'all 0.35s ease',
          background: scrolled ? 'var(--nav-bg)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border-color)' : '1px solid transparent',
        }}
      >
        <nav className="container-site" style={{ display: 'flex', alignItems: 'center', height: '72px', gap: '2rem' }} aria-label="Main navigation">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" style={{ flexShrink: 0, textDecoration: 'none' }}>
            <div style={{
              width: '34px', height: '34px', borderRadius: '8px', flexShrink: 0,
              background: 'linear-gradient(135deg, #00d4ff, #a3e635)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 900, fontSize: '1rem', color: '#03041a',
            }}>✦</div>
            <span style={{ fontWeight: 800, fontSize: '1.125rem', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              {SITE_NAME}
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center" style={{ gap: '2rem', marginLeft: 'auto' }}>
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                style={{
                  fontSize: '0.9375rem',
                  fontWeight: 500,
                  color: pathname === href ? '#22d3ee' : 'var(--text-secondary)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  position: 'relative',
                }}
                onMouseEnter={(e) => { if (pathname !== href) (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)' }}
                onMouseLeave={(e) => { if (pathname !== href) (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)' }}
              >
                {label}
                {pathname === href && (
                  <span style={{
                    position: 'absolute', bottom: '-4px', left: 0, right: 0,
                    height: '2px', borderRadius: '9999px',
                    background: 'linear-gradient(90deg, #00d4ff, #a3e635)',
                  }} />
                )}
              </Link>
            ))}
          </div>

          {/* CTA + Theme */}
          <div className="hidden md:flex items-center" style={{ gap: '0.75rem', marginLeft: '1.5rem' }}>
            <ThemeToggle />
            <Link href="/consultation" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.875rem' }}>
              <span>Book Free Call</span>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <div className="flex md:hidden items-center" style={{ gap: '0.75rem', marginLeft: 'auto' }}>
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              style={{
                width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                borderRadius: '8px', cursor: 'pointer', color: 'var(--text-primary)',
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed', top: '72px', left: 0, right: 0, zIndex: 49,
              background: 'var(--nav-bg)', backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              borderBottom: '1px solid var(--border-color)',
              padding: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '480px', margin: '0 auto' }}>
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  style={{
                    fontSize: '1.125rem', fontWeight: 600,
                    color: pathname === href ? '#22d3ee' : 'var(--text-primary)',
                    textDecoration: 'none', padding: '0.5rem 0',
                    borderBottom: '1px solid var(--border-color)',
                  }}
                >
                  {label}
                </Link>
              ))}
              <Link href="/consultation" className="btn-primary" style={{ marginTop: '0.5rem', textAlign: 'center', justifyContent: 'center' }}>
                <span>Book Free Consultation</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
