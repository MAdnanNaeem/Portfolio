import { motion } from 'framer-motion'
import { Mail, MessageCircle, ExternalLink, Github, Linkedin } from 'lucide-react'
import { staggerContainer, fadeUp } from '../lib/motionVariants'

const contactLinks = [
  { href: 'https://mail.google.com/mail/u/0/?fs=1&to=madnannaeem55@gmail.com&tf=cm', icon: Mail, label: 'Email', value: 'madnannaeem55@gmail.com' },
  { href: 'https://wa.me/923008826610', icon: MessageCircle, label: 'WhatsApp', value: '+92 300 8826610' },
  { href: 'https://www.upwork.com/freelancers/~018b51cc99d6a5ca68', icon: ExternalLink, label: 'Upwork', value: 'View Profile' },
  { href: 'https://github.com/MAdnanNaeem', icon: Github, label: 'GitHub', value: 'MAdnanNaeem' },
  { href: 'https://www.linkedin.com/in/madnannaeem?utm_source=share_via&utm_content=profile&utm_medium=member_android', icon: Linkedin, label: 'LinkedIn', value: 'madnannaeem' },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <p className="eyebrow mb-3">07 / Contact</p>
          <h2 className="section-heading mb-4">Let's Build Something</h2>
          <p className="text-lg max-w-2xl mx-auto text-muted dark:text-muted-dark">
            Ready to start your project? Reach out through any platform below.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer(0.06)}
          className="grid sm:grid-cols-2 gap-4 mb-10"
        >
          {contactLinks.map(({ href, icon: Icon, label, value }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              className="flex items-center gap-4 p-5 card card-hover"
            >
              <div className="w-11 h-11 rounded-lg bg-brand-gradient flex items-center justify-center flex-shrink-0">
                <Icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase tracking-wide text-muted dark:text-muted-dark">{label}</div>
                <div className="text-sm font-medium text-ink dark:text-ink-dark">{value}</div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="text-center card p-8 sm:p-10"
        >
          <p className="text-muted dark:text-muted-dark mb-6">
            Available for new projects · Flexible timezone · Quick response time guaranteed
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.upwork.com/freelancers/~018b51cc99d6a5ca68"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3 bg-brand-gradient text-white rounded-lg font-medium transition-transform hover:scale-105"
            >
              Hire Me on Upwork
              <ExternalLink className="ml-2 h-5 w-5" />
            </a>
            <a
              href="https://wa.me/923008826610"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-transform hover:scale-105"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
