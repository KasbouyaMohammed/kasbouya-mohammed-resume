const skillCategories = [
  {
    title: "Programming & Data",
    skills: ["Python", "SQL", "NoSQL (MongoDB)", "Supabase", "Git/GitHub"],
  },
  {
    title: "Machine Learning & AI",
    skills: ["TensorFlow", "PyTorch", "NLP", "Generative AI", "OCR", "Computer Vision", "Time Series Forecasting"],
  },
  {
    title: "Data Analysis & Visualization",
    skills: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Power BI", "Excel"],
  },
  {
    title: "Soft Skills",
    skills: ["Leadership", "Mentorship", "Technical Training", "Simplifying AI for Non-Technical Audiences"],
  },
  {
    title: "Languages",
    skills: ["Arabic (Native)", "French (Professional)", "English (Professional/Academic)"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight text-foreground lg:text-4xl">Skills & Expertise</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
