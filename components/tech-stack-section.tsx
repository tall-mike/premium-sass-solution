export function TechStackSection() {
  const technologies = ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Kubernetes", "Docker"]

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Built with Modern Technology</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Powered by industry-leading technologies and best practices.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="px-6 py-3 bg-card border border-border rounded-full hover:border-[var(--gold)] transition-colors"
            >
              <span className="text-sm font-medium">{tech}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
