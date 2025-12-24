import { MainLayout } from "@/components/main-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { MessageCircle, Mail, Book, Phone } from "lucide-react"

export default function SupportPage() {
  return (
    <MainLayout>
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              How Can We{" "}
              <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] bg-clip-text text-transparent">
                Help?
              </span>
            </h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Our support team is here to help you succeed. Reach out anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="p-8 bg-card">
              <div className="w-12 h-12 rounded-lg bg-[var(--gold)]/10 flex items-center justify-center mb-4">
                <MessageCircle className="h-6 w-6 text-[var(--gold)]" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Live Chat</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Chat with our support team in real-time. Available 24/7 for all customers.
              </p>
              <Button className="bg-[var(--gold)] text-black hover:bg-[var(--gold-dark)]">Start Chat</Button>
            </Card>

            <Card className="p-8 bg-card">
              <div className="w-12 h-12 rounded-lg bg-[var(--gold)]/10 flex items-center justify-center mb-4">
                <Mail className="h-6 w-6 text-[var(--gold)]" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Email Support</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Send us an email and we'll get back to you within 24 hours.
              </p>
              <Button variant="outline" className="bg-transparent" asChild>
                <Link href="mailto:support@luxerium.com">Send Email</Link>
              </Button>
            </Card>

            <Card className="p-8 bg-card">
              <div className="w-12 h-12 rounded-lg bg-[var(--gold)]/10 flex items-center justify-center mb-4">
                <Book className="h-6 w-6 text-[var(--gold)]" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Documentation</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Browse our comprehensive docs and guides to find answers quickly.
              </p>
              <Button variant="outline" className="bg-transparent" asChild>
                <Link href="/docs">View Docs</Link>
              </Button>
            </Card>

            <Card className="p-8 bg-card">
              <div className="w-12 h-12 rounded-lg bg-[var(--gold)]/10 flex items-center justify-center mb-4">
                <Phone className="h-6 w-6 text-[var(--gold)]" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Phone Support</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Enterprise customers can reach us by phone Monday-Friday, 9am-5pm PST.
              </p>
              <Button variant="outline" className="bg-transparent">
                Call Us
              </Button>
            </Card>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
