"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "A modern, scalable e-commerce solution with AI-powered recommendations and seamless payment integration.",
    image: "/modern-ecommerce-dashboard.png",
    category: "E-Commerce",
    technologies: ["Next.js", "AI", "Stripe", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "AI Analytics Dashboard",
    description: "Intelligent business analytics platform with real-time data visualization and predictive insights.",
    image: "/ai-analytics-dashboard.png",
    category: "AI Solutions",
    technologies: ["React", "Python", "TensorFlow", "D3.js"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "SaaS Management Tool",
    description:
      "Comprehensive business management platform with automation workflows and team collaboration features.",
    image: "/saas-management-dashboard-interface.jpg",
    category: "Business Services",
    technologies: ["Vue.js", "Node.js", "MongoDB", "Redis"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 4,
    title: "Social Commerce App",
    description: "Mobile-first social shopping experience with integrated payment and social sharing capabilities.",
    image: "/social-commerce-mobile-app-interface.jpg",
    category: "Social Commerce",
    technologies: ["React Native", "Firebase", "Stripe", "GraphQL"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 5,
    title: "Marketing Automation",
    description: "AI-driven marketing automation platform with email campaigns and customer journey mapping.",
    image: "/marketing-automation-dashboard.png",
    category: "Digital Marketing",
    technologies: ["Angular", "Python", "AWS", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 6,
    title: "Logistics Platform",
    description: "End-to-end logistics management system with real-time tracking and route optimization.",
    image: "/logistics-tracking-dashboard.png",
    category: "Logistics",
    technologies: ["React", "Node.js", "Maps API", "MySQL"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
]

const categories = [
  "All",
  "E-Commerce",
  "AI Solutions",
  "Business Services",
  "Social Commerce",
  "Digital Marketing",
  "Logistics",
]

export function OurWorkSection() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [showAll, setShowAll] = useState(false)

  const filteredProjects = projects.filter((project) => activeCategory === "All" || project.category === activeCategory)

  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 4)

  return (
    <section id="work" className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500 rounded-full blur-3xl animate-pulse-slow"></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <Badge variant="outline" className="mb-4 text-teal-600 border-teal-200 bg-teal-50">
            Portfolio
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">Our Work</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty">
            Discover how we've helped businesses transform their ideas into successful digital solutions. Each project
            represents our commitment to innovation, quality, and measurable results.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-on-scroll">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={`transition-all duration-300 hover:scale-105 ${
                activeCategory === category
                  ? "bg-teal-600 hover:bg-teal-700 text-white shadow-lg shadow-teal-200"
                  : "hover:bg-teal-50 hover:border-teal-300 hover:text-teal-700"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {displayedProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden animate-on-scroll border border-gray-100 hover:border-teal-200 ${
                project.featured ? "lg:col-span-1" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Project Links */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white">
                    <Github className="w-4 h-4" />
                  </Button>
                </div>

                {/* Category Badge */}
                <Badge className="absolute top-4 left-4 bg-teal-600 hover:bg-teal-700">{project.category}</Badge>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 text-pretty">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-xs bg-gray-50 hover:bg-teal-50 hover:border-teal-200"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Project Actions */}
                <div className="flex gap-3">
                  <Button size="sm" className="bg-teal-600 hover:bg-teal-700 flex-1">
                    View Project
                  </Button>
                  <Button size="sm" variant="outline" className="hover:bg-teal-50 hover:border-teal-300 bg-transparent">
                    <Github className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show More/Less Button */}
        {filteredProjects.length > 4 && (
          <div className="text-center animate-on-scroll">
            <Button
              onClick={() => setShowAll(!showAll)}
              variant="outline"
              size="lg"
              className="hover:bg-teal-50 hover:border-teal-300 hover:text-teal-700 transition-all duration-300 hover:scale-105"
            >
              {showAll ? "Show Less" : `View All ${filteredProjects.length} Projects`}
            </Button>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16 animate-on-scroll">
          <div className="bg-gradient-to-r from-teal-50 to-purple-50 rounded-2xl p-8 border border-teal-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Start Your Project?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Let's discuss how we can bring your vision to life with our proven expertise and innovative approach.
            </p>
            <Button
              size="lg"
              className="bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-200 hover:shadow-xl hover:shadow-teal-300 transition-all duration-300 hover:scale-105"
            >
              Start Your Project
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
