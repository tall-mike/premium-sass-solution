"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { Shield, Zap, Users, Database } from "lucide-react"

const featureTabs = [
  {
    value: "security",
    label: "Security",
    icon: Shield,
    features: [
      {
        title: "End-to-End Encryption",
        description: "Military-grade encryption for all your data in transit and at rest.",
      },
      { title: "SSO Integration", description: "Seamless single sign-on with all major identity providers." },
      { title: "Audit Logs", description: "Complete visibility into all actions with comprehensive audit trails." },
      { title: "Role-Based Access", description: "Granular permissions to control who can access what." },
    ],
  },
  {
    value: "performance",
    label: "Performance",
    icon: Zap,
    features: [
      { title: "Global CDN", description: "Lightning-fast content delivery from edge locations worldwide." },
      { title: "Auto-Scaling", description: "Automatically scale resources based on demand." },
      { title: "99.9% Uptime", description: "Enterprise-grade reliability you can count on." },
      { title: "Real-Time Sync", description: "Instant data synchronization across all devices." },
    ],
  },
  {
    value: "collaboration",
    label: "Collaboration",
    icon: Users,
    features: [
      { title: "Team Workspaces", description: "Organize projects and collaborate seamlessly with your team." },
      { title: "Live Comments", description: "Real-time commenting and feedback on any resource." },
      { title: "Version Control", description: "Track changes and revert to previous versions instantly." },
      { title: "Activity Feed", description: "Stay updated with real-time notifications of team activity." },
    ],
  },
  {
    value: "data",
    label: "Data & Analytics",
    icon: Database,
    features: [
      { title: "Advanced Reporting", description: "Generate detailed reports with customizable metrics and KPIs." },
      { title: "Data Export", description: "Export your data in multiple formats including CSV, JSON, and XML." },
      { title: "Custom Dashboards", description: "Build personalized dashboards with drag-and-drop widgets." },
      { title: "AI Insights", description: "Get intelligent recommendations powered by machine learning." },
    ],
  },
]

export function FeaturesTabs() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <Tabs defaultValue="security" className="w-full">
          <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-2 md:grid-cols-4 h-auto gap-2 bg-transparent">
            {featureTabs.map((tab) => {
              const Icon = tab.icon
              return (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="flex flex-col md:flex-row items-center gap-2 py-3 data-[state=active]:bg-[var(--gold)] data-[state=active]:text-black"
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-xs md:text-sm">{tab.label}</span>
                </TabsTrigger>
              )
            })}
          </TabsList>

          {featureTabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="mt-12">
              <div className="grid md:grid-cols-2 gap-6">
                {tab.features.map((feature, index) => (
                  <Card key={index} className="p-6 hover:border-[var(--gold)] transition-colors bg-card">
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
