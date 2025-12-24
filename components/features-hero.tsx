"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"

export function FeaturesHero() {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from([titleRef.current, descRef.current], {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out",
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="pt-32 pb-20 bg-gradient-to-b from-background to-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 dark:opacity-5">
        <img
          src="/digital-workflow-automation-dashboard-with-ai.jpg"
          alt="AI automation dashboard"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 ref={titleRef} className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Intelligent Features for{" "}
            <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] bg-clip-text text-transparent">
              Sustainable Growth
            </span>
          </h1>
          <p ref={descRef} className="text-lg text-muted-foreground text-pretty">
            Discover how NexaFlow's AI-powered automation and sustainability tracking transforms business operations
            while reducing environmental impact.
          </p>
        </div>
      </div>
    </section>
  )
}
