// Live storefront packages. Prices match the approved price sheet and the home page.
// Starter Site and Pro Site use the existing house Stripe payment links
// (metadata rep=house, source=storefront). The Website Care Plan is inquiry-only.
export type SitePackage = {
  name: string
  price: string
  priceNote: string
  blurb: string
  items: string[]
  href: string
  featured: boolean
  checkout: 'stripe' | 'inquiry'
}

export const packages: SitePackage[] =
[
  {
    name: 'Starter Site',
    price: '$499',
    priceNote: 'setup + $39/mo',
    blurb: 'A 1–3 page mobile site with a contact form. Hosting and updates included in the monthly fee.',
    items: ['1–3 pages', 'Mobile-first design', 'Contact form', 'Hosting & updates'],
    href: 'https://buy.stripe.com/14A28rg2Ua0p0nE77V4c80l',
    featured: true,
    checkout: 'stripe',
  },
  {
    name: 'Pro Site',
    price: '$1,200',
    priceNote: 'setup + $59/mo',
    blurb: 'More room for a growing business: booking, menu or gallery pages, plus basic SEO.',
    items: ['Up to 8 pages', 'Booking, menu or gallery', 'Basic SEO', '2 revision rounds'],
    href: 'https://buy.stripe.com/4gMdR9bME3C1daq1NB4c80m',
    featured: false,
    checkout: 'stripe',
  },
  {
    name: 'Website Care Plan',
    price: '$99',
    priceNote: 'per month',
    blurb: 'Already have a site? I keep it hosted, monitored, updated, backed up, and current.',
    items: ['Hosting & uptime monitoring', 'Security & plugin updates', 'Monthly backups', 'Up to 1 hour of edits', 'Monthly health report', 'Fast email support'],
    href: '/website-care/',
    featured: false,
    checkout: 'inquiry',
  },
]
