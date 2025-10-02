import { GraduationCap, Calendar } from "lucide-react"

const education = [
  {
    degree: "Ph.D. in Computer Science",
    status: "In Progress",
    institution: "Hassan II University",
    location: "Casablanca, Morocco",
    period: "2022 — Present",
    focus: "Deep Learning & NLP for chatbot adaptability and emotional intelligence in LLMs",
    publications: [
      "Chatbots in Education (ESRI-AI 2023)",
      "Empathy in Banking Chatbots (TIM'24 2024)",
      "Emotional Intelligence in LLMs (IC3CS 2025)",
      "Fine-Tuning Methods for Emotional Intelligence in LLMs (ISDA 2025, Springer)",
    ],
  },
  {
    degree: "Master's in Big Data & Data Science",
    institution: "Hassan II University",
    location: "Casablanca, Morocco",
    period: "2020 — 2022",
    thesis: "OCR System for Financial Document Verification (Checkinfo)",
  },
  {
    degree: "Bachelor's in Database, Mathematics & Computer Science",
    institution: "Hassan II University",
    location: "Casablanca, Morocco",
    period: "2017 — 2020",
    thesis:
      "Smart Campus Attendance System — Developed an IoT-based student attendance tracking solution using Arduino and Android integration, automating presence detection via NFC/Bluetooth smart cards.",
  },
]

export function Education() {
  return (
    <section id="education" className="py-20 lg:py-28">
      <div className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight text-foreground lg:text-4xl">Education</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>
        <div className="space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="space-y-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-semibold text-card-foreground">{edu.degree}</h3>
                      {edu.status && (
                        <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                          {edu.status}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      <GraduationCap className="h-4 w-4" />
                      <span className="font-medium text-primary">{edu.institution}</span>
                      <span>•</span>
                      <span>{edu.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{edu.period}</span>
                  </div>
                </div>
                {edu.focus && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-card-foreground">Research Focus:</p>
                    <p className="text-pretty text-card-foreground/90 leading-relaxed">{edu.focus}</p>
                  </div>
                )}
                {edu.publications && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-card-foreground">Publications:</p>
                    <ul className="space-y-2 text-pretty text-card-foreground/90 leading-relaxed">
                      {edu.publications.map((pub, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                          <span>{pub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {edu.thesis && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-card-foreground">Thesis:</p>
                    <p className="text-pretty text-card-foreground/90 leading-relaxed">{edu.thesis}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
