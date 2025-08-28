"use client"

import { Button } from "@/components/ui/button"
import { Gift, Zap, Users, FileText } from "lucide-react"

export function ValueStackSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-12">
          <h2 className="text-3xl md:text-5xl font-bold text-balance">The Bonus Bundle You Can’t Miss</h2>

          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Everything you need to build, launch, and scale your AI agent business - valued at over ₹11,500
          </p>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-blue-400/30">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">Main Course: The Complete AI Agent Blueprint</h3>
                  <span className="text-blue-300 font-bold">₹5,000</span>
                </div>
                <p className="text-blue-100">
                  6+ hours of step-by-step video training covering everything from zero-code building to advanced
                  monetization strategies.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-blue-400/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-500 p-2 rounded-lg">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Bonus 1: The Zero-Code Toolkit</h3>
                  </div>
                  <span className="text-blue-300 font-bold">₹2,000</span>
                </div>
                <p className="text-blue-100">
                  50+ drag-and-drop templates, automation workflows, and no-code tools to build agents in minutes.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-blue-400/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-500 p-2 rounded-lg">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Bonus 2: The Client Acquisition System</h3>
                  </div>
                  <span className="text-blue-300 font-bold">₹3,000</span>
                </div>
                <p className="text-blue-100">
                  Proven scripts, email templates, and outreach strategies to land your first clients in 14 days.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-blue-400/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-500 p-2 rounded-lg">
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Bonus 3: The AI Prompt Cheatsheet</h3>
                  </div>
                  <span className="text-blue-300 font-bold">₹1,500</span>
                </div>
                <p className="text-blue-100">
                  200+ high-converting prompts that make your AI agents smarter and more valuable than competitors.
                </p>
              </div>
            </div>

            <div className="lg:sticky lg:top-8">
              <div className="bg-white/15 backdrop-blur-md rounded-3xl p-8 border border-blue-400/40 text-center space-y-6">
                <div className="space-y-2">
                  <p className="text-blue-100">Total Value:</p>
                  <p className="text-3xl font-bold line-through text-blue-200/60">₹11,500</p>
                </div>

                <div className="space-y-2">
                  <p className="text-blue-300 font-semibold">Your Investment Today:</p>
                  <p className="text-5xl font-bold text-blue-300">₹1,499</p>
                  <p className="text-sm text-blue-100">Save ₹10,001 (87% OFF)</p>
                </div>

                <div className="bg-red-500/20 backdrop-blur-sm rounded-xl p-4 border border-red-400/30">
                  <p className="text-sm font-semibold text-red-200">⏰ LIMITED TIME OFFER</p>
                  <p className="text-xs text-red-300">Price increases to ₹8,999 in 72 hours</p>
                </div>

                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 hover:from-blue-600 hover:via-cyan-600 hover:to-blue-700 text-white text-xl px-8 py-6 h-auto font-bold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-blue-400/50"
                  onClick={() => window.open("https://razorpay.me/your-payment-link", "_blank")}
                >
                  <span className="flex items-center gap-2">
                    🚀 Get Everything for ₹1,499
                    <Gift className="w-5 h-5" />
                  </span>
                </Button>

                <div className="space-y-2 text-sm text-blue-100">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-blue-300">✓</span>
                    Instant Access After Payment
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-blue-300">✓</span>
                    7-Day Money-Back Guarantee
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-blue-300">✓</span>
                    Lifetime Updates Included
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
