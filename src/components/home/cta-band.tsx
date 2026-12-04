"use client"

import { Magnetic } from "@/components/motion/Magnetic"
import { SplitText } from "@/components/motion/SplitText"
import { Button } from "@/components/ui/Button"
import { Container } from "@/components/ui/Container"
import { site } from "@/lib/site"

export function CtaBand() {
  return (
    <section className="pt-4 pb-16 md:pb-20">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl p-[1.5px]">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-[120%] bg-[conic-gradient(from_0deg,var(--accent),#c4b5fd,#818cf8,var(--accent))] motion-safe:animate-[border-spin_8s_linear_infinite]"
          />
          <div className="relative rounded-[calc(1.5rem-1.5px)] bg-bg-elevated px-6 py-14 sm:px-10 md:px-14 md:py-16">
            <SplitText
              text="Hiring a PM? Let's talk."
              className="max-w-3xl text-4xl text-balance text-fg sm:text-5xl md:text-6xl"
            />
            <p className="mt-5 max-w-2xl text-sm text-muted sm:text-base">
              Based in India (IST, UTC+5:30), with 2–4 hours of overlap with Europe or the US. Open to relocating for
              Product Manager, Senior PM, Product Lead or AI PM roles; I would need employer-sponsored work authorization.{" "}
              <a href="/about#availability" className="text-fg underline decoration-border underline-offset-4 hover:decoration-accent">
                Details
              </a>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <Button href={site.emailLink}>Email</Button>
              </Magnetic>
              <Magnetic>
                <Button href={site.phone} variant="secondary">
                  Call {site.phoneLabel}
                </Button>
              </Magnetic>
              <Magnetic>
                <Button href={site.phone2} variant="secondary">
                  Call {site.phone2Label}
                </Button>
              </Magnetic>
              <Magnetic>
                <Button
                  href={site.whatsapp}
                  variant="secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </Button>
              </Magnetic>
              <Magnetic>
                <Button
                  href={site.linkedin}
                  variant="secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </Button>
              </Magnetic>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
