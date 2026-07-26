import { CollegeDaysSection } from '@/components/college-days-section'
import { EcstasyHero } from '@/components/ecstasy-hero'
import { ExpoSection } from '@/components/expo-section'
import { OppositesSection } from '@/components/opposites-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'

export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="relative overflow-x-hidden bg-background text-foreground">
        <EcstasyHero />
        <OppositesSection />
        <ExpoSection />
        <CollegeDaysSection />
      </main>
      <SiteFooter />
    </>
  )
}
