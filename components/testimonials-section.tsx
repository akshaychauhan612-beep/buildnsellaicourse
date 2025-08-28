import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Former Marketing Manager",
      avatar: "/indian-woman-professional.png",
      content:
        "I went from zero AI knowledge to ₹12L/month in 4 months. The step-by-step system is incredible - I built 3 profitable agents for local businesses in Mumbai.",
      revenue: "₹12L/month",
    },
    {
      name: "Arjun Patel",
      role: "Ex-Software Developer",
      avatar: "/indian-man-professional.png",
      content:
        "This course paid for itself in the first week. I'm now running a 6-figure AI agency with 15 recurring clients across Delhi and Bangalore. The community support is unmatched.",
      revenue: "₹35L/month",
    },
    {
      name: "Sneha Gupta",
      role: "Small Business Owner",
      avatar: "/indian-businesswoman-professional.png",
      content:
        "I was skeptical about AI, but this course made it so simple. Now I have 5 AI agents generating passive income while I focus on scaling my textile business in Jaipur.",
      revenue: "₹6L/month",
    },
  ]

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">Real Students, Real Results</h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Join hundreds of Indian entrepreneurs who've transformed their lives with AI agents
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-2 hover:border-emerald-500/50 transition-all duration-300 bg-white/80 backdrop-blur-sm hover:shadow-xl"
            >
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center mb-6">
                  <Avatar className="h-12 w-12 mr-4 ring-2 ring-emerald-200">
                    <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback className="bg-gradient-to-br from-emerald-400 to-teal-500 text-white">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>

                <blockquote className="text-gray-700 mb-4 leading-relaxed text-sm sm:text-base">
                  "{testimonial.content}"
                </blockquote>

                <div className="text-emerald-600 font-bold text-lg">Now earning: {testimonial.revenue}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
