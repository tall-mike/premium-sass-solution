import { MainLayout } from "@/components/main-layout"

export default function TermsPage() {
  return (
    <MainLayout>
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl font-bold mb-8">Terms of Service</h1>
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-muted-foreground text-lg mb-8">Last updated: January 2025</p>

            <h2 className="text-2xl font-bold mt-8 mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              By accessing and using Luxerium, you accept and agree to be bound by the terms and provisions of this
              agreement.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">2. Use License</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Permission is granted to use our services for commercial purposes subject to the restrictions stated in
              these terms.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">3. User Responsibilities</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You are responsible for maintaining the confidentiality of your account and for all activities that occur
              under your account.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">4. Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about these Terms, please contact us at legal@luxerium.com
            </p>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
