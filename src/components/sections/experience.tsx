import { SectionHeading } from '@/components/section-heading'
import { Badge } from '@/components/ui/badge'
import { EXPERIENCE } from '@/data/site'

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="container">
        <SectionHeading
          index="04"
          title="experience"
          description="// where I've worked and studied"
        />

        <ol className="mt-10 space-y-10 border-l border-border pl-8">
          {EXPERIENCE.map((item) => (
            <li key={`${item.role}-${item.org}`} className="relative">
              <span
                className="absolute -left-[calc(2rem+4.5px)] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary"
                aria-hidden
              />

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-foreground">
                  {item.role} <span className="text-muted-foreground">· {item.org}</span>
                </h3>
                <div className="flex items-center gap-2">
                  {item.current && (
                    <Badge variant="default" className="text-[10px]">
                      current
                    </Badge>
                  )}
                  <span className="font-mono text-xs text-muted-foreground">{item.period}</span>
                </div>
              </div>

              <ul className="mt-3 space-y-1.5">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="text-primary">›</span>
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
