import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { MobileCTABar } from '@/components/layout/MobileCTABar'
import { sanityFetch } from '@/lib/sanity/fetch'
import { siteSettingsQuery } from '@/lib/sanity/queries'
import type { SiteSettings } from '@/lib/sanity/types'

export const revalidate = 300

export default async function MarketingLayout({ children }: { children: React.ReactNode }) {
  const settings = await sanityFetch<SiteSettings>({
    query: siteSettingsQuery,
    tags: ['siteSettings'],
  })

  return (
    <>
      <Header settings={settings} />
      {/* Bottom padding on mobile so sticky CTA bar never covers content */}
      <main className="flex-1 pb-24 md:pb-0">{children}</main>
      <Footer settings={settings} />
      <MobileCTABar phone={settings?.phone} />
    </>
  )
}
