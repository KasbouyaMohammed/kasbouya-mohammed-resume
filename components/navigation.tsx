"use client"

import { useState, useEffect } from "react"
import { Mail, Linkedin } from "lucide-react"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-lg border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-xl font-bold text-foreground">Mohammed KASBOUYA</div>
          </div>
          <div className="hidden items-center gap-6 md:flex">
            <a href="#about" className="text-sm text-muted-foreground transition-colors hover:text-primary">
              About
            </a>
            <a href="#experience" className="text-sm text-muted-foreground transition-colors hover:text-primary">
              Experience
            </a>
            <a href="#education" className="text-sm text-muted-foreground transition-colors hover:text-primary">
              Education
            </a>
            <a href="#skills" className="text-sm text-muted-foreground transition-colors hover:text-primary">
              Skills
            </a>
            <a href="#projects" className="text-sm text-muted-foreground transition-colors hover:text-primary">
              Projects
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="mailto:kasbouyamohammed1@gmail.com"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/mohammed-kasbouya/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
