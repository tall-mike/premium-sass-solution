import { Card } from "@/components/ui/card"
import { Code, Layers, Boxes, Network } from "lucide-react"

export function ProductShowcase() {
  const products = [
    {
      icon: Code,
      title: "Developer Platform",
      description:
        "Comprehensive APIs, SDKs, and documentation to build powerful integrations and custom applications.",
      features: ["REST & GraphQL APIs", "SDKs in 8 languages", "WebHooks", "CLI Tools"],
    },
    {
      icon: Layers,
      title: "Infrastructure",
      description: "Enterprise-grade infrastructure with global reach, automatic scaling, and built-in redundancy.",
      features: ["Multi-region deployment", "Auto-scaling", "Load balancing", "99.9% SLA"],
    },
    {
      icon: Boxes,
      title: "Data Management",
      description: "Powerful data storage, processing, and analytics capabilities to unlock insights from your data.",
      features: ["Real-time databases", "Data warehousing", "ETL pipelines", "ML integration"],
    },
    {
      icon: Network,
      title: "Workflow Engine",
      description: "Build complex automation workflows with our visual builder and powerful execution engine.",
      features: ["Visual builder", "Conditional logic", "Error handling", "Monitoring"],
    },
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, index) => {
            const Icon = product.icon
            return (
              <Card key={index} className="p-8 hover:border-[var(--gold)] transition-colors bg-card">
                <div className="w-12 h-12 rounded-lg bg-[var(--gold)]/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-[var(--gold)]" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{product.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{product.description}</p>
                <ul className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
