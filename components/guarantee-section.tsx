export function GuaranteeSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 text-balance">
            Our Bold 7-Day, No-Questions-Asked Guarantee
          </h2>

          <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-primary/20">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-6xl">🛡️</span>
              </div>

              <div className="text-left space-y-4">
                <h3 className="text-2xl font-bold text-gray-900">100% Risk-Free Investment</h3>

                <p className="text-lg text-gray-700 leading-relaxed">
                  Try the complete AI Agent Blueprint for a full 7 days. If you don't see a clear path to building your
                  first profitable AI agent, or if you're not completely satisfied for any reason, simply email us and
                  we'll refund every penny.
                </p>

                <p className="text-lg text-gray-700 leading-relaxed">
                  <strong>No questions asked. No hoops to jump through. No hassle.</strong>
                </p>

                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <p className="text-green-800 font-semibold">
                    ✅ Keep all the bonuses even if you refund - that's how confident we are in this system.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="space-y-3">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">⚡</span>
              </div>
              <h4 className="font-bold text-gray-900">Instant Access</h4>
              <p className="text-gray-600 text-sm">Get immediate access to all modules and bonuses after payment</p>
            </div>

            <div className="space-y-3">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">🔒</span>
              </div>
              <h4 className="font-bold text-gray-900">Secure Payment</h4>
              <p className="text-gray-600 text-sm">Protected by Razorpay's industry-leading security standards</p>
            </div>

            <div className="space-y-3">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">♾️</span>
              </div>
              <h4 className="font-bold text-gray-900">Lifetime Access</h4>
              <p className="text-gray-600 text-sm">Keep access forever, including all future updates and additions</p>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
            <p className="text-lg text-yellow-800 font-semibold text-center">
              The only risk is missing out on the AI revolution while others build profitable agent businesses.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
