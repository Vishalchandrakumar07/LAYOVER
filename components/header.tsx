"use client"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import { GetStartedForm } from "./get-started-form"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isFormOpen, setIsFormOpen] = useState(false)

  useEffect(() => {
    const onOpen = () => setIsFormOpen(true)
    window.addEventListener("open-get-started-form", onOpen)
    return () => window.removeEventListener("open-get-started-form", onOpen)
  }, [])

  return (
    <>
      <header className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100/50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-[#1abc9c] to-[#16a085] bg-clip-text text-transparent">
              LayOver
            </div>

            <nav className="hidden lg:flex items-center space-x-10">
              <a
                href="#home"
                className="text-gray-700 hover:text-[#1abc9c] transition-all duration-300 font-medium relative group"
              >
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1abc9c] transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-[#1abc9c] transition-all duration-300 font-medium relative group"
              >
                About
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1abc9c] transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a
                href="#services"
                className="text-gray-700 hover:text-[#1abc9c] transition-all duration-300 font-medium relative group"
              >
                Services
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1abc9c] transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a
                href="#work"
                className="text-gray-700 hover:text-[#1abc9c] transition-all duration-300 font-medium relative group"
              >
                Our Work
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1abc9c] transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a
                href="#client-review"
                className="text-gray-700 hover:text-[#1abc9c] transition-all duration-300 font-medium relative group"
              >
                Client Review
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1abc9c] transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-[#1abc9c] transition-all duration-300 font-medium relative group"
              >
                Contact
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1abc9c] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </nav>

            <div className="hidden lg:block">
              <Button
                onClick={() => setIsFormOpen(true)}
                data-get-started-trigger
                className="bg-gradient-to-r from-[#1abc9c] to-[#16a085] text-white hover:from-[#16a085] hover:to-[#138d75] px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Get Started
              </Button>
            </div>

            <button
              className="lg:hidden text-gray-700 hover:text-[#1abc9c] transition-colors p-2 rounded-lg hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {isMenuOpen && (
            <nav className="lg:hidden mt-6 pb-6 border-t border-gray-100 pt-6 bg-white/95 backdrop-blur-sm rounded-b-2xl">
              <div className="flex flex-col space-y-6">
                <a href="#home" className="text-gray-700 hover:text-[#1abc9c] transition-colors font-medium py-2">
                  Home
                </a>
                <a href="#about" className="text-gray-700 hover:text-[#1abc9c] transition-colors font-medium py-2">
                  About
                </a>
                <a href="#services" className="text-gray-700 hover:text-[#1abc9c] transition-colors font-medium py-2">
                  Services
                </a>
                <a href="#work" className="text-gray-700 hover:text-[#1abc9c] transition-colors font-medium py-2">
                  Our Work
                </a>
                <a
                  href="#client-review"
                  className="text-gray-700 hover:text-[#1abc9c] transition-colors font-medium py-2"
                >
                  Client Review
                </a>
                <a href="#contact" className="text-gray-700 hover:text-[#1abc9c] transition-colors font-medium py-2">
                  Contact
                </a>
                <Button
                  onClick={() => {
                    setIsFormOpen(true)
                    setIsMenuOpen(false)
                  }}
                  data-get-started-trigger
                  className="bg-gradient-to-r from-[#1abc9c] to-[#16a085] text-white hover:from-[#16a085] hover:to-[#138d75] w-full rounded-full font-semibold py-3 shadow-lg"
                >
                  Get Started
                </Button>
              </div>
            </nav>
          )}
        </div>
      </header>

      <GetStartedForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </>
  )
}
