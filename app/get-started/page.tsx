import { MainLayout } from "@/components/main-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Check } from "lucide-react"

export default function GetStartedPage() {
  const benefits = ["14-day free trial", "No credit card required", "Cancel anytime", "Full access to all features"]

  return (
    <MainLayout>
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Start Your{" "}
              <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] bg-clip-text text-transparent">
                Free Trial
              </span>
            </h1>
            <p className="text-lg text-muted-foreground text-pretty">Join thousands of teams using Luxerium.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
            {/* Form */}
            <Card className="p-8 bg-card">
              <form className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Work Email</Label>
                  <Input id="email" type="email" placeholder="john@company.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Company Name</Label>
                  <Input id="company" placeholder="Acme Inc." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" placeholder="Create a strong password" />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[var(--gold)] text-black hover:bg-[var(--gold-dark)]"
                >
                  Start Free Trial
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  By signing up, you agree to our Terms of Service and Privacy Policy.
                </p>
              </form>
            </Card>

            {/* Benefits */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4">{"What's included:"}</h3>
                <ul className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-[var(--gold)]/10 flex items-center justify-center flex-shrink-0">
                        <Check className="h-4 w-4 text-[var(--gold)]" />
                      </div>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Card className="p-6 bg-secondary/50 border-[var(--gold)]/20">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Try it risk-free.</strong> No credit card required to start your
                  trial. Upgrade to a paid plan when you're ready.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
