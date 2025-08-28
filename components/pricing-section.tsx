"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function PricingSection() {
  const features = [
    "Complete AI Agent Business Blueprint",
    "50+ Hours of Expert Video Training",
    "No-Code Agent Development Tools",
    "Ready-to-Use Agent Templates",
    "Client Acquisition Strategies",
    "Pricing & Packaging Frameworks",
    "Legal & Business Setup Guide",
    "Private Mastermind Community",
    "Weekly Live Q&A Sessions",
    "Lifetime Updates & New Content",
    "30-Day Money-Back Guarantee",
    "Direct Access to Instructors",
  ]

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Badge variant="secondary" className="mb-6 text-lg px-6 py-2">
          🔥 Limited Time Offer
        </Badge>

        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
          Get Everything You Need for
          <span className="block text-secondary">Less Than One Client Payment</span>
        </h2>

        <Card className="border-4 border-secondary bg-background text-foreground max-w-2xl mx-auto">
          <CardHeader className="text-center pb-4">
            <div className="flex justify-center items-baseline gap-2 mb-4">
              <span className="text-2xl text-muted-foreground line-through">$1,997</span>
              <span className="text-5xl font-bold text-primary">$497</span>
            </div>
            <CardTitle className="text-2xl">Complete AI Agent Mastery System</CardTitle>
            <p className="text-muted-foreground">Everything you need to build a 6-figure AI agent business</p>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-3 text-left">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="text-primary text-lg">✓</span>
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-6">
              <Button
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-xl py-6 font-bold"
                onClick={() => window.open("https://razorpay.me/your-payment-link", "_blank")}
              >
                🚀 Get Instant Access Now - $497
              </Button>

              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">
                  ⏰ <strong>Price increases to $1,997 in 72 hours</strong>
                </p>
                <p className="text-sm text-muted-foreground">
                  💳 Secure payment via Razorpay • Instant access after payment
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex flex-col items-center">
            <div className="text-3xl mb-2">🛡️</div>
            <div className="font-semibold">30-Day Guarantee</div>
            <div className="text-sm text-primary-foreground/80">Full refund if not satisfied</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl mb-2">⚡</div>
            <div className="font-semibold">Instant Access</div>
            <div className="text-sm text-primary-foreground/80">Start learning immediately</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl mb-2">🔄</div>
            <div className="font-semibold">Lifetime Updates</div>
            <div className="text-sm text-primary-foreground/80">Always current with AI trends</div>
          </div>
        </div>
      </div>
    </section>
  )
}
