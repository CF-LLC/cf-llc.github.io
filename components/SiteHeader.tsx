const LINKS = [
  { href: '/#packages', label: 'Packages', id: 'packages' },
  { href: '/website-care/', label: 'Care Plan', id: 'care' },
  { href: '/quote/', label: 'Get a quote', id: 'quote' },
  { href: '/nwa/', label: 'Bentonville & NWA', id: 'nwa' },
  { href: '/sample-homepages/', label: 'Sample homepages', id: 'samples' },
  { href: '/case-studies/', label: 'Case studies', id: 'cases' },
  { href: '/ecosystem/', label: 'Ecosystem', id: 'ecosystem' },
  { href: '/#mockup', label: 'Free mockup', id: 'mockup' },
] as const

export type SiteNavId = (typeof LINKS)[number]['id']

export default function SiteHeader({ current }: { current?: SiteNavId }) {
  return (
    <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
      <a href="/" className="text-sm font-semibold tracking-[0.18em] text-white">CF LLC</a>
      <nav aria-label="Main" className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/80 sm:gap-x-6">
        {LINKS.map((link) => {
          const active = current === link.id
          return (
            <a
              key={link.id}
              href={link.href}
              className={active ? 'whitespace-nowrap font-semibold text-white underline underline-offset-4' : 'whitespace-nowrap hover:text-white'}
              aria-current={active ? 'page' : undefined}
            >
              {link.label}
            </a>
          )
        })}
      </nav>
    </header>
  )
}
