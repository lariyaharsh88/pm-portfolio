import Link from "next/link"
import { Container } from "@/components/ui/Container"
import { roles } from "@/content/experience"

// A 30-second summary for recruiters: roles, then skills grouped the way hiring teams scan them.
// Every item is taken from src/content/experience.ts; nothing here is new.
const skills = [
  { title: "Product", items: ["Product ownership & roadmap", "Discovery & prioritization", "PRDs & user stories", "A/B testing & experimentation", "0→1 launches"] },
  { title: "Technical", items: ["APIs & integrations", "CMS & workflow automation", "Technical & programmatic SEO", "Data pipelines & web scraping", "Agile / Scrum, UAT"] },
  { title: "AI", items: ["LLM APIs & prompt design", "RAG & grounding with citations", "Structured outputs", "AI evals", "AI-assisted coding"] },
  { title: "Analytics", items: ["SQL & Python", "GA4 custom reports", "Looker Studio", "Search Console", "Metrics & OKRs"] },
] as const

export function AtAGlance() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <p className="font-mono text-xs tracking-[0.16em] text-muted uppercase">At a glance</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-2xl text-fg">Experience</h2>
            <ol className="mt-5 border-l border-border">
              {roles.map((role) => (
                <li key={`${role.company}-${role.title}`} className="relative pb-5 pl-5 last:pb-0">
                  <span aria-hidden className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full border border-border bg-bg" />
                  <p className="text-fg">{role.title}</p>
                  <p className="text-sm text-muted">
                    {role.company} · {role.dates}
                  </p>
                </li>
              ))}
            </ol>
            <Link href="/experience" className="mt-5 inline-block text-sm text-fg underline decoration-border underline-offset-4 hover:decoration-accent">
              Full experience →
            </Link>
          </div>
          <div>
            <h2 className="text-2xl text-fg">Skills</h2>
            <div className="mt-5 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {skills.map((group) => (
                <div key={group.title}>
                  <h3 className="font-mono text-xs tracking-[0.14em] text-accent-ink uppercase">{group.title}</h3>
                  <ul className="mt-3 grid gap-1.5 text-sm text-muted">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
