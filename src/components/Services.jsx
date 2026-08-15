import { motion } from 'framer-motion'
import { Code2, Layers, Database, Smartphone } from 'lucide-react'
import { staggerContainer, fadeUp } from '../lib/motionVariants'

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Custom websites and web applications built with modern technologies and best practices for performance and scalability.',
  },
  {
    icon: Layers,
    title: 'SaaS Products',
    description: 'Multi-tenant SaaS applications with scalable architecture, user management, and subscription billing systems.',
  },
  {
    icon: Database,
    title: 'API Development',
    description: 'Robust and secure APIs that power your applications with seamless data integration and third-party service connections.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    description: 'Cross-platform mobile applications using React Native and Flutter for iOS and Android devices.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-surface/40 dark:bg-surface-dark/40 section-divider">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="eyebrow mb-3">06 / Services</p>
          <h2 className="section-heading mb-4">Services I Offer</h2>
          <p className="text-lg max-w-2xl mx-auto text-muted dark:text-muted-dark">
            Comprehensive solutions tailored to your needs
          </p>
        </div>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer(0.1)}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map(({ icon: Icon, title, description }) => (
            <motion.div key={title} variants={fadeUp} className="p-8 card card-hover">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-6 bg-primary/10">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-ink dark:text-ink-dark">{title}</h3>
              <p className="text-sm text-muted dark:text-muted-dark">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
