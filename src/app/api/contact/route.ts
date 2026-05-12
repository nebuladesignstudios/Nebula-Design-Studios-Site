import { NextRequest } from 'next/server'
import { CONTACT_EMAIL } from '@/lib/constants'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, businessName, projectType, budget, message } = body

    if (!name || !email || !message) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const emailContent = `
New Contact Form Submission — Nebula Design Studios

Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}
Business: ${businessName || 'Not provided'}
Project Type: ${projectType}
Budget: ${budget}

Message:
${message}

---
Sent from nebuladesignstudios.com contact form
    `.trim()

    // Nodemailer integration (configure SMTP env vars to activate)
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const nodemailer = await import('nodemailer')
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      })

      await transporter.sendMail({
        from: `"Nebula Design Studios Contact" <${process.env.SMTP_USER}>`,
        to: CONTACT_EMAIL,
        replyTo: email,
        subject: `New Project Inquiry from ${name} — ${projectType}`,
        text: emailContent,
      })

      // Auto-reply to client
      await transporter.sendMail({
        from: `"Nebula Design Studios" <${process.env.SMTP_USER}>`,
        to: email,
        subject: "We received your message — Nebula Design Studios",
        text: `Hi ${name},\n\nThank you for reaching out to Nebula Design Studios! We've received your message and will respond within 24 hours.\n\nIf you'd like to speak sooner, you can book a free consultation at: ${process.env.NEXT_PUBLIC_SITE_URL}/consultation\n\nBest,\nThe Nebula Design Studios Team`,
      })
    } else {
      // Log to console in development when SMTP is not configured
      console.log('[Contact Form Submission]', emailContent)
    }

    return Response.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}
