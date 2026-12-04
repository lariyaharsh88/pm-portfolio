import { Container } from "@/components/ui/Container"
import { site } from "@/lib/site"

const facts = [
  { label: "Location", text: "India (IST, UTC+5:30)" },
  { label: "Relocation", text: "Open to international relocation for the right opportunity" },
  { label: "Preferred locations", text: "UAE (Dubai, Abu Dhabi) · Singapore · Ireland · Netherlands · Germany · Australia" },
  { label: "Work authorization", text: "Indian citizen, based in India. Requires employer-sponsored work authorization for international relocation." },
  { label: "Working arrangements", text: "Comfortable with distributed international teams; 2–4 hours of overlap with European or US time zones when required." },
] as const

export function International() {
  return (
    <section id="international" className="scroll-mt-28 py-12 md:py-16">
      <Container>
        <div className="border-t border-border pt-10">
          <p className="font-mono text-xs tracking-[0.16em] text-muted uppercase">International Opportunities</p>
          <dl className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="mt-1 text-fg">{fact.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-fg">
            Open to international opportunities –{" "}
            <a href={site.emailLink} className="underline decoration-accent underline-offset-4">
              Let&apos;s connect.
            </a>{" "}
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="ml-2 text-sm text-muted underline decoration-border underline-offset-4 hover:text-fg">
              LinkedIn ↗
            </a>
          </p>
        </div>
      </Container>
    </section>
  )
}
