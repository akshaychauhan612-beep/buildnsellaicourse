"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden min-h-screen">
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-30">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: "30px 30px",
              animation: "gridMove 15s linear infinite",
            }}
          />
        </div>

        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(99, 102, 241, 0.2) 1px, transparent 1px),
                linear-gradient(90deg, rgba(99, 102, 241, 0.2) 1px, transparent 1px)
              `,
              backgroundSize: "15px 15px",
              animation: "gridMove 25s linear infinite reverse",
            }}
          />
        </div>

        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="geometric" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
                <polygon points="100,20 180,60 180,140 100,180 20,140 20,60" fill="rgba(59,130,246,0.15)" />
                <polygon points="50,10 130,50 130,130 50,170 -30,130 -30,50" fill="rgba(99,102,241,0.1)" />
                <polygon points="150,10 230,50 230,130 150,170 70,130 70,50" fill="rgba(139,92,246,0.1)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#geometric)" />
          </svg>
        </div>

        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-transparent transform rotate-45 rounded-lg"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-indigo-500/15 to-transparent transform -rotate-12 rounded-lg"></div>
        <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-gradient-to-br from-purple-500/10 to-transparent transform rotate-12 rounded-lg"></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-gradient-to-br from-blue-400/20 to-transparent transform -rotate-45 rounded-lg"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="text-center space-y-8 mb-12">
          <Badge
            variant="secondary"
            className="font-semibold px-6 py-2 bg-blue-500/20 text-white border-blue-400/30 leading-7 tracking-wide text-xl"
          >
            💰 Don't miss the AI rush opportunity
          </Badge>

          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight">
            Build & Sell AI Agents
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              That Generate ₹2 Lakhs+ Monthly
            </span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto text-pretty px-4">
            Learn fast. Build faster. Start Selling.
            <strong className="text-blue-300"> No coding experience required.</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
          {/* Video Section - Left on desktop, larger (2 columns) */}
          <div className="order-1 lg:col-span-2">
            <div className="bg-black/30 backdrop-blur-md rounded-2xl p-6 border border-blue-400/20">
              <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl flex items-center justify-center border border-blue-400/20">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-blue-500/30 rounded-full flex items-center justify-center mx-auto">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-white/80 text-base font-medium">Watch: How I Built My First $10K/Month AI Agent</p>
                  <p className="text-white/60 text-sm">[Video player will be embedded here]</p>
                </div>
              </div>
            </div>
          </div>

          {/* Price Section - Right on desktop, smaller (1 column) */}
          <div className="order-2 lg:col-span-1 space-y-6">
            <div className="bg-blue-900/30 backdrop-blur-md rounded-2xl p-6 border border-blue-400/20">
              <div className="text-center space-y-4">
                <p className="text-sm text-white/80">Regular Price:</p>
                <p className="text-2xl text-white/60 line-through">₹8,999</p>
                <p className="text-sm text-blue-300 font-semibold">Limited Time Offer:</p>
                <p className="text-3xl font-bold text-blue-300">₹1,499</p>
                <p className="text-sm text-white/70">Save ₹7,500 Today!</p>
              </div>
            </div>

            <div className="space-y-4">
              <Button
                size="lg"
                className="
                  btn-shine btn-glow relative group
                  bg-gradient-to-r from-blue-500 to-cyan-500
                  hover:from-blue-600 hover:to-cyan-600
                  text-white text-base px-6 py-3 h-auto font-semibold w-full
                  ring-1 ring-cyan-300/40 border border-white/10
                  transition-all duration-200
                "
                onClick={() => window.open("https://razorpay.me/your-payment-link", "_blank")}
              >
                <span className="relative z-10">🎯 Get Access - ₹1,499</span>
              </Button>
              <p className="text-xs text-white/80 text-center">
                ⏰ <strong>Limited Time:</strong> 72 hours left
              </p>
            </div>

            <div className="bg-blue-900/20 backdrop-blur-sm rounded-xl p-4 border border-blue-400/10">
              <div className="space-y-2 text-xs text-white/90">
                <div className="flex items-center gap-2">
                  <span className="text-blue-300">✓</span>
                  7-Day Money-Back Guarantee
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-300">✓</span>
                  Lifetime Access & Updates
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-300">✓</span>
                  Private Community Access
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(30px, 30px); }
        }
      `}</style>
    </section>
  )
}
