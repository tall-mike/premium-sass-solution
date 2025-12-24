import { MainLayout } from "@/components/main-layout"
import { Card } from "@/components/ui/card"
import { Shield, Lock, FileCheck, Eye } from "lucide-react"

export default function SecurityPage() {
  const securityFeatures = [
    {
      icon: Shield,
      title: "Enterprise-Grade Security",
      description:
        "Your data is protected with industry-leading security measures including encryption, compliance certifications, and regular audits.",
    },
    {
      icon: Lock,
      title: "Data Encryption",
      description: "All data is encrypted at rest and in transit using AES-256 encryption and TLS 1.3 protocols.",
    },
    {
      icon: FileCheck,
      title: "Compliance Certifications",
      description: "We maintain SOC 2 Type II, ISO 27001, GDPR, and HIPAA compliance certifications.",
    },
    {
      icon: Eye,
      title: "Privacy Controls",
      description: "Full control over your data with comprehensive privacy settings and data residency options.",
    },
  ]

  return (
    <MainLayout>
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Security{" "}
              <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] bg-clip-text text-transparent">
                First
              </span>
            </h1>
            <p className="text-lg text-muted-foreground text-pretty">
              We take security seriously. Your data is protected with best-in-class security measures.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {securityFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="p-8 bg-card">
                  <div className="w-12 h-12 rounded-lg bg-[var(--gold)]/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-[var(--gold)]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
