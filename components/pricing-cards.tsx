import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "49",
    description: "Perfect for small teams starting their automation journey",
    features: [
      "Up to 10 team members",
      "50 automated workflows/month",
      "Basic sustainability tracking",
      "Email support",
      "100+ integrations",
      "Mobile apps",
      "Real-time analytics",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Professional",
    price: "149",
    description: "For growing teams serious about impact",
    features: [
      "Up to 100 team members",
      "Unlimited workflows",
      "Advanced carbon tracking",
      "Priority support",
      "500+ integrations",
      "Custom AI models",
      "API access",
      "SSO & advanced security",
      "Dedicated success manager",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations scaling sustainability at enterprise level",
    features: [
      "Unlimited team members",
      "Unlimited everything",
      "White-label options",
      "24/7 dedicated support",
      "Custom integrations",
      "On-premise deployment",
      "SLA guarantee",
      "Compliance certifications",
      "Training & onboarding",
    ],
    cta: "Contact Sales",
    popular: false,
  },
]

export function PricingCards() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`p-8 relative ${plan.popular ? "border-[var(--gold)] shadow-lg shadow-[var(--gold)]/20 scale-105" : ""} bg-card`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[var(--gold)] text-black text-xs font-semibold rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                {plan.price === "Custom" ? (
                  <div className="text-4xl font-bold">Custom</div>
                ) : (
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">${plan.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                )}
              </div>

              <Button
                className={`w-full mb-6 ${plan.popular ? "bg-[var(--gold)] text-black hover:bg-[var(--gold-dark)]" : ""}`}
                variant={plan.popular ? "default" : "outline"}
                asChild
              >
                <Link href={plan.price === "Custom" ? "/contact" : "/get-started"}>{plan.cta}</Link>
              </Button>

              <ul className="space-y-3">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-[var(--gold)] flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
