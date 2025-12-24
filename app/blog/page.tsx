import { MainLayout } from "@/components/main-layout"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Calendar, Clock } from "lucide-react"

export default function BlogPage() {
  const posts = [
    {
      title: "Building Scalable SaaS: Lessons from 50K Users",
      excerpt:
        "Key insights and strategies we learned while scaling our platform to serve over 50,000 active users worldwide.",
      date: "Jan 15, 2025",
      readTime: "8 min read",
      category: "Engineering",
    },
    {
      title: "The Future of Enterprise Software",
      excerpt: "Exploring emerging trends and technologies shaping the next generation of business applications.",
      date: "Jan 10, 2025",
      readTime: "6 min read",
      category: "Industry",
    },
    {
      title: "Security Best Practices for Modern Teams",
      excerpt: "A comprehensive guide to implementing robust security measures in your organization's workflow.",
      date: "Jan 5, 2025",
      readTime: "10 min read",
      category: "Security",
    },
    {
      title: "Maximizing Team Productivity with Automation",
      excerpt: "How to identify opportunities for automation and streamline your team's daily operations.",
      date: "Dec 28, 2024",
      readTime: "7 min read",
      category: "Productivity",
    },
    {
      title: "API Design Principles for Enterprise Applications",
      excerpt: "Best practices for designing robust, scalable APIs that stand the test of time.",
      date: "Dec 20, 2024",
      readTime: "12 min read",
      category: "Engineering",
    },
    {
      title: "Customer Success Stories: Fortune 500 Edition",
      excerpt: "How enterprise organizations are transforming their operations with our platform.",
      date: "Dec 15, 2024",
      readTime: "5 min read",
      category: "Case Studies",
    },
  ]

  return (
    <MainLayout>
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Latest from{" "}
              <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] bg-clip-text text-transparent">
                Our Blog
              </span>
            </h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Insights, updates, and best practices from the Luxerium team.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {posts.map((post, index) => (
              <Link key={index} href={`/blog/${index + 1}`}>
                <Card className="p-6 h-full hover:border-[var(--gold)] transition-colors group cursor-pointer bg-card">
                  <div className="flex items-center gap-2 text-xs text-[var(--gold)] mb-3">
                    <span>{post.category}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-[var(--gold)] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
