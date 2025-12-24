import { MainLayout } from "@/components/main-layout"
import { ProductHero } from "@/components/product-hero"
import { ProductShowcase } from "@/components/product-showcase"
import { TechStackSection } from "@/components/tech-stack-section"
import { CTASection } from "@/components/cta-section"

export default function ProductPage() {
  return (
    <MainLayout>
      <ProductHero />
      <ProductShowcase />
      <TechStackSection />
      <CTASection />
    </MainLayout>
  )
}
