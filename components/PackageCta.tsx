import type { SitePackage } from '@/data/packages'

export default function PackageCta({ pkg, className }: { pkg: SitePackage; className: string }) {
  if (pkg.checkout === 'inquiry') {
    return (
      <a href={pkg.href} className={className}>
        Ask about {pkg.name}
      </a>
    )
  }
  return (
    <a href={pkg.href} className={className}>
      Buy {pkg.name}
      <span className="sr-only"> (secure checkout on Stripe)</span>
    </a>
  )
}
