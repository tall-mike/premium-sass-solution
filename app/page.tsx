import { MainLayout } from "@/components/main-layout"
import { HeroSection } from "@/components/hero-section"
import { FeaturesGrid } from "@/components/features-grid"
import { StatsSection } from "@/components/stats-section"
import { CTASection } from "@/components/cta-section"

export default function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <FeaturesGrid />
      <StatsSection />
      <CTASection />
    </MainLayout>
  )
}
