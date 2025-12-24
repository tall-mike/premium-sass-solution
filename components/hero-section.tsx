"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const ThreeDBackground = dynamic(
  () =>
    import("@/components/3d-background").then((mod) => mod.ThreeDBackground),
  {
    ssr: false,
  }
);

export function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      });

      gsap.from(subtitleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: "power4.out",
      });

      gsap.from(ctaRef.current, {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.6,
        ease: "power4.out",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className='relative min-h-screen flex items-center justify-center overflow-hidden'>
      <div className='absolute inset-0 z-0'>
        <img
          src='/modern-office-workspace-with-people-collaborating-.jpg'
          alt='Collaborative workspace'
          className='w-full h-full object-cover opacity-20 dark:opacity-10'
        />
        <div className='absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background' />
      </div>

      <ThreeDBackground />

      <div className='container mx-auto px-4 py-32 relative z-10'>
        <div className='max-w-4xl mx-auto text-center'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-[var(--gold)] mb-8'>
            <Sparkles className='h-4 w-4 text-[var(--gold)]' />
            <span className='text-sm font-medium'>
              AI-Powered Sustainable Workflows
            </span>
          </div>

          <h1
            ref={titleRef}
            className='text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance leading-tight'
          >
            Automate Smarter,{" "}
            <span className='bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] bg-clip-text text-transparent'>
              Impact Harder
            </span>
          </h1>

          <p
            ref={subtitleRef}
            className='text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty'
          >
            NexaFlow combines AI-driven automation with sustainability insights.
            Transform your business operations while reducing your carbon
            footprint by up to 40%.
          </p>

          {/* CTA Buttons */}
          <div
            ref={ctaRef}
            className='flex flex-col sm:flex-row gap-4 justify-center'
          >
            <Button
              size='lg'
              className='bg-[var(--gold)] text-black hover:bg-[var(--gold-dark)] h-12 px-8'
              asChild
            >
              <Link href='/get-started'>
                Start Free Trial
                <ArrowRight className='ml-2 h-4 w-4' />
              </Link>
            </Button>
            <Button
              size='lg'
              variant='outline'
              className='h-12 px-8 bg-transparent'
              asChild
            >
              <Link href='/demo'>Watch Demo</Link>
            </Button>
          </div>

          <div className='mt-20 grid grid-cols-2 md:grid-cols-4 gap-8'>
            {[
              { value: "2.5M+", label: "Hours Saved" },
              { value: "40%", label: "Carbon Reduced" },
              { value: "85+", label: "Countries" },
              { value: "98%", label: "Customer Satisfaction" },
            ].map((stat, index) => (
              <div key={index} className='text-center'>
                <div className='text-3xl md:text-4xl font-bold text-[var(--gold)] mb-2'>
                  {stat.value}
                </div>
                <div className='text-sm text-muted-foreground'>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className='absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none' />
    </section>
  );
}
