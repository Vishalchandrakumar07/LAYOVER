"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageCircle, X } from "lucide-react"
import { useState } from "react"

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Chat Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 rounded-full w-14 h-14 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg z-40"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 w-80 bg-card border-border shadow-xl z-50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg text-card-foreground">Hi there! 👋</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)} className="h-8 w-8 p-0">
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">How can we help you today?</p>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start text-left bg-transparent">
                Ask a question
              </Button>
              <Button variant="outline" className="w-full justify-start text-left bg-transparent">
                Get started
              </Button>
              <Button variant="outline" className="w-full justify-start text-left bg-transparent">
                Contact us
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}
