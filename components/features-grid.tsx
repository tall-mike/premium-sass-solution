"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Card } from "@/components/ui/card"
import { Brain, Leaf, TrendingUp, Zap, Users, Globe } from "lucide-react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const features = [
  {
    icon: Brain,
    title: "AI-Powered Automation",
    description: "Intelligent workflows that learn and adapt to your business processes, saving hours of manual work.",
  },
  {
    icon: Leaf,
    title: "Sustainability Tracking",
    description: "Real-time carbon footprint monitoring and recommendations to reduce environmental impact by 40%.",
  },
  {
    icon: TrendingUp,
    title: "Predictive Analytics",
    description: "Forecast trends and optimize operations with machine learning-driven insights and predictions.",
  },
  {
    icon: Zap,
    title: "Instant Integrations",
    description: "Connect with 500+ tools in minutes. Salesforce, Slack, HubSpot, and more, all in one place.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Keep everyone aligned with shared workflows, real-time updates, and intelligent task distribution.",
  },
  {
    icon: Globe,
    title: "Global Compliance",
    description:
      "Built-in compliance frameworks for GDPR, SOC 2, ISO 27001, and regional data sovereignty requirements.",
  },
]

export function FeaturesGrid() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    if (typeof window === "undefined") return

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        gsap.from(card, {
          y: 100,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
            toggleActions: "play none none none",
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Automation Meets{" "}
            <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] bg-clip-text text-transparent">
              Sustainability
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Work smarter, not harder. Our AI-powered platform reduces busywork while helping you build a greener future.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                ref={(el) => {
                  if (el) cardsRef.current[index] = el
                }}
                className="p-6 hover:border-[var(--gold)] transition-all duration-300 hover:shadow-lg hover:shadow-[var(--gold)]/10 group bg-card"
              >
                <div className="w-12 h-12 rounded-lg bg-[var(--gold)]/10 flex items-center justify-center mb-4 group-hover:bg-[var(--gold)]/20 transition-colors">
                  <Icon className="h-6 w-6 text-[var(--gold)]" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
