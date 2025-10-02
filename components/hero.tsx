import Image from "next/image"

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                Data Science & AI Specialist
              </div>
              <h1 className="text-balance text-5xl font-bold tracking-tight text-foreground lg:text-6xl">
                Mohammed KASBOUYA
              </h1>
              <p className="text-pretty text-xl text-muted-foreground leading-relaxed">
                Building intelligent systems • Teaching ML • Delivering business impact
              </p>
            </div>
            <p className="text-pretty text-lg text-muted-foreground leading-relaxed">
              Data Scientist and PhD Researcher specializing in Machine Learning, NLP, and Generative AI, with 3+ years
              of hands-on experience across academia and industry.
            </p>
          </div>
          <div className="relative">
            <div className="relative aspect-square overflow-hidden rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-primary/10 to-transparent">
              <Image src="./profile.png" alt="Mohammed KASBOUYA" fill className="object-cover" priority />
            </div>
            <div className="absolute -bottom-6 -right-6 -z-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -top-6 -left-6 -z-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
