"use client"

export function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-teal-400/20 to-blue-400/20 rounded-full blur-xl animate-float-slow" />
      <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-float-medium" />
      <div className="absolute bottom-40 left-1/4 w-20 h-20 bg-gradient-to-r from-green-400/20 to-teal-400/20 rounded-full blur-xl animate-float-fast" />
      <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-full blur-xl animate-float-slow" />

      {/* Geometric shapes */}
      <div className="absolute top-1/3 right-10 w-16 h-16 border-2 border-teal-300/30 rotate-45 animate-spin-slow" />
      <div className="absolute bottom-1/3 left-16 w-12 h-12 border-2 border-purple-300/30 rounded-full animate-pulse-slow" />

      {/* Floating particles */}
      <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-teal-400/40 rounded-full animate-float-particle-1" />
      <div className="absolute top-1/4 left-3/4 w-1.5 h-1.5 bg-blue-400/40 rounded-full animate-float-particle-2" />
      <div className="absolute bottom-1/4 left-1/4 w-2.5 h-2.5 bg-purple-400/40 rounded-full animate-float-particle-3" />
    </div>
  )
}
