import { type FormEvent, useState } from 'react'
import { Mail, Send } from 'lucide-react'

import { GithubIcon, LinkedinIcon, XIcon } from '@/components/icons'
import { SectionHeading } from '@/components/section-heading'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { SITE, SOCIALS } from '@/data/site'

const socialIcons: Record<string, typeof GithubIcon> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  'X / Twitter': XIcon,
}

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'a visitor'}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="py-24">
      <div className="container">
        <SectionHeading
          index="06"
          title="contact"
          description="// have a project in mind? let's talk"
        />

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="name" className="font-mono text-xs text-muted-foreground">
                  name
                </label>
                <Input
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="email" className="font-mono text-xs text-muted-foreground">
                  email
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@example.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="font-mono text-xs text-muted-foreground">
                message
              </label>
              <Textarea
                id="message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project..."
              />
            </div>

            <Button type="submit" className="w-full sm:w-auto">
              <Send className="h-4 w-4" />
              Send message
            </Button>
          </form>

          <div className="flex flex-col gap-4">
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-3 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/50"
            >
              <Mail className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">Email</p>
                <p className="font-mono text-sm text-muted-foreground">{SITE.email}</p>
              </div>
            </a>

            {SOCIALS.map((social) => {
              const Icon = socialIcons[social.label] ?? Mail
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/50"
                >
                  <Icon className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{social.label}</p>
                    <p className="font-mono text-sm text-muted-foreground">
                      {social.href.replace('https://', '')}
                    </p>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
