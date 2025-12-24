"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"

export function PricingHero() {
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="pt-32 pb-16 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 ref={titleRef} className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Simple,{" "}
            <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] bg-clip-text text-transparent">
              Transparent
            </span>{" "}
            Pricing
          </h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Choose the perfect plan for your team. All plans include a 14-day free trial.
          </p>
        </div>
      </div>
    </section>
  )
}
