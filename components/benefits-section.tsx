import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function BenefitsSection() {
  const benefits = [
    {
      icon: "🎯",
      title: "Complete Business System",
      description: "From idea to $10K/month in 90 days. Get the exact blueprint used by successful AI entrepreneurs.",
    },
    {
      icon: "🚀",
      title: "No-Code AI Development",
      description:
        "Build sophisticated AI agents without writing a single line of code. Perfect for non-technical founders.",
    },
    {
      icon: "💰",
      title: "Multiple Revenue Streams",
      description:
        "SaaS subscriptions, one-time sales, consulting, and white-label opportunities. Diversify your income.",
    },
    {
      icon: "📈",
      title: "Scalable Business Model",
      description: "Create once, sell forever. AI agents work 24/7 generating recurring revenue while you sleep.",
    },
    {
      icon: "🎓",
      title: "Expert-Led Training",
      description: "Learn from entrepreneurs who've built and sold AI companies for millions. Get insider strategies.",
    },
    {
      icon: "🤝",
      title: "Private Mastermind",
      description:
        "Join 500+ successful AI entrepreneurs. Network, collaborate, and grow together in our exclusive community.",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Everything You Need to Build a<span className="text-primary block">Profitable AI Agent Business</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Stop struggling with scattered tutorials and incomplete courses. Get the complete system that's generated
            over $50M in student revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <CardTitle className="text-xl font-bold text-foreground">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
