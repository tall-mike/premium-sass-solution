import { MainLayout } from "@/components/main-layout"
import { Card } from "@/components/ui/card"
import { Target, Leaf, Brain, Heart } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Brain,
      title: "Innovation First",
      description:
        "We leverage cutting-edge AI and machine learning to solve real business problems and unlock human potential.",
    },
    {
      icon: Leaf,
      title: "Sustainable Impact",
      description:
        "Every automation we build considers environmental impact. Technology should help heal, not harm our planet.",
    },
    {
      icon: Heart,
      title: "Human-Centered",
      description: "Automation should free people to do meaningful work. We put humans first, technology second.",
    },
    {
      icon: Target,
      title: "Results-Driven",
      description: "We measure success by the time we save you and the positive impact we create together.",
    },
  ]

  return (
    <MainLayout>
      <div className="absolute inset-0 z-0 opacity-10 dark:opacity-5">
        <img
          src="/sustainable-technology-green-office-environme.jpg"
          alt="Sustainable technology"
          className="w-full h-full object-cover"
        />
      </div>
      <section className="pt-32 pb-20 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              About{" "}
              <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] bg-clip-text text-transparent">
                NexaFlow
              </span>
            </h1>
            <p className="text-lg text-muted-foreground text-pretty">
              We're on a mission to transform how businesses work by combining intelligent automation with environmental
              responsibility.
            </p>
          </div>

          <div className="max-w-4xl mx-auto mb-20">
            <Card className="p-8 md:p-12 bg-card">
              <h2 className="text-3xl font-bold mb-4">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  NexaFlow was founded in 2021 by a team of AI researchers and sustainability advocates who saw an
                  opportunity to tackle two critical challenges: business inefficiency and climate change.
                </p>
                <p>
                  We realized that the same workflows causing burnout in offices were also generating massive carbon
                  footprints through inefficient processes, redundant systems, and energy waste. What if we could build
                  automation that solved both problems at once?
                </p>
                <p>
                  Today, NexaFlow serves over 12,000 companies worldwide, from climate-focused startups to Fortune 500
                  enterprises committed to net-zero goals. Our platform has helped automate over 2.5 million hours of
                  work while reducing collective carbon emissions by 180,000 metric tons.
                </p>
                <p>
                  We're backed by leading climate-tech VCs and employ a global team of 150+ engineers, data scientists,
                  and sustainability experts across offices in San Francisco, Amsterdam, and Singapore.
                </p>
              </div>
            </Card>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <Card key={index} className="p-8 hover:border-[var(--gold)] transition-colors bg-card">
                    <div className="w-12 h-12 rounded-lg bg-[var(--gold)]/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-[var(--gold)]" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
