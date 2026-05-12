import { NextRequest } from 'next/server'
import { CONTACT_EMAIL } from '@/lib/constants'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, businessName, projectType, message, date, time } = body

    if (!name || !email || !date || !time) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const emailContent = `
New Consultation Request — Nebula Design Studios

Requested Date: ${date}
Requested Time: ${time}

Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}
Business: ${businessName || 'Not provided'}
Project Type: ${projectType}

About their project:
${message}

---
ACTION REQUIRED: Confirm this consultation and send a calendar invite to ${email}
Sent from nebuladesignstudios.com consultation booking
    `.trim()

    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const nodemailer = await import('nodemailer')
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      })

      await transporter.sendMail({
        from: `"Nebula Design Studios Booking" <${process.env.SMTP_USER}>`,
        to: CONTACT_EMAIL,
        replyTo: email,
        subject: `🗓 Consultation Request: ${name} — ${date} at ${time}`,
        text: emailContent,
      })

      await transporter.sendMail({
        from: `"Nebula Design Studios" <${process.env.SMTP_USER}>`,
        to: email,
        subject: "Your consultation request — Nebula Design Studios",
        text: `Hi ${name},\n\nThank you for requesting a consultation with Nebula Design Studios!\n\nYour requested time: ${date} at ${time}\n\nWe'll confirm your appointment within 2 hours and send a calendar invite.\n\nLooking forward to speaking with you!\n\nThe Nebula Design Studios Team\n${process.env.NEXT_PUBLIC_SITE_URL}`,
      })
    } else {
      console.log('[Consultation Request]', emailContent)
    }

    return Response.json({ success: true })
  } catch (error) {
    console.error('Consultation booking error:', error)
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}
