import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink } from 'lucide-react'
import profileImage from '../AdnanAvatar.jpg'
import { achievements } from '../data/achievements'
import AnimatedCounter from './AnimatedCounter'
import { useScrollPastHero } from '../hooks/useScrollPastHero'

const roles = ['Full-Stack Developer', 'SaaS Architect', 'API Specialist', 'Freelance Engineer']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const pastHero = useScrollPastHero()

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length)
    }, 2600)
    return () => clearInterval(interval)
  }, [])

  const smoothScrollTo = (e, targetId) => {
    e.preventDefault()
    document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="home" className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-primary/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-accent/20 rounded-full blur-3xl animate-blob [animation-delay:4s]" />
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[auto_1fr] gap-10 lg:gap-16 items-start">
          <div id="hero-photo-anchor" className="flex flex-col items-center lg:sticky lg:top-28 lg:w-56 h-52 sm:h-60 lg:h-72">
            {!pastHero && (
              <div className="flex flex-col items-center">
                <div className="relative">
                  <div className="absolute -inset-2 bg-brand-gradient rounded-full blur-xl opacity-40" />
                  <motion.img
                    src={profileImage}
                    alt="Adnan Naeem"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="relative w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 rounded-full object-cover shadow-xl border-4 border-surface dark:border-surface-dark"
                  />
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 card rounded-full"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                  <span className="text-sm font-medium text-muted dark:text-muted-dark whitespace-nowrap">Available for freelance work</span>
                </motion.div>
              </div>
            )}
          </div>

          <div className="text-center lg:text-left pt-2 lg:pt-6">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-heading font-bold mb-4 text-balance"
              style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4rem)', lineHeight: 1.1 }}
            >
              <span className="text-ink dark:text-ink-dark">Hi, I'm </span>
              <span className="gradient-text">Adnan Naeem</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center font-mono text-base sm:text-lg text-primary mb-6"
            >
              <span aria-live="polite">{roles[roleIndex]}</span>
              <span className="animate-pulse ml-0.5">_</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-lg sm:text-xl mb-10 max-w-xl mx-auto lg:mx-0 text-muted dark:text-muted-dark text-balance"
            >
              I build scalable web applications and SaaS products for clients worldwide —
              combining technical excellence with clear communication.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-16"
            >
              <a
                href="#projects"
                onClick={(e) => smoothScrollTo(e, '#projects')}
                className="inline-flex items-center justify-center px-8 py-3 bg-brand-gradient text-white rounded-lg font-medium transition-transform hover:scale-105"
              >
                View My Work
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a
                href="https://www.upwork.com/freelancers/~018b51cc99d6a5ca68"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 card card-hover font-medium text-ink dark:text-ink-dark"
              >
                <ExternalLink className="mr-2 h-5 w-5" />
                Upwork Profile
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {achievements.map(({ label, value, icon: Icon }) => (
                <div key={label} className="card card-hover rounded-xl p-4 text-center lg:text-left">
                  <Icon className="h-5 w-5 text-primary mb-2 mx-auto lg:mx-0" />
                  <div className="font-heading text-2xl font-bold text-ink dark:text-ink-dark">
                    <AnimatedCounter value={value} />
                  </div>
                  <div className="text-xs text-muted dark:text-muted-dark">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
