import { MainLayout } from "@/components/main-layout"
import { PricingHero } from "@/components/pricing-hero"
import { PricingCards } from "@/components/pricing-cards"
import { PricingFAQ } from "@/components/pricing-faq"
import { CTASection } from "@/components/cta-section"

export default function PricingPage() {
  return (
    <MainLayout>
      <PricingHero />
      <PricingCards />
      <PricingFAQ />
      <CTASection />
    </MainLayout>
  )
}
