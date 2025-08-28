"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Clock } from "lucide-react"

export function FinalCTASection() {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Card className="border-4 border-blue-400 bg-white/95 text-gray-900 shadow-2xl">
          <CardContent className="p-8 sm:p-12">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-6 text-balance">
              Don't Let This Opportunity
              <span className="text-blue-600 block">Pass You By</span>
            </h2>

            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto text-pretty">
              The AI revolution is happening now. While others hesitate, you can position yourself at the forefront of
              the most profitable tech trend in history.
            </p>

            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 sm:p-6 mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-red-600 mb-4 flex items-center justify-center gap-2">
                <Clock className="w-6 h-6" />
                ⚠️ Price Increases in 72 Hours
              </h3>
              <p className="text-gray-700 text-sm sm:text-base">
                This introductory price of ₹1,499 is only available for the next 72 hours. After that, the price goes to
                ₹8,999. Don't miss out on saving ₹7,500.
              </p>
            </div>

            <div className="space-y-6">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 hover:from-blue-600 hover:via-cyan-600 hover:to-blue-700 text-white text-lg sm:text-2xl px-8 sm:px-12 py-4 sm:py-6 h-auto font-bold w-full sm:w-auto transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-blue-500/25 border-2 border-blue-400/50 relative overflow-hidden"
                onClick={() => window.open("https://razorpay.me/your-payment-link", "_blank")}
              >
                <span className="flex items-center gap-3 relative z-10">
                  <Sparkles className="w-6 h-6 animate-pulse" />🎯 Secure Your Spot Now - ₹1,499
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-pulse"></div>
              </Button>

              <div className="text-sm text-gray-600 space-y-1">
                <p>✅ 7-Day Money-Back Guarantee</p>
                <p>✅ Instant Access After Payment</p>
                <p>✅ Lifetime Updates Included</p>
              </div>
            </div>

            <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200">
              <p className="text-gray-600 italic text-sm sm:text-base">
                "The best time to plant a tree was 20 years ago. The second best time is now."
                <br />
                <strong>Start your AI agent business today.</strong>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
