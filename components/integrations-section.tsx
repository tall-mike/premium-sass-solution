export function IntegrationsSection() {
  const integrations = [
    "Slack",
    "GitHub",
    "Jira",
    "Salesforce",
    "Stripe",
    "AWS",
    "Google Cloud",
    "Azure",
    "Zendesk",
    "HubSpot",
    "Notion",
    "Figma",
  ]

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Seamless Integrations</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Connect with all your favorite tools and services. Over 200+ integrations available.
          </p>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {integrations.map((integration, index) => (
            <div
              key={index}
              className="aspect-square bg-card border border-border rounded-lg flex items-center justify-center hover:border-[var(--gold)] transition-colors group"
            >
              <span className="text-sm font-medium group-hover:text-[var(--gold)] transition-colors">
                {integration}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
