import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "John Doe",
    title: "CEO, TechCorp",
    content:
      "The team helped us launch our e-commerce platform quickly and efficiently. Their expertise in AI and automation is top-notch!",
  },
  {
    name: "Jane Smith",
    title: "Founder, Creative Solutions",
    content:
      "They provided exceptional digital solutions for our business services. Professional, creative, and results-driven!",
  },
  {
    name: "Mark Lee",
    title: "CTO, InnovateX",
    content: "From website enhancement to AI integration, they exceeded our expectations at every step.",
  },
  {
    name: "Emily Roberts",
    title: "Head of Digital, ShopSmart",
    content: "Their e-commerce and social commerce solutions transformed our online business. Highly recommended!",
  },
  {
    name: "David Kumar",
    title: "Entrepreneur",
    content: "Smart technology, modern design, and measurable impact—this team delivers on all fronts.",
  },
]

export function TestimonialsSection() {
  return (
    <section id="client-review" className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-16 left-16 w-28 h-28 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-float-medium" />
        <div className="absolute bottom-32 right-12 w-20 h-20 bg-gradient-to-r from-teal-400/20 to-blue-400/20 rounded-full blur-lg animate-float-fast" />
        <div className="absolute top-1/3 right-1/4 w-12 h-12 border-2 border-purple-300/30 rounded-full animate-pulse-slow" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance animate-on-scroll gradient-text">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty animate-on-scroll">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-white border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-500 hover-lift group animate-on-scroll relative overflow-hidden"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                <Quote className="h-12 w-12 text-[#1abc9c]" />
              </div>

              <CardContent className="p-6 relative z-10">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-[#1abc9c] text-[#1abc9c] group-hover:scale-110 transition-transform duration-300"
                      style={{ transitionDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>

                <p className="text-gray-900 mb-4 text-pretty leading-relaxed group-hover:text-gray-800 transition-colors duration-300 relative">
                  "{testimonial.content}"
                </p>

                <div className="border-t border-gray-100 pt-4 mt-4">
                  <p className="font-semibold text-gray-900 group-hover:text-[#1abc9c] transition-colors duration-300">
                    {testimonial.name}
                  </p>
                  <p className="text-gray-600 text-sm">{testimonial.title}</p>
                </div>
              </CardContent>

              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
