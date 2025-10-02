import { Mail, Phone, Linkedin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card/50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Mohammed KASBOUYA</h3>
            <p className="text-pretty text-sm text-muted-foreground leading-relaxed">
              Data Science & AI Specialist passionate about building intelligent systems and teaching the next
              generation of ML practitioners.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Contact</h3>
            <div className="space-y-3">
              <a
                href="mailto:kasbouyamohammed1@gmail.com"
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4" />
                kasbouyamohammed1@gmail.com
              </a>
              <a
                href="tel:+212649482667"
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4" />
                +212 649482667
              </a>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/mohammed-kasbouya/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background transition-colors hover:border-primary hover:bg-primary/10"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:kasbouyamohammed1@gmail.com"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background transition-colors hover:border-primary hover:bg-primary/10"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          © {currentYear} Mohammed KASBOUYA. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
