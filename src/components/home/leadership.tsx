import Link from "next/link"
import { Container } from "@/components/ui/Container"

// Only facts already stated in the experience section and the KollegeApply case studies.
const scope = [
  { value: "6", label: "product lines owned: SEO platform, lead management, B2B integrations, news portal, CMS" },
  { value: "12+", label: "member tech team led with the tech lead; managed an APM as a direct report" },
  { value: "Founder", label: "direct reporting line, in the senior-most product role, with quarterly product reviews" },
  { value: "~₹20K", label: "a month in team tooling I chose and managed: Claude, Slack and Jira" },
] as const

const decisions = [
  "The product roadmap: I owned it and reviewed it with the Founder",
  "Priorities: I set them; they changed only when the business needed it",
  "Sprint planning and task ownership with the tech lead and team",
  "Discovery, requirements, QA sign-off and release planning",
] as const

const impact = [
  { value: "~75%", label: "smaller operations team needed, while clients grew from ~200 to 600+", href: "/work/lead-management-platform" },
  { value: "60+", label: "enterprise clients on a B2B integration, 261K+ leads routed at 99%+ uptime", href: "/experience" },
  { value: "3.6×", label: "monthly sessions, 94K → 339K peak, on a platform built from scratch", href: "/work/content-growth-platform" },
] as const

export function Leadership() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <p className="font-mono text-xs tracking-[0.16em] text-muted uppercase">Leadership scope</p>
        <h2 className="mt-3 max-w-3xl text-3xl text-fg md:text-5xl">What I owned, and what it changed.</h2>

        <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {scope.map((item) => (
            <div key={item.value} className="rounded-3xl border border-border bg-bg-elevated p-6">
              <dt className="font-heading text-4xl text-fg">{item.value}</dt>
              <dd className="mt-2 text-sm text-muted">{item.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 grid gap-6 md:grid-cols-[1fr_2fr]">
          <div className="rounded-3xl border border-border bg-bg-elevated p-6">
            <h3 className="text-lg text-fg">Decisions I made</h3>
            <ul className="mt-4 grid gap-2 text-sm text-muted">
              {decisions.map((d) => (
                <li key={d}>· {d}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted">Engineering owned architecture and implementation; I owned what got built and why.</p>
          </div>
          <div className="rounded-3xl border border-border bg-bg-elevated p-6">
            <h3 className="text-lg text-fg">Business impact</h3>
            <ul className="mt-4 grid gap-4">
              {impact.map((item) => (
                <li key={item.value}>
                  <Link href={item.href} className="group flex items-baseline gap-4">
                    <span className="w-16 shrink-0 font-mono text-xl text-fg">{item.value}</span>
                    <span className="text-sm text-muted transition-colors group-hover:text-fg">{item.label} →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
