import { Calendar } from "lucide-react"

const projects = [
  {
    title: "OCR System for Document Verification",
    company: "Checkinfo",
    location: "Casablanca, Morocco",
    period: "Mar 2022 — Aug 2022",
    description: [
      "Built an OCR system with deep learning to extract and validate information from checks and ID cards.",
      "Integrated a NoSQL database to optimize data storage and retrieval.",
      "Applied machine learning and computer vision for financial document verification.",
    ],
  },
  {
    title: "Cyberattack Detection in Real Time",
    company: "Hassan II University",
    location: "Casablanca, Morocco",
    period: "Dec 2020 — Feb 2021",
    description: [
      "Designed a real-time machine learning pipeline for cyberattack detection using behavioral analysis.",
      "Improved resilience by optimizing resource allocation algorithms, reducing system downtime by 20%.",
      "Led a team of 8, ensuring on-time project delivery and effective collaboration.",
    ],
  },
  {
    title: "Demand Forecasting with Deep Learning",
    company: "Hassan II University",
    location: "Casablanca, Morocco",
    period: "Jul 2021 — Sep 2021",
    description: [
      "Built an LSTM forecasting model for pharmaceutical supply chain, achieving 90% accuracy.",
      "Reduced forecasting error rate by 5%, enabling more precise inventory planning.",
      "Published results in 2022 (International Journal of Intelligent Engineering & Systems).",
    ],
  },
  {
    title: "Distributed Data Processing with Apache Flink & Hadoop",
    company: "Hassan II University",
    location: "Casablanca, Morocco",
    period: "Nov 2020 — Jan 2021",
    description: [
      "Deployed a distributed big data environment using Apache Flink & Hadoop for real-time and batch processing.",
      "Increased data throughput efficiency under high workloads by 15% through optimized algorithms.",
      "Strengthened expertise in data pipeline development, data wrangling, and scalable architectures.",
    ],
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-28">
      <div className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight text-foreground lg:text-4xl">Project Experience</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-card-foreground">{project.title}</h3>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-medium text-primary">{project.company}</span>
                    <span>•</span>
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{project.period}</span>
                  </div>
                </div>
                <ul className="space-y-2 text-pretty text-card-foreground/90 leading-relaxed">
                  {project.description.map((desc, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                      <span>{desc}</span>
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
