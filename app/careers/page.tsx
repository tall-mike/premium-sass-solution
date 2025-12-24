import { MainLayout } from "@/components/main-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { MapPin, Clock, ArrowRight } from "lucide-react"

export default function CareersPage() {
  const openings = [
    {
      title: "Senior Full Stack Engineer",
      location: "San Francisco, CA",
      type: "Full-time",
      department: "Engineering",
    },
    {
      title: "Product Designer",
      location: "Remote",
      type: "Full-time",
      department: "Design",
    },
    {
      title: "Customer Success Manager",
      location: "New York, NY",
      type: "Full-time",
      department: "Customer Success",
    },
    {
      title: "DevOps Engineer",
      location: "San Francisco, CA",
      type: "Full-time",
      department: "Engineering",
    },
    {
      title: "Sales Development Representative",
      location: "Remote",
      type: "Full-time",
      department: "Sales",
    },
    {
      title: "Technical Writer",
      location: "Remote",
      type: "Contract",
      department: "Marketing",
    },
  ]

  const benefits = [
    "Competitive salary and equity",
    "Comprehensive health insurance",
    "401(k) with company match",
    "Unlimited PTO",
    "Remote work options",
    "Learning & development budget",
    "Latest equipment",
    "Team offsites",
  ]

  return (
    <MainLayout>
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Join Our{" "}
              <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] bg-clip-text text-transparent">
                Team
              </span>
            </h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Help us build the future of enterprise software. We're always looking for talented people to join our
              mission.
            </p>
          </div>

          {/* Benefits */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">Why Work With Us</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {benefits.map((benefit, index) => (
                <Card key={index} className="p-4 text-center bg-card">
                  <p className="text-sm">{benefit}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Open Positions */}
          <div>
            <h2 className="text-3xl font-bold text-center mb-8">Open Positions</h2>
            <div className="max-w-4xl mx-auto space-y-4">
              {openings.map((job, index) => (
                <Card
                  key={index}
                  className="p-6 hover:border-[var(--gold)] transition-colors group cursor-pointer bg-card"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-[var(--gold)] transition-colors">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {job.type}
                        </span>
                        <span>{job.department}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="group-hover:text-[var(--gold)]">
                      <ArrowRight className="h-5 w-5" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <p className="text-muted-foreground mb-4">
                {"Don't see a position that fits? We'd still love to hear from you."}
              </p>
              <Button variant="outline" className="bg-transparent" asChild>
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
