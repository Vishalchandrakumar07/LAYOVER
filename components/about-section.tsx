export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-r from-teal-400/20 to-blue-400/20 rounded-full blur-xl animate-float-slow" />
        <div className="absolute bottom-20 right-20 w-16 h-16 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-float-medium" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 text-balance animate-on-scroll gradient-text">
            About LayOver
          </h2>
          <p className="text-xl text-gray-600 mb-12 text-pretty leading-relaxed animate-on-scroll">
            At LayOver, we turn ideas into reality with smart solutions in AI, E-Commerce, and Digital Services.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center animate-on-scroll hover-lift bg-white rounded-xl p-6 shadow-lg hover-glow">
              <div className="text-6xl font-bold text-[#1abc9c] mb-4 animate-scale-in">1</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI Solutions</h3>
              <p className="text-gray-600 text-pretty">
                Smart automation, analytics, and intelligent tools to power your business.
              </p>
            </div>
            <div
              className="text-center animate-on-scroll hover-lift bg-white rounded-xl p-6 shadow-lg hover-glow"
              style={{ animationDelay: "0.2s" }}
            >
              <div
                className="text-6xl font-bold text-[#1abc9c] mb-4 animate-scale-in"
                style={{ animationDelay: "0.2s" }}
              >
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">E-Commerce Platforms</h3>
              <p className="text-gray-600 text-pretty">
                Scalable, secure, and user-friendly online stores built to sell and grow.
              </p>
            </div>
            <div
              className="text-center animate-on-scroll hover-lift bg-white rounded-xl p-6 shadow-lg hover-glow"
              style={{ animationDelay: "0.4s" }}
            >
              <div
                className="text-6xl font-bold text-[#1abc9c] mb-4 animate-scale-in"
                style={{ animationDelay: "0.4s" }}
              >
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Business Services</h3>
              <p className="text-gray-600 text-pretty">
                Tailored digital solutions to optimize workflows and drive measurable results.
              </p>
            </div>
          </div>

          <p className="text-lg text-gray-600 text-pretty leading-relaxed animate-on-scroll">
            Our mission is simple: help businesses innovate, scale, and succeed through modern design, intelligent
            technology, and measurable results.
          </p>
        </div>
      </div>
    </section>
  )
}
