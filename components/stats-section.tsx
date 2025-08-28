import { Card, CardContent } from "@/components/ui/card"

export function StatsSection() {
  const stats = [
    {
      number: "$69.06B",
      label: "Market Size by 2032",
      description: "AI Agent market growing 46% annually",
    },
    {
      number: "91%",
      label: "Companies Using AI",
      description: "Organizations already deploying agents",
    },
    {
      number: "$299-1000",
      label: "Monthly Revenue",
      description: "Per AI agent subscription pricing",
    },
    {
      number: "4.8x",
      label: "Average Use Cases",
      description: "Per organization deployment",
    },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            The AI Agent Gold Rush is <span className="text-primary">Happening Now</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            While others are still learning about AI, smart entrepreneurs are already building profitable agent
            businesses
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-2 hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-lg font-semibold text-foreground mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
