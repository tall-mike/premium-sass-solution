"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function ProductHero() {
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
    <section className="pt-32 pb-20 bg-gradient-to-b from-background to-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 dark:opacity-5">
        <img
          src="/futuristic-technology-platform-interface-with.jpg"
          alt="Technology platform"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 ref={titleRef} className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            One Platform,{" "}
            <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] bg-clip-text text-transparent">
              Infinite Possibilities
            </span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">
            AI-driven workflows, real-time sustainability insights, and seamless integrations. Everything you need to
            automate smarter and build a greener future.
          </p>
          <Button size="lg" className="bg-[var(--gold)] text-black hover:bg-[var(--gold-dark)]" asChild>
            <Link href="/demo">Request a Demo</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
