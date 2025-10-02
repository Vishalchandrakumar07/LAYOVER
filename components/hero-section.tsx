"use client"

import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export function HeroSection() {
  const openGetStarted = () => {
    try {
      window.dispatchEvent(new CustomEvent("open-get-started-form"))
    } catch {
      const trigger = document.querySelector("[data-get-started-trigger]") as HTMLElement | null
      if (trigger) trigger.click()
    }
  }

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-gray-50 to-white pt-20">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* LEFT SIDE */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight text-balance">
                Creating Digital Experiences That Matter
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed text-pretty max-w-lg">
                We craft beautiful, functional, and meaningful digital solutions that help businesses connect with their
                audiences in authentic ways.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={openGetStarted}
                size="lg"
                className="bg-[#1abc9c] text-white hover:bg-[#16a085] px-8 py-3 text-lg font-medium rounded-lg shadow-lg hover:shadow-xl transition-all"
                aria-label="Start your journey by opening the get started form"
              >
                Start Your Journey
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="text-center sm:text-left">
                <div className="text-2xl font-bold text-gray-900">150+</div>
                <div className="text-sm text-gray-600 font-medium">Projects Completed</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-2xl font-bold text-gray-900">98%</div>
                <div className="text-sm text-gray-600 font-medium">Client Satisfaction</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-2xl font-bold text-gray-900">24/7</div>
                <div className="text-sm text-gray-600 font-medium">Support Available</div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - CENTERED DASHBOARD CARD */}
          <div className="relative flex justify-center">
            <div className="relative">
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 max-w-md">
                <div className="space-y-6">
                  <div className="bg-gray-900 rounded-lg p-4 shadow-lg">
                    <div className="bg-[#1abc9c] h-32 rounded-md flex items-center justify-center">
                      <div className="text-white text-sm font-medium">Dashboard</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-400 rounded-full flex items-center justify-center">
                      <div className="w-12 h-12 bg-white rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <div className="h-3 bg-gray-200 rounded mb-2"></div>
                      <div className="h-3 bg-gray-100 rounded w-3/4"></div>
                    </div>
                  </div>
                </div>

                {/* Decorative blobs */}
                <div className="absolute -bottom-4 -left-4 w-12 h-16 bg-green-500 rounded-full opacity-20"></div>
                <div className="absolute -top-2 -right-2 w-8 h-12 bg-green-400 rounded-full opacity-30"></div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -left-8 bg-white px-4 py-2 rounded-full shadow-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">✨ Innovation</span>
              </div>
              <div className="absolute top-1/3 -right-12 bg-white px-4 py-2 rounded-full shadow-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">🤝 Collaboration</span>
              </div>
              <div className="absolute -bottom-8 right-8 bg-white px-4 py-2 rounded-full shadow-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700">⭐ Excellence</span>
              </div>

              {/* Decorative dots */}
              <div className="absolute top-12 -left-6 w-4 h-4 bg-[#1abc9c] rounded-full opacity-60"></div>
              <div className="absolute bottom-16 -right-4 w-6 h-6 bg-orange-400 rounded-full opacity-40"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
