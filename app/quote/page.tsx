import type { Metadata } from 'next'
import { pageSeo } from '@/lib/seo'
import QuoteQuiz from '@/components/QuoteQuiz'
import SiteFooter from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'

export const metadata: Metadata = pageSeo('/quote', 'Get a quote in 60 seconds — CF LLC', 'Answer a few questions and I will recommend Starter Site ($499 setup + $39/mo), Pro Site ($1,200 + $59/mo), or the Website Care Plan ($99/month). Then send me the request.')

export default function QuotePage() {
  return (
    <div className="site-shell min-h-screen bg-[#070708] text-[#eceae4]">
      <SiteHeader current="quote" />
      <main id="main" className="mx-auto max-w-3xl px-5 pb-16 sm:px-8">
        <p className="kicker">About a minute</p>
        <h1 className="display-title mt-4 text-4xl text-white sm:text-5xl">Get a quote in 60 seconds</h1>
        <p className="mt-4 max-w-2xl leading-7 text-white/80">
          Four short questions. I&apos;ll recommend Starter Site ($499 setup + $39/mo), Pro Site ($1,200 setup + $59/mo), or the Website Care Plan ($99/month) — the same packages as on the home page — and you can send me the request.
        </p>
        <div className="mt-10">
          <QuoteQuiz />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
