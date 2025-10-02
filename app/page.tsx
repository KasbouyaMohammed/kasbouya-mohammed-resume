import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Education } from "@/components/education"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <About />
        <Experience />
        <Education />
        <Skills />
        <Projects />
      </div>
      <Footer />
    </main>
  )
}
