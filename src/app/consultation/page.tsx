'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Calendar, Clock, Check, ArrowRight, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { TIME_SLOTS } from '@/lib/constants'
import { format, addDays, startOfDay, isSameDay, isBefore, getDay } from 'date-fns'

const schema = z.object({
  name: z.string().min(2, 'Name required'),
  email: z.string().email('Valid email required'),
  phone: z.string().optional(),
  businessName: z.string().optional(),
  projectType: z.string().min(1, 'Please select a project type'),
  message: z.string().min(10, 'Tell us a bit about your project'),
})

type FormData = z.infer<typeof schema>

function generateDays(from: Date, count: number) {
  const days: Date[] = []
  let current = from
  while (days.length < count) {
    const dow = getDay(current)
    if (dow !== 0 && dow !== 6) days.push(current)
    current = addDays(current, 1)
  }
  return days
}

function ConsultationContent() {
  const searchParams = useSearchParams()
  const pkg = searchParams.get('package') || ''

  const today = startOfDay(new Date())
  const [calStart, setCalStart] = useState(0)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const days = generateDays(addDays(today, 1), 14)
  const visibleDays = days.slice(calStart, calStart + 7)

  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { projectType: pkg ? pkg : '' },
  })

  useEffect(() => {
    if (pkg) setValue('projectType', pkg)
  }, [pkg, setValue])

  const onSubmit = async (data: FormData) => {
    if (!selectedDate || !selectedTime) return
    setStatus('loading')
    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, date: format(selectedDate, 'MMMM d, yyyy'), time: selectedTime }),
      })
      if (res.ok) { setStatus('success'); reset() }
      else setStatus('error')
    } catch { setStatus('error') }
  }

  const inputStyle = {
    width: '100%', padding: '12px 16px',
    background: 'var(--bg-card)', border: '1px solid var(--border-color)',
    borderRadius: '10px', color: 'var(--text-primary)', fontSize: '0.9375rem',
    outline: 'none', fontFamily: 'inherit',
  }
  const labelStyle = { display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }
  const errorStyle: React.CSSProperties = { fontSize: '0.8125rem', color: '#f87171', marginTop: '0.375rem', display: 'flex', alignItems: 'center', gap: '4px' }

  if (status === 'success') {
    return (
      <section style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', paddingTop: '72px', background: 'var(--bg-primary)' }}>
        <div className="container-site" style={{ textAlign: 'center', maxWidth: '560px', margin: '0 auto', padding: '4rem 1.5rem' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(163,230,53,0.15)', border: '2px solid rgba(163,230,53,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', color: '#a3e635' }}>
            <Check size={36} />
          </div>
          <h1 className="heading-md" style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>You&apos;re booked!</h1>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '0.75rem' }}>
            Your consultation request has been sent. We&apos;ll confirm your appointment at <strong style={{ color: 'var(--text-primary)' }}>{selectedDate && format(selectedDate, 'MMMM d, yyyy')}</strong> at <strong style={{ color: 'var(--text-primary)' }}>{selectedTime}</strong>.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Check your inbox for a confirmation email. We&apos;ll send calendar invites once confirmed.</p>
        </div>
      </section>
    )
  }

  return (
    <>
      <section style={{ padding: '8rem 0 3rem', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 40% at 50% 30%, rgba(139,92,246,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="container-site" style={{ textAlign: 'center', position: 'relative' }}>
          <FadeIn>
            <span className="tag" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>Free Consultation</span>
            <h1 className="heading-xl" style={{ color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
              Book your{' '}
              <span style={{ background: 'linear-gradient(135deg, #a78bfa, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                free strategy call
              </span>
            </h1>
            <p className="body-lg" style={{ color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto' }}>
              30 minutes of focused strategy. No pitch, no hard sell. Just real advice about growing your online presence.
            </p>
          </FadeIn>
        </div>
      </section>

      <section style={{ padding: '2rem 0 6rem', background: 'var(--bg-primary)' }}>
        <div className="container-site" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', alignItems: 'start' }}>

          {/* Calendar */}
          <FadeIn>
            <div>
              {/* Date picker */}
              <div className="glass-card" style={{ padding: '1.75rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1.25rem' }}>
                  <Calendar size={18} style={{ color: '#22d3ee' }} />
                  <h2 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>Choose a date</h2>
                </div>

                {/* Calendar nav */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <button onClick={() => setCalStart(Math.max(0, calStart - 7))} disabled={calStart === 0}
                    style={{ background: 'none', border: 'none', cursor: calStart === 0 ? 'not-allowed' : 'pointer', color: calStart === 0 ? 'var(--text-muted)' : 'var(--text-primary)', opacity: calStart === 0 ? 0.4 : 1, padding: '4px' }}>
                    <ChevronLeft size={18} />
                  </button>
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    {visibleDays.length > 0 && format(visibleDays[0], 'MMM d')} – {visibleDays.length > 0 && format(visibleDays[visibleDays.length - 1], 'MMM d, yyyy')}
                  </span>
                  <button onClick={() => setCalStart(Math.min(7, calStart + 7))} disabled={calStart >= 7}
                    style={{ background: 'none', border: 'none', cursor: calStart >= 7 ? 'not-allowed' : 'pointer', color: calStart >= 7 ? 'var(--text-muted)' : 'var(--text-primary)', opacity: calStart >= 7 ? 0.4 : 1, padding: '4px' }}>
                    <ChevronRight size={18} />
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.375rem' }}>
                  {visibleDays.map((day) => {
                    const isSelected = selectedDate && isSameDay(day, selectedDate)
                    const isPast = isBefore(day, today)
                    return (
                      <button
                        key={day.toISOString()}
                        onClick={() => !isPast && (setSelectedDate(day), setSelectedTime(null))}
                        disabled={isPast}
                        style={{
                          padding: '8px 4px', borderRadius: '8px', border: 'none',
                          cursor: isPast ? 'not-allowed' : 'pointer', opacity: isPast ? 0.35 : 1,
                          background: isSelected ? 'linear-gradient(135deg, #00d4ff, #22d3ee)' : 'var(--bg-card)',
                          color: isSelected ? '#03041a' : 'var(--text-primary)',
                          fontWeight: isSelected ? 700 : 500, fontSize: '0.8rem',
                          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        <span style={{ fontSize: '0.7rem', opacity: 0.75 }}>{format(day, 'EEE')}</span>
                        <span>{format(day, 'd')}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Time slots */}
              {selectedDate && (
                <div className="glass-card" style={{ padding: '1.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1.25rem' }}>
                    <Clock size={18} style={{ color: '#a78bfa' }} />
                    <h2 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
                      {format(selectedDate, 'EEEE, MMMM d')}
                    </h2>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: '0.5rem' }}>
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setSelectedTime(slot)}
                        style={{
                          padding: '9px 8px', borderRadius: '8px', fontSize: '0.8125rem', fontWeight: 600,
                          cursor: 'pointer', transition: 'all 0.15s ease', whiteSpace: 'nowrap',
                          background: selectedTime === slot ? 'linear-gradient(135deg, #a78bfa, #22d3ee)' : 'var(--bg-card)',
                          color: selectedTime === slot ? '#fff' : 'var(--text-secondary)',
                          border: `1px solid ${selectedTime === slot ? 'transparent' : 'var(--border-color)'}`,
                        }}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={0.1}>
            <form onSubmit={handleSubmit(onSubmit)} className="glass-card" style={{ padding: '2.25rem' }} noValidate>
              <h2 style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Your details</h2>
              {selectedDate && selectedTime && (
                <div style={{ marginBottom: '1.5rem', padding: '10px 14px', background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.25)', borderRadius: '8px', fontSize: '0.875rem', color: '#22d3ee', fontWeight: 600 }}>
                  📅 {format(selectedDate, 'MMMM d, yyyy')} at {selectedTime}
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={labelStyle}>Name *</label>
                  <input {...register('name')} placeholder="Jane Smith" style={inputStyle} />
                  {errors.name && <p style={errorStyle}><AlertCircle size={12} />{errors.name.message}</p>}
                </div>
                <div>
                  <label style={labelStyle}>Email *</label>
                  <input type="email" {...register('email')} placeholder="jane@company.com" style={inputStyle} />
                  {errors.email && <p style={errorStyle}><AlertCircle size={12} />{errors.email.message}</p>}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={labelStyle}>Phone</label>
                  <input {...register('phone')} placeholder="+1 (555) 000-0000" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Business Name</label>
                  <input {...register('businessName')} placeholder="Acme Corp" style={inputStyle} />
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={labelStyle}>Project Type *</label>
                <select {...register('projectType')} style={{ ...inputStyle, cursor: 'pointer' }}>
                  <option value="">Select type...</option>
                  <option value="business">Business Website</option>
                  <option value="ecommerce">E-Commerce</option>
                  <option value="restaurant">Restaurant</option>
                  <option value="health">Health & Wellness</option>
                  <option value="law">Law Firm</option>
                  <option value="landing">Landing Page</option>
                  <option value="other">Other</option>
                </select>
                {errors.projectType && <p style={errorStyle}><AlertCircle size={12} />{errors.projectType.message}</p>}
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={labelStyle}>About your project *</label>
                <textarea {...register('message')} rows={4} placeholder="What are your goals? What's working or not working with your current site?" style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }} />
                {errors.message && <p style={errorStyle}><AlertCircle size={12} />{errors.message.message}</p>}
              </div>

              {(!selectedDate || !selectedTime) && (
                <div style={{ padding: '10px 14px', background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.25)', borderRadius: '8px', marginBottom: '1.25rem', fontSize: '0.8375rem', color: '#fbbf24' }}>
                  ← Please select a date and time to continue
                </div>
              )}

              {status === 'error' && (
                <div style={{ padding: '12px 16px', background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)', borderRadius: '8px', marginBottom: '1.25rem', color: '#f87171', fontSize: '0.875rem' }}>
                  Something went wrong. Please try again.
                </div>
              )}

              <button
                type="submit"
                className="btn-primary"
                disabled={status === 'loading' || !selectedDate || !selectedTime}
                style={{ width: '100%', justifyContent: 'center', opacity: (!selectedDate || !selectedTime) ? 0.6 : 1 }}
              >
                <span>{status === 'loading' ? 'Booking...' : 'Request Consultation'}</span>
                <ArrowRight size={16} />
              </button>

              <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.875rem' }}>
                We&apos;ll confirm within 2 hours with a calendar invite.
              </p>
            </form>
          </FadeIn>
        </div>
      </section>
    </>
  )
}

export default function ConsultationPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }} />}>
      <ConsultationContent />
    </Suspense>
  )
}
