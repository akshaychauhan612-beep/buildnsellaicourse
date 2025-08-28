import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQSection() {
  const faqs = [
    {
      question: "Do I need any technical or coding experience?",
      answer:
        "Absolutely not! This course is designed for complete beginners. We use no-code tools and provide step-by-step guidance. Many of our most successful students started with zero technical background.",
    },
    {
      question: "How quickly can I start making money?",
      answer:
        "Most students land their first client within 30-60 days. The fastest student made $5K in their first week. Results depend on how quickly you implement the strategies, but the system is designed for rapid deployment.",
    },
    {
      question: "What if I don't have time to build agents myself?",
      answer:
        "The course includes white-label and outsourcing strategies. You can hire developers to build while you focus on sales and client relationships. We show you exactly how to manage this process profitably.",
    },
    {
      question: "Is the AI agent market too saturated?",
      answer:
        "We're still in the early stages! 91% of companies use AI agents, but most are basic. There's massive demand for sophisticated, custom solutions. The market is projected to grow 46% annually through 2032.",
    },
    {
      question: "What kind of support do I get?",
      answer:
        "You get lifetime access to our private community, weekly live Q&A sessions, direct instructor access, and comprehensive video tutorials. Plus, we update the content regularly as AI technology evolves.",
    },
    {
      question: "What if this doesn't work for me?",
      answer:
        "We offer a 7 day money-back guarantee. If you're not completely satisfied or don't see the value, we'll refund every penny. No questions asked. Your success is our priority.",
    },
  ]

  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Frequently Asked Questions</h2>
          <p className="text-xl text-blue-200">Everything you need to know before getting started</p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-2 border-blue-400/30 rounded-lg px-6 bg-white/5 backdrop-blur-sm"
            >
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-blue-300 text-white">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-blue-100 leading-relaxed pt-2">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
