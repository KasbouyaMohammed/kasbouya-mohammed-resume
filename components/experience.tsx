import { Briefcase, Calendar } from "lucide-react"

const experiences = [
  {
    title: "Lead Trainer — Data Science & AI",
    company: "Orange Maroc",
    location: "Casablanca, Morocco",
    period: "Jan 2025 — Present",
    type: "Permanent Contract",
    highlights: [
      "Designed, delivered, and supervised 10+ workshops and trainings in Data Science, Machine Learning, and AI, engaging 200+ participants.",
      "Coordinated a 2-month Data & AI bootcamp with 25+ participants; achieved a 90% project completion rate.",
      "Adapted training content to industry needs, ensuring participants gained job-ready skills.",
      "Mentored 20+ students on data-driven projects; several achieved job placements or conference presentations.",
      "Partnered with universities and clubs to launch 3+ innovation initiatives enhancing skills and employability.",
    ],
  },
  {
    title: "Club Coordinator — Data & AI",
    company: "Orange Maroc",
    location: "Casablanca, Morocco",
    period: "Nov 2022 — Dec 2024",
    type: "Interim",
    highlights: [
      "Delivered 30+ technical workshops on Python, Machine Learning, Data Analysis, and Generative AI, reaching 400+ participants with hands-on learning.",
      "Guided interns and students in project implementation; mentored 10+ MSc/BSc projects.",
      "Contributed to community programs promoting digital inclusion and career readiness.",
    ],
  },
  {
    title: "Data Scientist Intern",
    company: "Checkinfo",
    location: "Casablanca, Morocco",
    period: "Mar 2022 — Aug 2022",
    type: "Final Year Master's Project",
    highlights: [
      "Developed an OCR system using Deep Learning to extract information from bank checks & IDs.",
      "Optimized validation pipelines with NoSQL, reducing data retrieval time by 30%.",
      "Improved fraud detection accuracy through integration into financial verification workflows.",
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-28">
      <div className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight text-foreground lg:text-4xl">Experience</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="space-y-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-card-foreground">{exp.title}</h3>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      <Briefcase className="h-4 w-4" />
                      <span className="font-medium text-primary">{exp.company}</span>
                      <span>•</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-start gap-1 lg:items-end">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{exp.period}</span>
                    </div>
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      {exp.type}
                    </span>
                  </div>
                </div>
                <ul className="space-y-2 text-pretty text-card-foreground/90 leading-relaxed">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
