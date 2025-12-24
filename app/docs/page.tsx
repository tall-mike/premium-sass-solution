import { MainLayout } from "@/components/main-layout"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Book, Code, Wrench, Puzzle } from "lucide-react"

export default function DocsPage() {
  const sections = [
    {
      icon: Book,
      title: "Getting Started",
      description: "Learn the basics and get up and running in minutes",
      links: ["Quick Start", "Installation", "Basic Concepts", "First Project"],
    },
    {
      icon: Code,
      title: "API Reference",
      description: "Complete documentation for all API endpoints and SDKs",
      links: ["REST API", "GraphQL API", "WebHooks", "Authentication"],
    },
    {
      icon: Wrench,
      title: "Guides & Tutorials",
      description: "Step-by-step guides for common use cases and workflows",
      links: ["Team Setup", "Integrations", "Automation", "Best Practices"],
    },
    {
      icon: Puzzle,
      title: "Integrations",
      description: "Connect with your favorite tools and services",
      links: ["Slack", "GitHub", "Jira", "Salesforce"],
    },
  ]

  return (
    <MainLayout>
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] bg-clip-text text-transparent">
                Documentation
              </span>
            </h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Everything you need to know about building with Luxerium.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {sections.map((section, index) => {
              const Icon = section.icon
              return (
                <Card key={index} className="p-8 hover:border-[var(--gold)] transition-colors bg-card">
                  <div className="w-12 h-12 rounded-lg bg-[var(--gold)]/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-[var(--gold)]" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-2">{section.title}</h3>
                  <p className="text-muted-foreground mb-6 text-sm leading-relaxed">{section.description}</p>
                  <ul className="space-y-2">
                    {section.links.map((link, idx) => (
                      <li key={idx}>
                        <Link
                          href={`/docs/${link.toLowerCase().replace(/\s+/g, "-")}`}
                          className="text-sm hover:text-[var(--gold)] transition-colors"
                        >
                          {link} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Card>
              )
            })}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
