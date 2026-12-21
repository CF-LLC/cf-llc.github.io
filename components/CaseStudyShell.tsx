import SiteFooter from '@/components/SiteFooter'
import SiteHeader, { type SiteNavId } from '@/components/SiteHeader'

export default function CaseStudyShell({ children, wide = false, current }: { children: React.ReactNode; wide?: boolean; current?: SiteNavId }) {
  return (
    <div className="site-shell min-h-screen bg-[#070708] text-[#eceae4]">
      <SiteHeader current={current} />
      <main id="main" className={`mx-auto px-5 pb-16 sm:px-8 ${wide ? "max-w-6xl" : "max-w-4xl"}`}>{children}</main>
      <SiteFooter />
    </div>
  )
}
