import { ExternalLink } from 'lucide-react'

import { GithubIcon } from '@/components/icons'
import { SectionHeading } from '@/components/section-heading'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { PROJECTS, type Project } from '@/data/site'
import { cn } from '@/lib/utils'

const statusStyles: Record<Project['status'], string> = {
  Live: 'text-primary',
  'In progress': 'text-amber-500 dark:text-amber-400',
  Archived: 'text-muted-foreground',
}

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container">
        <SectionHeading
          index="02"
          title="projects"
          description="// a selection of things I've built and shipped"
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((project) => (
            <Card
              key={project.title}
              className="group flex flex-col justify-between transition-colors hover:border-primary/50"
            >
              <div>
                <CardHeader className="flex-row items-start justify-between space-y-0">
                  <CardTitle className="font-mono text-base">{project.title}</CardTitle>
                  <span
                    className={cn(
                      'flex items-center gap-1.5 font-mono text-xs',
                      statusStyles[project.status],
                    )}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {project.status}
                  </span>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </div>

              <CardFooter className="gap-4">
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-sm text-foreground transition-colors hover:text-primary"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    live
                  </a>
                )}
                {project.repoHref && (
                  <a
                    href={project.repoHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-sm text-foreground transition-colors hover:text-primary"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    source
                  </a>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
