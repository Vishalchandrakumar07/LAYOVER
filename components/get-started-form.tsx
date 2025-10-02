"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { X, ArrowLeft, ArrowRight } from "lucide-react"

interface GetStartedFormProps {
  isOpen: boolean
  onClose: () => void
}

export function GetStartedForm({ isOpen, onClose }: GetStartedFormProps) {

  
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    services: [] as string[],
    fullName: "",
    email: "",
    phone: "",
    company: "",
    preferredTime: "",
    languages: [] as string[],
  })

  const services = [
    "Website Development",
    "Website Enhancement",
    "E-Commerce Solution",
    "Social Commerce",
    "AI Solution",
    "Automation Enhancement",
    "Payment & Logistics",
    "Digital Marketing",
    "Service & Support",
    "Other",
  ]

  

  const languages = ["English", "Tamil", "Telugu", "Hindi"]

  const handleServiceChange = (service: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({ ...prev, services: [...prev.services, service] }))
    } else {
      setFormData((prev) => ({ ...prev, services: prev.services.filter((s) => s !== service) }))
    }
  }

  const handleLanguageChange = (language: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({ ...prev, languages: [...prev.languages, language] }))
    } else {
      setFormData((prev) => ({ ...prev, languages: prev.languages.filter((l) => l !== language) }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    await fetch("https://hook.eu2.make.com/xvgictvmc58ug22eeprltxq9ob18643u", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        services: formData.services.join(", "),
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        preferredTime: formData.preferredTime,
        languages: formData.languages.join(", "),
        submittedAt: new Date().toISOString(),
      }),
    });

    alert("Form submitted successfully!");
    onClose();
    setStep(1);
    setFormData({
      services: [],
      fullName: "",
      email: "",
      phone: "",
      company: "",
      preferredTime: "",
      languages: [],
    });
  } catch (error) {
    console.error("Error submitting form:", error);
    alert("Something went wrong. Please try again.");
  }
};


  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Let's Build Something Amazing Together</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X size={24} />
            </button>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center mb-8">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= 1 ? "bg-[#1abc9c] text-white" : "bg-gray-200 text-gray-600"
              }`}
            >
              1
            </div>
            <div className={`flex-1 h-1 mx-4 ${step >= 2 ? "bg-[#1abc9c]" : "bg-gray-200"}`} />
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= 2 ? "bg-[#1abc9c] text-white" : "bg-gray-200 text-gray-600"
              }`}
            >
              2
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <Label className="text-lg font-semibold text-gray-900 mb-4 block">Service Interested In</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {services.map((service) => (
                      <div key={service} className="flex items-center space-x-3">
                        <Checkbox
                          id={service}
                          checked={formData.services.includes(service)}
                          onCheckedChange={(checked) => handleServiceChange(service, checked as boolean)}
                          className="
                            border-black text-black 
                            data-[state=checked]:bg-[#000a08] 
                            data-[state=checked]:border-[#000a08]
                          "
                        />

                        <Label htmlFor={service} className="text-black-700 cursor-pointer">
                          {service}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={formData.services.length === 0}
                    className="bg-[#1abc9c] hover:bg-[#16a085] text-white px-8 py-3 rounded-lg font-medium flex items-center"
                  >
                    Next
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="fullName" className="text-sm font-medium text-gray-700 mb-2 block">
                      Full Name *
                    </Label>
                    <Input
                      id="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1abc9c] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700 mb-2 block">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1abc9c] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-sm font-medium text-gray-700 mb-2 block">
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1abc9c] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <Label htmlFor="company" className="text-sm font-medium text-gray-700 mb-2 block">
                      Company / Startup Name
                    </Label>
                    <Input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1abc9c] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <Label htmlFor="preferredTime" className="text-sm font-medium text-gray-700 mb-2 block">
                      Preferred Time to Call *
                    </Label>
                    <Input
                      id="preferredTime"
                      type="time"
                      required
                      value={formData.preferredTime}
                      onChange={(e) => setFormData((prev) => ({ ...prev, preferredTime: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1abc9c] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">Preferred Language</Label>
                    <div className="space-y-2">
                      {languages.map((language) => (
                        <div key={language} className="flex items-center space-x-3">
                          <Checkbox
                            id={language}
                            checked={formData.languages.includes(language)}
                            onCheckedChange={(checked) => handleLanguageChange(language, checked as boolean)}
                            className="data-[state=checked]:bg-[#1abc9c] data-[state=checked]:border-[#1abc9c]"
                          />
                          <Label htmlFor={language} className="text-gray-700 cursor-pointer">
                            {language}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <Button
                    type="button"
                    onClick={() => setStep(1)}
                    variant="outline"
                    className="px-8 py-3 rounded-lg font-medium flex items-center border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Previous
                  </Button>
                  <Button
                    type="submit"
                    className="bg-[#1abc9c] hover:bg-[#16a085] text-white px-8 py-3 rounded-lg font-medium"
                  >
                    Submit
                  </Button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
