import { useEffect, useRef, useState } from 'react'

import { useTheme } from '@/components/theme-provider'
import { BLOG_POSTS, EXPERIENCE, NAV_LINKS, PROJECTS, SITE, SKILLS, SOCIALS } from '@/data/site'
import { cn } from '@/lib/utils'

type Line = {
  kind: 'prompt' | 'output' | 'error' | 'success'
  text: string
}

const SECTIONS = NAV_LINKS.map((link) => link.label)

const HELP_TEXT = `Available commands:
  whoami                  show role & company
  about                   short bio
  ls                      list sections
  cd <section>            jump to a section (${SECTIONS.join(', ')})
  projects                list project names
  skills                  list skill categories
  experience              list work history
  cat resume              open resume.pdf
  open <github|linkedin>  open a social profile
  theme <dark|light>      switch theme
  date                    print current date & time
  clear                   clear the terminal
  help                    show this list`

function goTo(section: string) {
  document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Terminal() {
  const { theme, setTheme } = useTheme()
  const [history, setHistory] = useState<Line[]>([
    { kind: 'prompt', text: 'whoami' },
    { kind: 'output', text: `${SITE.role} @ ${SITE.company}` },
    { kind: 'output', text: "Type 'help' to see available commands." },
  ])
  const [input, setInput] = useState('')
  const [pastCommands, setPastCommands] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState<number | null>(null)

  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [history])

  function run(raw: string): Line[] {
    const trimmed = raw.trim()
    const [cmd, ...rest] = trimmed.split(/\s+/)
    const arg = rest.join(' ').toLowerCase()

    switch (cmd?.toLowerCase()) {
      case '':
        return []

      case 'help':
        return [{ kind: 'output', text: HELP_TEXT }]

      case 'whoami':
        return [{ kind: 'output', text: `${SITE.role} @ ${SITE.company}` }]

      case 'about':
        goTo('about')
        return [{ kind: 'output', text: SITE.bio[0] }, { kind: 'success', text: '→ about' }]

      case 'ls':
        return [{ kind: 'output', text: SECTIONS.join('  ') }]

      case 'projects':
        goTo('projects')
        return [
          { kind: 'output', text: PROJECTS.map((p) => p.title).join('\n') },
          { kind: 'success', text: '→ projects' },
        ]

      case 'skills':
        return [
          {
            kind: 'output',
            text: SKILLS.map((g) => `${g.label}: ${g.skills.join(', ')}`).join('\n'),
          },
        ]

      case 'experience':
        goTo('experience')
        return [
          {
            kind: 'output',
            text: EXPERIENCE.map((e) => `${e.role} · ${e.org} (${e.period})`).join('\n'),
          },
          { kind: 'success', text: '→ experience' },
        ]

      case 'blog':
        goTo('blog')
        return [
          { kind: 'output', text: BLOG_POSTS.map((b) => b.title).join('\n') },
          { kind: 'success', text: '→ blog' },
        ]

      case 'cd': {
        const target = arg.replace(/^\.?\/+/, '')
        if (!target) return [{ kind: 'error', text: 'cd: missing section. Try `ls`.' }]
        if (!SECTIONS.includes(target)) {
          return [{ kind: 'error', text: `cd: no such section: ${target}. Try \`ls\`.` }]
        }
        goTo(target)
        return [{ kind: 'success', text: `→ ${target}` }]
      }

      case 'cat': {
        if (arg.includes('resume')) {
          window.open(SITE.resumeUrl, '_blank')
          return [{ kind: 'success', text: `opening ${SITE.resumeUrl} ...` }]
        }
        return [{ kind: 'error', text: `cat: ${arg || '(no file)'}: no such file` }]
      }

      case 'open': {
        const social = SOCIALS.find((s) => s.label.toLowerCase().includes(arg))
        if (!social) {
          return [
            {
              kind: 'error',
              text: `open: unknown target "${arg}". Try: ${SOCIALS.map((s) => s.label.toLowerCase()).join(', ')}`,
            },
          ]
        }
        window.open(social.href, '_blank')
        return [{ kind: 'success', text: `opening ${social.href} ...` }]
      }

      case 'theme': {
        if (arg === 'dark' || arg === 'light') {
          setTheme(arg)
          return [{ kind: 'success', text: `theme set to ${arg}` }]
        }
        if (arg === 'toggle' || !arg) {
          const next = theme === 'dark' ? 'light' : 'dark'
          setTheme(next)
          return [{ kind: 'success', text: `theme set to ${next}` }]
        }
        return [
          { kind: 'error', text: `theme: unknown value "${arg}". Use dark, light, or toggle.` },
        ]
      }

      case 'date':
        return [{ kind: 'output', text: new Date().toString() }]

      case 'sudo':
        return [{ kind: 'error', text: "Permission denied: you'll have to ask nicely." }]

      case 'echo':
        return [{ kind: 'output', text: rest.join(' ') }]

      default:
        return [
          {
            kind: 'error',
            text: `command not found: ${cmd}. Type 'help' for a list of commands.`,
          },
        ]
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const cmd = input
    setInput('')
    setHistoryIndex(null)

    if (cmd.trim().toLowerCase() === 'clear') {
      setHistory([])
      return
    }

    const output = run(cmd)
    setHistory((prev) => [...prev, { kind: 'prompt', text: cmd }, ...output])
    if (cmd.trim()) setPastCommands((prev) => [...prev, cmd])
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (pastCommands.length === 0) return
      const nextIndex =
        historyIndex === null ? pastCommands.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(nextIndex)
      setInput(pastCommands[nextIndex])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex === null) return
      const nextIndex = historyIndex + 1
      if (nextIndex >= pastCommands.length) {
        setHistoryIndex(null)
        setInput('')
      } else {
        setHistoryIndex(nextIndex)
        setInput(pastCommands[nextIndex])
      }
    }
  }

  return (
    <div
      className="mt-4 overflow-hidden rounded-lg border border-border bg-card/60 font-mono text-sm shadow-sm"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center gap-2 border-b border-border px-4 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
        <span className="ml-2 text-xs text-muted-foreground">guest@portfolio — bash</span>
      </div>

      <div ref={scrollRef} className="max-h-52 space-y-1 overflow-y-auto px-4 py-3">
        {history.map((line, i) => (
          <div
            key={i}
            className={cn(
              'whitespace-pre-wrap leading-relaxed',
              line.kind === 'prompt' && 'text-foreground',
              line.kind === 'output' && 'text-muted-foreground',
              line.kind === 'error' && 'text-destructive',
              line.kind === 'success' && 'text-primary',
            )}
          >
            {line.kind === 'prompt' ? (
              <>
                <span className="text-primary">$</span> {line.text}
              </>
            ) : (
              line.text
            )}
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-border px-4 py-3"
      >
        <span className="text-primary">$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Portfolio terminal command input"
          placeholder="type 'help'"
          className="flex-1 bg-transparent text-foreground caret-primary outline-none placeholder:text-muted-foreground/60"
        />
      </form>
    </div>
  )
}
