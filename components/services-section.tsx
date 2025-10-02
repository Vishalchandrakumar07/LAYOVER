import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe, Zap, ShoppingCart, Share2, Brain, Settings, CreditCard, Megaphone, Headphones } from "lucide-react"

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description: "Custom websites built for performance, scalability, and modern design.",
  },
  {
    icon: Zap,
    title: "Website Enhancement",
    description: "Upgrade and optimize your existing websites for speed, UX, and functionality.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Solution",
    description: "Build secure, scalable, and user-friendly online stores to grow your sales.",
  },
  {
    icon: Share2,
    title: "Social Commerce",
    description: "Integrate shopping experiences across social platforms to boost engagement and revenue.",
  },
  {
    icon: Brain,
    title: "AI Solution",
    description: "Intelligent tools and automation to enhance decision-making, analytics, and efficiency.",
  },
  {
    icon: Settings,
    title: "Automation Enhancement",
    description: "Streamline processes and reduce manual effort with smart automation systems.",
  },
  {
    icon: CreditCard,
    title: "Payment & Logistics",
    description: "Seamless payment gateways and logistics integrations for smooth business operations.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description: "Strategies and campaigns to drive traffic, leads, and conversions online.",
  },
  {
    icon: Headphones,
    title: "Service & Support",
    description: "Reliable ongoing support to ensure your systems run efficiently and securely.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-10 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-2xl animate-float-slow" />
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-gradient-to-r from-teal-400/20 to-green-400/20 rounded-full blur-xl animate-float-medium" />
        <div className="absolute top-1/2 left-1/2 w-16 h-16 border-2 border-teal-300/30 rotate-45 animate-spin-slow" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance animate-on-scroll gradient-text">
            Services & Products
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed animate-on-scroll">
            We provide a comprehensive range of digital solutions to help businesses innovate, grow, and succeed. From
            building websites to deploying AI, our expertise spans the entire digital ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-white border-gray-200 hover:shadow-xl transition-all duration-500 hover-lift hover-glow animate-on-scroll group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-purple-500/10 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <service.icon className="h-12 w-12 text-[#1abc9c] mb-4 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <CardTitle className="text-gray-900 group-hover:text-[#1abc9c] transition-colors duration-300">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-pretty group-hover:text-gray-700 transition-colors duration-300">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
