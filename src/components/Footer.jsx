import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

const socials = [
  { href: 'https://github.com/MAdnanNaeem', icon: Github, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/madnannaeem?utm_source=share_via&utm_content=profile&utm_medium=member_android', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://mail.google.com/mail/u/0/?fs=1&to=madnannaeem55@gmail.com&tf=cm', icon: Mail, label: 'Email' },
  { href: 'https://wa.me/923008826610', icon: MessageCircle, label: 'WhatsApp' },
]

export default function Footer() {
  const smoothScrollTo = (e, targetId) => {
    e.preventDefault()
    document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="border-t border-border dark:border-border-dark py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          <div>
            <a href="#home" onClick={(e) => smoothScrollTo(e, '#home')} className="font-heading text-lg font-bold text-ink dark:text-ink-dark">
              Adnan<span className="gradient-text">.</span>Naeem
            </a>
            <p className="text-sm text-muted dark:text-muted-dark mt-2 max-w-xs">
              Full-stack developer building scalable web apps and SaaS products for clients worldwide.
            </p>
          </div>
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">Sections</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => smoothScrollTo(e, link.href)}
                    className="text-sm text-muted dark:text-muted-dark hover:text-ink dark:hover:text-ink-dark transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">Connect</h4>
            <div className="flex gap-3">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-lg card card-hover text-muted dark:text-muted-dark"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-border dark:border-border-dark flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-sm text-muted dark:text-muted-dark">
            © {new Date().getFullYear()} Adnan Naeem. All rights reserved.
          </p>
          <p className="text-xs font-mono text-muted dark:text-muted-dark">
            Built with React &amp; Tailwind
          </p>
        </div>
      </div>
    </footer>
  )
}
