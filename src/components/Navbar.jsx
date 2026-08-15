import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Moon, Sun, Menu, X } from 'lucide-react'
import profileImage from '../AdnanAvatar.jpg'
import { useScrollPastHero } from '../hooks/useScrollPastHero'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

const sectionIds = ['home', 'about', 'skills', 'experience', 'projects', 'github-activity', 'services', 'contact']

export default function Navbar({ isDarkMode, setIsDarkMode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const pastHero = useScrollPastHero()

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35
      let current = sections[0]?.id
      for (const section of sections) {
        if (section.offsetTop <= scrollPos) {
          current = section.id
        }
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const smoothScrollTo = (e, targetId) => {
    e.preventDefault()
    setIsOpen(false)
    document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${
        isScrolled
          ? 'bg-background/80 dark:bg-background-dark/80 border-border dark:border-border-dark'
          : 'bg-transparent border-transparent'
      }`}
    >
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gradient origin-left"
        style={{ scaleX: progress }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a
            href="#home"
            onClick={(e) => smoothScrollTo(e, '#home')}
            className="flex items-center gap-2.5 font-heading text-lg font-bold text-ink dark:text-ink-dark"
          >
            <span className="relative w-8 h-8 flex-shrink-0">
              <motion.img
                src={profileImage}
                alt="Adnan Naeem"
                initial={false}
                animate={{ opacity: pastHero ? 1 : 0, scale: pastHero ? 1 : 0.6 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="absolute inset-0 w-8 h-8 rounded-full object-cover border-2 border-primary/40"
              />
              <motion.div
                initial={false}
                animate={{ opacity: pastHero ? 1 : 0, scale: pastHero ? 1 : 0.6 }}
                transition={{ duration: 0.3, ease: 'easeOut', delay: pastHero ? 0.1 : 0 }}
                className="group absolute -bottom-0.5 -right-0.5"
              >
                <span className="relative flex h-2.5 w-2.5 cursor-pointer">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500 border-2 border-background dark:border-background-dark" />
                </span>
                <div className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap px-3 py-1.5 rounded-lg bg-ink dark:bg-surface-dark text-background dark:text-ink-dark text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  Available for freelance work
                </div>
              </motion.div>
            </span>
            <span>Adnan<span className="gradient-text">.</span>Naeem</span>
          </a>

          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => smoothScrollTo(e, link.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-ink dark:text-ink-dark'
                      : 'text-muted dark:text-muted-dark hover:text-ink dark:hover:text-ink-dark'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-2 left-0 right-0 h-0.5 bg-brand-gradient rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              )
            })}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-lg card card-hover text-muted dark:text-muted-dark"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-lg card text-muted dark:text-muted-dark"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg card text-muted dark:text-muted-dark"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className="md:hidden overflow-hidden bg-background dark:bg-background-dark border-t border-border dark:border-border-dark"
      >
        <div className="px-4 py-4 flex flex-col space-y-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => smoothScrollTo(e, link.href)}
              className="px-3 py-3 rounded-lg text-sm font-medium text-muted dark:text-muted-dark hover:bg-surface-hover dark:hover:bg-surface-hover-dark hover:text-ink dark:hover:text-ink-dark transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </motion.div>
    </nav>
  )
}
