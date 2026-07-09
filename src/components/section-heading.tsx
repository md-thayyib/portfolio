import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  index: string
  title: string
  description?: string
  className?: string
}

export function SectionHeading({ index, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-sm text-primary">{index}</span>
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h2>
        <span className="h-px flex-1 bg-border" />
      </div>
      {description && (
        <p className="max-w-2xl font-mono text-sm text-muted-foreground">{description}</p>
      )}
    </div>
  )
}
