import { SectionHeading } from '@/components/section-heading'
import { Badge } from '@/components/ui/badge'
import { SKILLS } from '@/data/site'

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="container">
        <SectionHeading
          index="03"
          title="skills"
          description="// tools and technologies I work with regularly"
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((group) => (
            <div key={group.label} className="rounded-lg border border-border bg-card p-6">
              <p className="font-mono text-sm text-primary">{group.label}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge key={skill} variant="outline">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
