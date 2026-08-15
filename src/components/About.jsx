import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, MessageCircle, CheckCircle } from 'lucide-react'
import { staggerContainer, fadeUp } from '../lib/motionVariants'

const socials = [
  { href: 'https://github.com/MAdnanNaeem', icon: Github, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/madnannaeem?utm_source=share_via&utm_content=profile&utm_medium=member_android', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://mail.google.com/mail/u/0/?fs=1&to=madnannaeem55@gmail.com&tf=cm', icon: Mail, label: 'Email' },
  { href: 'https://wa.me/923008826610', icon: MessageCircle, label: 'WhatsApp' },
]

const whyWorkWithMe = [
  '100% Client Satisfaction Rate',
  'Fast Response Time & Clear Communication',
  'High-Quality, Clean Code',
  'On-Time Delivery Every Time',
]

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="eyebrow mb-3">01 / About</p>
          <h2 className="section-heading mb-4">My Story</h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer(0.15)}
          className="grid md:grid-cols-2 gap-8 items-stretch"
        >
          <motion.div
            variants={fadeUp}
            className="card p-8 sm:p-10 flex flex-col"
          >
            <p className="text-lg mb-5 text-muted dark:text-muted-dark">
              I'm a full-stack developer with 4 years of professional experience,
              having worked with 10+ clients globally. What started as curiosity
              about how software works turned into a career building scalable web
              applications, multi-tenant SaaS products, and modern digital solutions
              that help businesses grow.
            </p>
            <p className="text-lg mb-8 text-muted dark:text-muted-dark">
              My approach pairs technical excellence with clear communication —
              every project is treated as a long-term relationship built on trust,
              not a one-off transaction.
            </p>
            <blockquote className="border-l-2 border-primary pl-4 mb-8 font-heading text-xl italic text-ink dark:text-ink-dark">
              "Good code ships. Great code ships, scales, and is easy for the next
              developer to understand."
            </blockquote>
            <div className="flex gap-3 mt-auto">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-3 rounded-lg card card-hover text-muted dark:text-muted-dark"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="relative flex">
            <div className="absolute -inset-4 bg-brand-gradient rounded-3xl blur-2xl opacity-20" />
            <div className="relative bg-brand-gradient rounded-2xl p-8 sm:p-10 text-white flex-1 flex flex-col justify-center">
              <h3 className="font-heading text-2xl font-bold mb-6">Why Work With Me?</h3>
              <ul className="space-y-4">
                {whyWorkWithMe.map((item) => (
                  <li key={item} className="flex items-start">
                    <CheckCircle className="h-6 w-6 mr-3 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
