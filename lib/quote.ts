import { packages, type SitePackage } from '@/data/packages'
import { sampleHomepages, type SampleHomepage } from '@/data/sampleHomepages'

export const QUOTE_PATH = '/quote'

export const BUSINESS_OPTIONS = [
  { id: 'restaurant', label: 'Restaurant or cafe' },
  { id: 'shop', label: 'Shop or retail' },
  { id: 'service', label: 'Service business' },
  { id: 'personal', label: 'Personal brand or portfolio' },
  { id: 'has-site', label: 'I already have a website' },
  { id: 'other', label: 'Something else' },
] as const

export const PAGES_OPTIONS = [
  { id: '1-3', label: '1–3 pages' },
  { id: 'up-to-8', label: 'Up to 8 pages (booking, menu, or gallery)' },
  { id: 'not-sure', label: "I'm not sure yet" },
  { id: 'already-have', label: "I already have a site; I don't need new pages" },
] as const

export const TIMELINE_OPTIONS = [
  { id: 'asap', label: 'As soon as possible' },
  { id: 'can-wait', label: 'I can wait' },
  { id: 'exploring', label: 'Just exploring' },
] as const

export const CARE_OPTIONS = [
  { id: 'hosting', label: 'Yes, include hosting and updates' },
  { id: 'care-only', label: 'I already have a site and just need the Website Care Plan' },
  { id: 'not-sure', label: 'Not sure yet' },
] as const

export type BusinessId = (typeof BUSINESS_OPTIONS)[number]['id']
export type PagesId = (typeof PAGES_OPTIONS)[number]['id']
export type TimelineId = (typeof TIMELINE_OPTIONS)[number]['id']
export type CareId = (typeof CARE_OPTIONS)[number]['id']

export type QuoteAnswers = {
  business: BusinessId
  pages: PagesId
  timeline: TimelineId
  care: CareId
}

export type QuoteRecommendation = {
  pkg: SitePackage
  reason: string
}

const byName = (name: string) => {
  const pkg = packages.find((p) => p.name === name)
  if (!pkg) throw new Error(`Missing package: ${name}`)
  return pkg
}

/**
 * Recommend a live package from the published price sheet only.
 * Reasons are limited to facts already on the packages list / FAQ:
 * Starter is 1–3 pages; Pro is up to 8 pages and lists booking, menu or gallery;
 * Website Care Plan is for an existing site.
 */
export function recommendQuote(a: QuoteAnswers): QuoteRecommendation {
  const starter = byName('Starter Site')
  const pro = byName('Pro Site')
  const care = byName('Website Care Plan')

  const alreadyHasSite = a.business === 'has-site' || a.pages === 'already-have' || a.care === 'care-only'
  const wantsNewBuild = a.pages === '1-3' || a.pages === 'up-to-8'
  if (alreadyHasSite && !wantsNewBuild) {
    return {
      pkg: care,
      reason:
        'You already have a site and do not need new pages, so the $99/month Website Care Plan fits: hosting and uptime monitoring, security and plugin updates, monthly backups, up to 1 hour of content edits, a monthly health report, and fast email support.',
    }
  }

  if (a.pages === 'up-to-8' || a.business === 'restaurant') {
    return {
      pkg: pro,
      reason:
        a.business === 'restaurant' && a.pages !== 'up-to-8'
          ? 'A restaurant or cafe often needs a menu or booking page. Pro Site includes up to 8 pages and lists booking, menu or gallery, plus basic SEO.'
          : 'You need more than a 1–3 page site. Pro Site includes up to 8 pages, booking, menu or gallery, basic SEO, and 2 revision rounds.',
    }
  }

  return {
    pkg: starter,
    reason:
      'Starter Site covers a 1–3 page mobile site with a contact form, and hosting and updates are included in the monthly fee. A Starter Site is typically live within about a week of approving a mockup, as long as I have your text and photos.',
  }
}

export function optionLabel<T extends { id: string; label: string }>(options: readonly T[], id: string): string {
  return options.find((o) => o.id === id)?.label ?? id
}


export type StylePreset = {
  style: string
  familyLabel: string
  sample: SampleHomepage
  answers: Pick<QuoteAnswers, 'business' | 'pages'>
  step: number
}

/**
 * Map a sample-homepage style (family id or sample slug) to quiz answers.
 * Service businesses with a Starter sample start at 1–3 pages; Pro samples
 * (gallery/booking) start at up to 8 pages. Timeline and care stay unanswered.
 */
export function stylePreset(style?: string | null, sampleSlug?: string | null): StylePreset | null {
  const slug = (sampleSlug || '').trim().toLowerCase()
  const family = (style || '').trim().toLowerCase()
  const sample =
    sampleHomepages.find((s) => s.slug === slug) ||
    sampleHomepages.find((s) => s.family === family) ||
    null
  if (!sample) return null
  const pages: PagesId = sample.packageName === 'Pro Site' ? 'up-to-8' : '1-3'
  return {
    style: sample.family,
    familyLabel: sample.familyLabel,
    sample,
    answers: { business: 'service', pages },
    step: 2, // first unanswered: timeline
  }
}

export function quotePathForSample(sample: SampleHomepage): string {
  return `${QUOTE_PATH}?style=${encodeURIComponent(sample.family)}&sample=${encodeURIComponent(sample.slug)}`
}
