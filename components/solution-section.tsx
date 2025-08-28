export function SolutionSection() {
  return (
    <section className="relative overflow-hidden py-20 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.12) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.12) 1px, transparent 1px)
            `,
            backgroundSize: "28px 28px",
            animation: "gridMove 22s linear infinite",
          }}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="poly-solution" x="0" y="0" width="220" height="220" patternUnits="userSpaceOnUse">
              <polygon points="110,25 190,65 190,155 110,195 30,155 30,65" fill="rgba(34,211,238,0.12)" />
              <polygon points="60,15 140,55 140,145 60,185 -20,145 -20,55" fill="rgba(59,130,246,0.10)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#poly-solution)" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-12">
          <h2 className="text-3xl md:text-5xl font-bold text-balance">
            The Complete AI Agent Blueprint That Solves All of These Problems
          </h2>

          <p className="text-xl max-w-3xl mx-auto text-pretty text-slate-200">
            A step-by-step system that takes you from complete beginner to profitable AI agent entrepreneur in 30 days
            or less.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-blue-400/10 shadow-[0_0_40px_rgba(34,211,238,0.15)] hover:border-blue-400/20 transition">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-primary/80">
                <span className="text-white text-xl">🎯</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Zero-Code AI Agent Builder</h3>
              <p className="text-slate-300">
                Learn the secret drag-and-drop tools that let you build sophisticated AI agents without writing a single
                line of code.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-blue-400/10 shadow-[0_0_40px_rgba(34,211,238,0.15)] hover:border-blue-400/20 transition">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-primary/80">
                <span className="text-white text-xl">💰</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Proven Monetization Strategies</h3>
              <p className="text-slate-300">
                Discover the exact pricing models and sales funnels that generate $299-$1000+ monthly recurring revenue
                per agent.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-blue-400/10 shadow-[0_0_40px_rgba(34,211,238,0.15)] hover:border-blue-400/20 transition">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-primary/80">
                <span className="text-white text-xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Client Acquisition System</h3>
              <p className="text-slate-300">
                Get the exact scripts, templates, and outreach strategies to land your first paying client within 14
                days.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-blue-400/10 shadow-[0_0_40px_rgba(34,211,238,0.15)] hover:border-blue-400/20 transition">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-primary/80">
                <span className="text-white text-xl">🧠</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">AI Prompt Engineering Mastery</h3>
              <p className="text-slate-300">
                Master the psychology of AI prompts that make your agents 10x more intelligent and valuable than
                competitors.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-blue-400/10 shadow-[0_0_40px_rgba(34,211,238,0.15)] hover:border-blue-400/20 transition">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-primary/80">
                <span className="text-white text-xl">📈</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Scale to 6-Figure Business</h3>
              <p className="text-slate-300">
                Learn how to systematically scale from your first $1K month to a $100K+ AI agent empire.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-blue-400/10 shadow-[0_0_40px_rgba(34,211,238,0.15)] hover:border-blue-400/20 transition">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-primary/80">
                <span className="text-white text-xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Done-For-You Templates</h3>
              <p className="text-slate-300">
                Get 50+ proven AI agent templates across the most profitable niches - just customize and deploy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
