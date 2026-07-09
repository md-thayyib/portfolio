import { Lock } from 'lucide-react'

import { SectionHeading } from '@/components/section-heading'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BLOG_POSTS } from '@/data/site'

export function Blog() {
  return (
    <section id="blog" className="py-24">
      <div className="container">
        <SectionHeading index="05" title="blog" description="// writing — coming soon" />

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {BLOG_POSTS.map((post) => (
            <Card key={post.title} className="relative overflow-hidden opacity-80">
              <CardHeader className="flex-row items-start justify-between space-y-0">
                <CardTitle className="text-base font-semibold">{post.title}</CardTitle>
                <Lock className="h-4 w-4 text-muted-foreground" aria-hidden />
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <div className="mt-4 flex items-center justify-between">
                  <Badge variant="outline">{post.tag}</Badge>
                  <span className="font-mono text-xs text-muted-foreground">{post.date}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
