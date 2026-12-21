import type { Metadata } from 'next'
import { pageSeo } from '@/lib/seo'
import EcosystemGraph from '../../components/EcosystemGraph'
import SiteFooter from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'

export const metadata: Metadata = pageSeo('/ecosystem', 'My Ecosystem — CF LLC', 'An interactive 3D map of the sites and tools in the CF LLC ecosystem.')

export default function EcosystemPage() {
  return (
    <div className="site-shell min-h-screen bg-[#070708] text-[#eceae4]">
      <SiteHeader current="ecosystem" />
      <main id="main" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <EcosystemGraph />
      </main>
      <SiteFooter />
    </div>
  )
}
