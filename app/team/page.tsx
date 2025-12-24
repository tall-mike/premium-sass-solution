import { MainLayout } from "@/components/main-layout"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function TeamPage() {
  const team = [
    { name: "Sarah Chen", role: "CEO & Co-founder", initials: "SC" },
    { name: "Michael Roberts", role: "CTO & Co-founder", initials: "MR" },
    { name: "Emily Thompson", role: "VP of Engineering", initials: "ET" },
    { name: "James Wilson", role: "VP of Product", initials: "JW" },
    { name: "Lisa Anderson", role: "VP of Sales", initials: "LA" },
    { name: "David Martinez", role: "VP of Customer Success", initials: "DM" },
  ]

  return (
    <MainLayout>
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Meet Our{" "}
              <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] bg-clip-text text-transparent">
                Team
              </span>
            </h1>
            <p className="text-lg text-muted-foreground text-pretty">
              We're a diverse team of builders, designers, and thinkers united by our passion for creating exceptional
              software.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="p-6 text-center hover:border-[var(--gold)] transition-colors bg-card">
                <Avatar className="w-20 h-20 mx-auto mb-4 bg-[var(--gold)]/10">
                  <AvatarFallback className="text-[var(--gold)] text-xl font-semibold">
                    {member.initials}
                  </AvatarFallback>
                </Avatar>
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
