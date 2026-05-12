export const SITE_NAME = 'Nebula Design Studios'
export const SITE_TAGLINE = 'Websites That Work As Hard As You Do'
export const SITE_DESCRIPTION =
  'Premium web design agency building high-performance websites for businesses that want to get more customers, book more clients, and land more sales. Conversion-focused, beautifully designed, built to rank.'
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://nebuladesignstudios.com'
export const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'hello@nebuladesignstudios.com'

export const SOCIAL_LINKS = {
  twitter: 'https://twitter.com/nebuladesignstudios',
  instagram: 'https://instagram.com/nebuladesignstudios',
  linkedin: 'https://linkedin.com/company/nebuladesignstudios',
  facebook: 'https://facebook.com/nebuladesignstudios',
}

export const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
]

export const FOOTER_LINKS = {
  services: [
    { label: 'Business Websites', href: '/services#business' },
    { label: 'E-Commerce', href: '/services#ecommerce' },
    { label: 'Restaurant & Hospitality', href: '/services#restaurant' },
    { label: 'Health & Wellness', href: '/services#health' },
    { label: 'Landing Pages', href: '/services#landing' },
    { label: 'Law Firm Websites', href: '/services#law' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
    { label: 'FAQ', href: '/faq' },
  ],
  contact: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Book a Consultation', href: '/consultation' },
    { label: 'Start a Project', href: '/contact#start' },
  ],
}

// Upfront one-time packages
export const PACKAGES = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29900,
    priceMonthly: null,
    description: 'The right foundation for small businesses ready to start getting customers from their website.',
    features: [
      '5-page custom website',
      'Hosting included (1 year)',
      'Mobile-responsive design',
      'SEO foundation setup',
      'Contact form integration',
      'Google Analytics setup',
      'Fast 48–72 hour delivery',
      '30-day post-launch support',
      'Free strategy call included',
    ],
    notIncluded: ['E-commerce functionality', 'Custom animations', 'CMS / blog'],
    cta: 'Book a Free Consultation',
    popular: false,
    stripeProductId: 'prod_starter_placeholder',
    stripePriceId: 'price_starter_placeholder',
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 69900,
    priceMonthly: null,
    description: 'Built for growing businesses that need a website capable of generating real, consistent leads.',
    features: [
      'Up to 10 pages custom website',
      'Hosting included (1 year)',
      'Premium animations & interactions',
      'Advanced SEO optimization',
      'CMS / blog integration',
      'E-commerce ready (up to 50 products)',
      'Email marketing integration',
      'Speed & performance optimization',
      '60-day post-launch support',
      'Free strategy call included',
      '2 revision rounds',
    ],
    notIncluded: ['Unlimited products', 'Custom app development'],
    cta: 'Book a Free Consultation',
    popular: true,
    stripeProductId: 'prod_professional_placeholder',
    stripePriceId: 'price_professional_placeholder',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 99900,
    priceMonthly: null,
    description: 'A full-scale digital presence for businesses that want to dominate their market online.',
    features: [
      'Unlimited pages',
      'Hosting included (1 year)',
      'Custom design system',
      'Full e-commerce with unlimited products',
      'Advanced custom animations',
      'Full SEO suite & local SEO',
      'Custom integrations & APIs',
      'Dedicated project manager',
      'Priority 24-hour support',
      '90-day post-launch support',
      'Free strategy call included',
      'Unlimited revisions',
      'Performance guarantee',
    ],
    notIncluded: [],
    cta: 'Book a Free Consultation',
    popular: false,
    stripeProductId: 'prod_premium_placeholder',
    stripePriceId: 'price_premium_placeholder',
  },
]

// Monthly all-inclusive subscription
export const MONTHLY_SUBSCRIPTION = {
  id: 'monthly-all-inclusive',
  name: 'Monthly Plan',
  price: 17500,
  description: 'Everything you need — design, development, hosting, and ongoing support — for one flat monthly rate.',
  features: [
    'Custom website design & development',
    'Hosting & domain management',
    'Unlimited content edits',
    '24/7 priority support',
    'Lifetime updates & improvements',
    'Monthly performance reporting',
    'SEO monitoring & optimization',
    'No setup fees, cancel anytime',
  ],
  cta: 'Book a Free Consultation',
  stripeProductId: 'prod_monthly_placeholder',
  stripePriceId: 'price_monthly_placeholder',
}

// Care Plan add-ons (for upfront package buyers)
export const CARE_PLANS = [
  {
    id: 'care-essential',
    name: 'Care Essential',
    price: 7900,
    description: 'Keep your site healthy, secure, and up to date every month.',
    features: [
      'Monthly security updates',
      'Plugin & dependency updates',
      'Uptime monitoring',
      'Monthly performance report',
      '1 content update per month',
    ],
    stripeProductId: 'prod_care_essential_placeholder',
    stripePriceId: 'price_care_essential_placeholder',
  },
  {
    id: 'care-growth',
    name: 'Care Growth',
    price: 14900,
    description: 'Ongoing support plus active growth work — so your site keeps improving after launch.',
    features: [
      'Everything in Care Essential',
      'Up to 5 content updates per month',
      'Monthly SEO audit & fixes',
      'Google Analytics reporting',
      'Priority response within 4 hours',
      'Conversion rate review',
    ],
    stripeProductId: 'prod_care_growth_placeholder',
    stripePriceId: 'price_care_growth_placeholder',
  },
]

// MONTHLY_PLANS kept for backwards compatibility
export const MONTHLY_PLANS = CARE_PLANS

export const ADDONS = [
  { id: 'extra-page', name: 'Additional Page', price: 10000, description: 'Each additional page beyond 5 (Starter) or 10 (Professional).' },
  { id: 'blog', name: 'Blog / News Section', price: 25000, description: 'Full CMS-powered blog with categories, search, and RSS feed.' },
  { id: 'copywriting', name: 'Professional Copywriting', price: 20000, description: 'Conversion-focused copy written for your industry and audience.' },
  { id: 'logo', name: 'Logo & Brand Identity', price: 35000, description: 'Custom logo design plus color palette and typography system.' },
]

export const WEBSITE_TYPES = [
  {
    id: 'business',
    title: 'Business Websites',
    description: 'Professional sites that build credibility and generate leads for service-based businesses.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    href: '/portfolio?filter=business',
    color: 'cyan',
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Stores',
    description: 'High-converting online stores designed to maximize sales and customer retention.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    href: '/portfolio?filter=ecommerce',
    color: 'lime',
  },
  {
    id: 'restaurant',
    title: 'Restaurant & Hospitality',
    description: 'Mouth-watering websites that fill tables, drive reservations, and build loyal regulars.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    href: '/portfolio?filter=restaurant',
    color: 'purple',
  },
  {
    id: 'health',
    title: 'Health & Wellness',
    description: 'Trust-building websites for clinics, therapists, gyms, and wellness professionals.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    href: '/portfolio?filter=health',
    color: 'cyan',
  },
  {
    id: 'law',
    title: 'Law Firm Websites',
    description: 'Authoritative, conversion-optimized sites that turn visitors into retained clients.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
    href: '/portfolio?filter=law',
    color: 'lime',
  },
  {
    id: 'landing',
    title: 'Landing Pages',
    description: 'High-performance landing pages engineered to convert traffic into leads and sales.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    href: '/portfolio?filter=landing',
    color: 'purple',
  },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Founder, Bloom Wellness Studio',
    rating: 5,
    text: "Working with Nebula was the best investment we made for our business. Within 3 months of launching our new site, our consultation bookings increased by 280%. The design is stunning — clients comment on it constantly.",
    project: 'Health & Wellness Website',
  },
  {
    id: 2,
    name: 'Marcus Rodriguez',
    role: 'Owner, Rodriguez & Partners Law',
    rating: 5,
    text: "Our previous site was costing us clients. We now rank #1 in our city for 'personal injury attorney' and the phone rings every day because of it. The ROI has been extraordinary.",
    project: 'Law Firm Website',
  },
  {
    id: 3,
    name: 'Jessica Park',
    role: 'CEO, The Grove Restaurant Group',
    rating: 5,
    text: "Our online reservations went from maybe 10 a week to 80+ after Nebula redesigned our site. The photography integration and menu showcase are beautiful. It genuinely looks like a Michelin-star restaurant website.",
    project: 'Restaurant Website',
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'Director, Apex E-Commerce',
    rating: 5,
    text: "Revenue up 190% in 6 months. They didn't just build us a pretty store — they studied our customers, optimized the conversion funnel, and delivered something that actually sells.",
    project: 'E-Commerce Platform',
  },
  {
    id: 5,
    name: 'Amanda Torres',
    role: 'Owner, Peak Performance Gym',
    rating: 5,
    text: "From 40 members to 200+ in under a year — our website played a huge role in that growth. The lead capture system Nebula set up is brilliant. We get 15–20 new leads a week just from organic search.",
    project: 'Fitness & Wellness Website',
  },
]

export const PORTFOLIO_PROJECTS = [
  {
    id: 'bloom-wellness',
    title: 'Bloom Wellness Studio',
    category: 'health',
    tags: ['Health & Wellness', 'Booking System', 'SEO'],
    description: 'Complete rebrand and website for a premium wellness studio. 280% increase in consultation bookings post-launch.',
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1200&q=80',
    metrics: ['+280% Bookings', '#1 Local Rankings', '4.9★ Reviews'],
    featured: true,
    href: '/portfolio/bloom-wellness',
  },
  {
    id: 'rodriguez-law',
    title: 'Rodriguez & Partners Law',
    category: 'law',
    tags: ['Law Firm', 'Lead Generation', 'Local SEO'],
    description: 'Authority-building website for a personal injury law firm that now dominates local search.',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=1200&q=80',
    metrics: ['#1 Google Rankings', '+450% Organic Traffic', '3x More Clients'],
    featured: true,
    href: '/portfolio/rodriguez-law',
  },
  {
    id: 'grove-restaurant',
    title: 'The Grove Restaurant Group',
    category: 'restaurant',
    tags: ['Restaurant', 'Reservations', 'Photography'],
    description: 'Stunning multi-location restaurant site with integrated reservation system and visual storytelling.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80',
    metrics: ['+700% Online Reservations', '8x Social Shares', 'Sold Out Weekends'],
    featured: true,
    href: '/portfolio/grove-restaurant',
  },
  {
    id: 'apex-store',
    title: 'Apex Performance Store',
    category: 'ecommerce',
    tags: ['E-Commerce', 'Shopify', 'CRO'],
    description: 'High-converting e-commerce platform for a fitness equipment brand with advanced product filtering.',
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&q=80',
    metrics: ['+190% Revenue', '3.8% Conversion Rate', '50k Monthly Visitors'],
    featured: false,
    href: '/portfolio/apex-store',
  },
  {
    id: 'nova-agency',
    title: 'Nova Creative Agency',
    category: 'business',
    tags: ['Agency', 'Portfolio', 'Animations'],
    description: 'Bold, award-worthy portfolio site for a creative agency with premium animations.',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=80',
    metrics: ['+320% Lead Volume', 'Awwwards Nominee', '95% Lighthouse Score'],
    featured: false,
    href: '/portfolio/nova-agency',
  },
  {
    id: 'peak-gym',
    title: 'Peak Performance Gym',
    category: 'health',
    tags: ['Fitness', 'Membership', 'Lead Gen'],
    description: 'Modern fitness brand website with automated lead nurturing and membership sign-up flow.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
    metrics: ['40 → 200+ Members', '15-20 Leads/Week', '#1 "Gym Near Me"'],
    featured: false,
    href: '/portfolio/peak-gym',
  },
  {
    id: 'artisan-market',
    title: 'Artisan Market Co.',
    category: 'ecommerce',
    tags: ['E-Commerce', 'Marketplace', 'Handmade'],
    description: 'Boutique marketplace connecting artisan sellers with conscious consumers. Custom multi-vendor architecture.',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&q=80',
    metrics: ['500+ Products', '12k Monthly Users', '+240% Orders'],
    featured: false,
    href: '/portfolio/artisan-market',
  },
  {
    id: 'meridian-launch',
    title: 'Meridian SaaS Launch',
    category: 'landing',
    tags: ['Landing Page', 'SaaS', 'Conversion'],
    description: 'High-conversion launch landing page for a B2B SaaS product. 38% trial sign-up rate.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80',
    metrics: ['38% Sign-Up Rate', '$2M ARR Launch', 'TechCrunch Featured'],
    featured: false,
    href: '/portfolio/meridian-launch',
  },
]

export const SERVICES = [
  {
    id: 'strategy',
    icon: '🎯',
    title: 'Strategy & Discovery',
    description: 'Every great website starts with a smart strategy. We dive deep into your business goals, audience, and competitors to craft a roadmap that drives results.',
    features: ['Competitor analysis', 'Audience research', 'Conversion strategy', 'Brand positioning'],
    color: 'cyan',
  },
  {
    id: 'design',
    icon: '✦',
    title: 'Premium UI/UX Design',
    description: 'We design websites that stop scrollers in their tracks. Pixel-perfect, on-brand, and built around how your customers actually think and behave.',
    features: ['Custom design system', 'Wireframing & prototyping', 'Mobile-first design', 'Brand integration'],
    color: 'lime',
  },
  {
    id: 'development',
    icon: '⚡',
    title: 'Expert Development',
    description: 'Clean, fast, secure code built on modern frameworks. Your site will load instantly, rank highly, and scale with your business growth.',
    features: ['Next.js / React', 'Performance optimization', 'CMS integration', 'API development'],
    color: 'purple',
  },
  {
    id: 'seo',
    icon: '📈',
    title: 'SEO & Local SEO',
    description: 'Get found by the people searching for exactly what you offer. We build SEO into every layer of your site from day one.',
    features: ['Technical SEO', 'Local SEO setup', 'Schema markup', 'Google Business optimization'],
    color: 'cyan',
  },
  {
    id: 'ecommerce',
    icon: '🛒',
    title: 'E-Commerce Solutions',
    description: 'Sell more with a store designed for conversion. From product pages to checkout, every touchpoint is optimized to turn browsers into buyers.',
    features: ['Shopify / WooCommerce', 'Product optimization', 'Abandoned cart flows', 'Payment integration'],
    color: 'lime',
  },
  {
    id: 'maintenance',
    icon: '🛡️',
    title: 'Care & Maintenance',
    description: 'Your website is a living asset that needs care. Our maintenance plans keep it fast, secure, and growing month after month.',
    features: ['Security monitoring', 'Performance updates', 'Content updates', 'Monthly reporting'],
    color: 'purple',
  },
]

export const FAQ_ITEMS = [
  {
    question: 'How long does it take to build my website?',
    answer: "Timelines depend on the package and complexity. Our Starter package typically launches in 48–72 hours. Professional projects take 1–2 weeks. Premium projects take 2–4 weeks. We'll give you an exact timeline during your free strategy call.",
  },
  {
    question: 'Do I need to provide content and images?',
    answer: 'Not necessarily. We can work with content you provide, or we can help write conversion-focused copy and source professional stock photography for your site. Premium packages include full copywriting services.',
  },
  {
    question: 'Will my website be mobile-friendly?',
    answer: 'Every single website we build is fully responsive and tested across all devices — from the latest smartphones to large desktop monitors. Mobile performance is a core part of our process, not an afterthought.',
  },
  {
    question: 'Do you build on WordPress or custom code?',
    answer: "We build with the best tool for your specific needs. We work with Next.js/React, WordPress, Shopify, Webflow, and custom stacks. During your strategy call, we'll recommend the platform that gives you the best performance, SEO, and long-term scalability.",
  },
  {
    question: 'What is SEO and is it included?',
    answer: 'SEO (Search Engine Optimization) is how your site gets found on Google. Every package includes foundational SEO — semantic structure, meta tags, image optimization, and speed optimization. Advanced SEO campaigns are included in Professional and Premium packages.',
  },
  {
    question: 'Can I update the website myself after launch?',
    answer: 'Yes! We set up an easy-to-use CMS so you can update text, images, blog posts, and more without needing a developer. We also provide a walkthrough video so you feel confident managing your site.',
  },
  {
    question: "What's the difference between upfront and monthly pricing?",
    answer: "Upfront packages (Starter, Professional, Premium) are a one-time payment — you own your website outright. The monthly plan at $175/mo covers everything: design, development, hosting, unlimited edits, and 24/7 support, with no large upfront cost. Both options include hosting.",
  },
  {
    question: 'What happens after my site launches?',
    answer: 'Every package includes post-launch support (30–90 days depending on plan). We also offer Care Plans to keep your site updated, secure, and performing month after month. Think of us as your long-term web partner.',
  },
  {
    question: 'Do you offer payment plans?',
    answer: 'Yes! We offer 50% upfront / 50% on completion for standard projects. For larger projects, we can arrange custom payment schedules. Our monthly plan is also a great way to spread the cost — ask about it during your strategy call.',
  },
  {
    question: 'Will my website rank on Google?',
    answer: "We can't guarantee specific rankings (no ethical agency can), but we build every site with SEO best practices from the ground up. Many of our clients see significant ranking improvements within 3–6 months of launch. We've helped clients reach #1 for competitive local search terms.",
  },
  {
    question: 'What if I am not happy with the design?',
    answer: "Your satisfaction is our priority. Every package includes revision rounds (1 to unlimited depending on tier), and we work collaboratively throughout the design process so there are never big surprises. We don't consider a project complete until you're genuinely thrilled.",
  },
]

export const TIME_SLOTS = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM',
]

export const MARQUEE_ITEMS = [
  'Business Websites', 'E-Commerce Stores', 'Restaurant Sites', 'Law Firm Websites',
  'Health & Wellness', 'Landing Pages', 'Portfolio Sites', 'Real Estate', 'SaaS Products',
  'Non-Profit Sites', 'Photography Sites', 'Coaching Platforms', 'Service Businesses',
  'Dental & Medical', 'Fitness & Gyms', 'Fashion & Retail',
]

export const STATS = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: '48hr', label: 'Starter Turnaround' },
  { value: '5★', label: 'Average Rating' },
]
