"use client"

import React, { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Internships", href: "#internships" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Certificates", href: "#certificates" },
    { name: "Contact", href: "#contact" },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Logo */}
          <div className="flex-shrink-0 min-w-0">
            <button
              onClick={() => scrollToSection("#home")}
              className="text-lg sm:text-xl font-bold text-foreground hover:text-primary transition-colors whitespace-nowrap truncate"
            >
              Shahnawaz Khan
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-foreground hover:text-primary px-2 xl:px-3 py-2 rounded-md text-xs xl:text-sm font-medium transition-colors whitespace-nowrap"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Theme Toggle and Resume Button */}
          <div className="hidden lg:flex items-center space-x-2 xl:space-x-3 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const link = document.createElement('a')
                link.href = 'https://drive.google.com/file/d/18Txxz6ini_T15Qi8A75P-upLK28v6vIc/view?usp=drivesdk'
                link.target = '_blank'
                link.rel = 'noopener noreferrer'
                link.click()
              }}
            >
              Resume
            </Button>
            <ThemeToggle />
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-2 flex-shrink-0">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              className="h-10 w-10"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden">
          <div className="max-h-[calc(100vh-4rem)] overflow-y-auto px-4 pt-2 pb-4 space-y-1 bg-background/95 backdrop-blur-md border-t border-border shadow-lg">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-foreground hover:text-primary hover:bg-accent/50 flex items-center min-h-[44px] px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors"
              >
                {item.name}
              </button>
            ))}
            <div className="pt-3 mt-2 border-t border-border">
              <Button
                variant="outline"
                className="w-full min-h-[44px]"
                onClick={() => {
                  setIsOpen(false)
                  const link = document.createElement('a')
                  link.href = 'https://drive.google.com/file/d/18Txxz6ini_T15Qi8A75P-upLK28v6vIc/view?usp=drivesdk'
                  link.target = '_blank'
                  link.rel = 'noopener noreferrer'
                  link.click()
                }}
              >
                Resume
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar