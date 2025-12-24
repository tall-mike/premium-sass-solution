import { MainLayout } from "@/components/main-layout"
import { FeaturesHero } from "@/components/features-hero"
import { FeaturesTabs } from "@/components/features-tabs"
import { IntegrationsSection } from "@/components/integrations-section"
import { CTASection } from "@/components/cta-section"

export default function FeaturesPage() {
  return (
    <MainLayout>
      <FeaturesHero />
      <FeaturesTabs />
      <IntegrationsSection />
      <CTASection />
    </MainLayout>
  )
}
