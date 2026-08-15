import { motion } from 'framer-motion'
import { Globe, Plug, Layers, Users } from 'lucide-react'
import { staggerContainer, fadeUp } from '../lib/motionVariants'

const focusAreas = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Full-stack web apps, e-commerce platforms, and custom solutions built for performance and scale.',
  },
  {
    icon: Plug,
    title: 'API Integration',
    description: 'REST & SOAP APIs, third-party integrations, and webhook-driven systems, tested and documented in Postman.',
  },
  {
    icon: Layers,
    title: 'SaaS & Multi-Tenant Architecture',
    description: 'Multi-tenant applications and subscription-based SaaS products with cloud-native infrastructure.',
  },
  {
    icon: Users,
    title: 'Project Delivery',
    description: 'Agile methodologies, Jira-driven sprints, and close client collaboration from kickoff to launch.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-surface/40 dark:bg-surface-dark/40 section-divider">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="eyebrow mb-3">03 / Focus</p>
          <h2 className="section-heading mb-4">Where I Add Value</h2>
          <p className="text-lg max-w-2xl mx-auto text-muted dark:text-muted-dark">
            The kind of problems clients bring me, and how I solve them
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer(0.1)}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {focusAreas.map(({ icon: Icon, title, description }) => (
            <motion.div key={title} variants={fadeUp} className="p-6 card card-hover">
              <div className="w-12 h-12 rounded-lg bg-brand-gradient flex items-center justify-center mb-5">
                <Icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-ink dark:text-ink-dark">{title}</h3>
              <p className="text-sm text-muted dark:text-muted-dark">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
