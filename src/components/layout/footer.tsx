import { SITE, SOCIALS } from '@/data/site'

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container flex flex-col items-center justify-between gap-4 py-8 text-sm text-muted-foreground sm:flex-row">
        <p className="font-mono">
          <span className="text-primary/70">#</span> © {new Date().getFullYear().toString()}{' '}
          {SITE.name}
        </p>

        <div className="flex items-center gap-6 font-mono">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-primary"
            >
              {social.label}
            </a>
          ))}
        </div>

        <a href="#top" className="font-mono transition-colors hover:text-primary">
          ↑ back to top
        </a>
      </div>
    </footer>
  )
}
