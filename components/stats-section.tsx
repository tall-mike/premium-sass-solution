"use client"

import { AnimatedCounter } from "@/components/animated-counter"

export function StatsSection() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-balance">Trusted by Industry Leaders</h2>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-[var(--gold)] mb-2">
                <AnimatedCounter end={500} suffix="K+" />
              </div>
              <p className="text-muted-foreground">Monthly Active Users</p>
            </div>

            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-[var(--gold)] mb-2">
                <AnimatedCounter end={99} suffix=".9%" />
              </div>
              <p className="text-muted-foreground">Service Uptime</p>
            </div>

            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-[var(--gold)] mb-2">
                <AnimatedCounter end={24} suffix="/7" />
              </div>
              <p className="text-muted-foreground">Customer Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
