import { NextRequest } from 'next/server'
import { PACKAGES, MONTHLY_PLANS, SITE_URL } from '@/lib/constants'

// Stripe-ready checkout architecture
// To activate: set STRIPE_SECRET_KEY in .env.local
// npm install stripe

export async function POST(request: NextRequest) {
  try {
    const { packageId, planId, customerEmail } = await request.json()

    const stripeKey = process.env.STRIPE_SECRET_KEY
    if (!stripeKey) {
      // Development mode: simulate checkout
      return Response.json({
        success: true,
        mode: 'development',
        message: 'Stripe not configured. Set STRIPE_SECRET_KEY to enable payments.',
        redirectUrl: `${SITE_URL}/consultation`,
      })
    }

    // Dynamically import stripe (only when key is present)
    const Stripe = (await import('stripe')).default
    const stripe = new Stripe(stripeKey)

    let priceId: string
    let mode: 'payment' | 'subscription'

    if (packageId) {
      const pkg = PACKAGES.find((p) => p.id === packageId)
      if (!pkg) return Response.json({ error: 'Package not found' }, { status: 404 })
      priceId = pkg.stripePriceId
      mode = 'payment'
    } else if (planId) {
      const plan = MONTHLY_PLANS.find((p) => p.id === planId)
      if (!plan) return Response.json({ error: 'Plan not found' }, { status: 404 })
      priceId = plan.stripePriceId
      mode = 'subscription'
    } else {
      return Response.json({ error: 'No package or plan specified' }, { status: 400 })
    }

    const session = await stripe.checkout.sessions.create({
      mode,
      customer_email: customerEmail,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${SITE_URL}/consultation?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE_URL}/pricing?checkout=cancelled`,
      metadata: {
        packageId: packageId || '',
        planId: planId || '',
      },
      // Include free consultation in checkout metadata
      custom_text: {
        submit: {
          message: '✓ Your purchase includes a FREE strategy consultation call.',
        },
      },
    })

    return Response.json({ url: session.url })
  } catch (error) {
    console.error('Checkout error:', error)
    return Response.json({ error: 'Failed to create checkout session' }, { status: 500 })
  }
}
