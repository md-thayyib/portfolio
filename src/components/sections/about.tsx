import { MapPin } from 'lucide-react'

import { SITE } from '@/data/site'
import { SectionHeading } from '@/components/section-heading'

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="container">
        <SectionHeading index="01" title="about" />

        <div className="mt-10 grid gap-10 md:grid-cols-[2fr_1fr]">
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {SITE.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-card p-6 font-mono text-sm">
            <p className="text-muted-foreground">// quick facts</p>
            <dl className="mt-4 space-y-3">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">role</dt>
                <dd className="text-right text-foreground">{SITE.role}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">company</dt>
                <dd className="text-right text-foreground">{SITE.company}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">location</dt>
                <dd className="flex items-center gap-1 text-right text-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  {SITE.location}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
