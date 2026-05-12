'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, ArrowRight, Check, AlertCircle } from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { CONTACT_EMAIL } from '@/lib/constants'

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().optional(),
  businessName: z.string().optional(),
  projectType: z.string().min(1, 'Please select a project type'),
  budget: z.string().min(1, 'Please select a budget range'),
  message: z.string().min(20, 'Please tell us a bit more (min 20 characters)'),
})

type FormData = z.infer<typeof schema>

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) { setStatus('success'); reset() }
      else setStatus('error')
    } catch { setStatus('error') }
  }

  const inputStyle = {
    width: '100%', padding: '12px 16px',
    background: 'var(--bg-card)', border: '1px solid var(--border-color)',
    borderRadius: '10px', color: 'var(--text-primary)', fontSize: '0.9375rem',
    outline: 'none', transition: 'border-color 0.2s ease',
    fontFamily: 'inherit',
  }

  const labelStyle = { display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }
  const errorStyle = { fontSize: '0.8125rem', color: '#f87171', marginTop: '0.375rem', display: 'flex', alignItems: 'center', gap: '4px' }

  return (
    <>
      <section style={{ padding: '8rem 0 3rem', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 40% at 50% 30%, rgba(34,211,238,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="container-site" style={{ textAlign: 'center', position: 'relative' }}>
          <FadeIn>
            <span className="tag" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>Get In Touch</span>
            <h1 className="heading-xl" style={{ color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
              Let&apos;s build something{' '}
              <span style={{ background: 'linear-gradient(135deg, #00d4ff, #a3e635)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>great</span>
            </h1>
            <p className="body-lg" style={{ color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto' }}>
              Tell us about your project. We respond to every inquiry within 24 hours.
            </p>
          </FadeIn>
        </div>
      </section>

      <section style={{ padding: '3rem 0 6rem', background: 'var(--bg-primary)' }}>
        <div className="container-site" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>

          {/* Contact info */}
          <FadeIn>
            <div>
              <h2 className="heading-sm" style={{ color: 'var(--text-primary)', marginBottom: '1.25rem' }}>We&apos;d love to hear from you</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '2rem' }}>
                Whether you&apos;re ready to start a project, have questions about our services, or just want to explore what&apos;s possible — we&apos;re here to help.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
                <a href={`mailto:${CONTACT_EMAIL}`} style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', color: 'var(--text-secondary)', textDecoration: 'none' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#22d3ee' }}>
                    <Mail size={18} />
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)', marginBottom: '1px' }}>Email</p>
                    <p style={{ fontSize: '0.875rem' }}>{CONTACT_EMAIL}</p>
                  </div>
                </a>
              </div>

              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <p style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>⚡ Fast response guaranteed</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>We respond to every message within 24 hours, usually much faster. You can also <a href="/consultation" style={{ color: '#22d3ee' }}>book a call</a> to talk directly with our team.</p>
              </div>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={0.1}>
            {status === 'success' ? (
              <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', border: '1px solid rgba(163,230,53,0.3)' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(163,230,53,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', color: '#a3e635' }}>
                  <Check size={28} />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>Message sent!</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.65 }}>Thanks for reaching out. We&apos;ll be in touch within 24 hours. Keep an eye on your inbox!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="glass-card" style={{ padding: '2.25rem' }} noValidate>
                <h2 style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--text-primary)', marginBottom: '1.75rem' }}>Tell us about your project</h2>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label htmlFor="name" style={labelStyle}>Your Name *</label>
                    <input id="name" {...register('name')} placeholder="Jane Smith" style={{ ...inputStyle, borderColor: errors.name ? '#f87171' : undefined }} />
                    {errors.name && <p style={errorStyle}><AlertCircle size={12} />{errors.name.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" style={labelStyle}>Email Address *</label>
                    <input id="email" type="email" {...register('email')} placeholder="jane@company.com" style={{ ...inputStyle, borderColor: errors.email ? '#f87171' : undefined }} />
                    {errors.email && <p style={errorStyle}><AlertCircle size={12} />{errors.email.message}</p>}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label htmlFor="phone" style={labelStyle}>Phone (optional)</label>
                    <input id="phone" {...register('phone')} placeholder="+1 (555) 000-0000" style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="businessName" style={labelStyle}>Business Name</label>
                    <input id="businessName" {...register('businessName')} placeholder="Acme Corp" style={inputStyle} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label htmlFor="projectType" style={labelStyle}>Project Type *</label>
                    <select id="projectType" {...register('projectType')} style={{ ...inputStyle, cursor: 'pointer', borderColor: errors.projectType ? '#f87171' : undefined }}>
                      <option value="">Select type...</option>
                      <option value="business">Business Website</option>
                      <option value="ecommerce">E-Commerce Store</option>
                      <option value="restaurant">Restaurant Website</option>
                      <option value="health">Health & Wellness</option>
                      <option value="law">Law Firm Website</option>
                      <option value="landing">Landing Page</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.projectType && <p style={errorStyle}><AlertCircle size={12} />{errors.projectType.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="budget" style={labelStyle}>Budget Range *</label>
                    <select id="budget" {...register('budget')} style={{ ...inputStyle, cursor: 'pointer', borderColor: errors.budget ? '#f87171' : undefined }}>
                      <option value="">Select budget...</option>
                      <option value="starter">$299 – $599 (Starter)</option>
                      <option value="growth">$599 – $999 (Growth)</option>
                      <option value="premium">$999+ (Premium)</option>
                      <option value="unsure">Not sure yet</option>
                    </select>
                    {errors.budget && <p style={errorStyle}><AlertCircle size={12} />{errors.budget.message}</p>}
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="message" style={labelStyle}>Tell us about your project *</label>
                  <textarea id="message" {...register('message')} rows={5} placeholder="Describe your business, what you need, and any specific goals or requirements..." style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6, borderColor: errors.message ? '#f87171' : undefined }} />
                  {errors.message && <p style={errorStyle}><AlertCircle size={12} />{errors.message.message}</p>}
                </div>

                {status === 'error' && (
                  <div style={{ padding: '12px 16px', background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)', borderRadius: '8px', marginBottom: '1.25rem', color: '#f87171', fontSize: '0.875rem' }}>
                    Something went wrong. Please try again or email us directly.
                  </div>
                )}

                <button type="submit" className="btn-primary" disabled={status === 'loading'} style={{ width: '100%', justifyContent: 'center', opacity: status === 'loading' ? 0.7 : 1 }}>
                  <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </FadeIn>
        </div>
      </section>
    </>
  )
}
