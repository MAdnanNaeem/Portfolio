import { motion } from 'framer-motion'
import { skillCategories } from '../data/skills'
import { staggerContainer, fadeUp } from '../lib/motionVariants'

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="eyebrow mb-3">02 / Skills</p>
          <h2 className="section-heading mb-4">Tools of the Trade</h2>
          <p className="text-lg max-w-2xl mx-auto text-muted dark:text-muted-dark">
            Technologies and tools I use to deliver exceptional results
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer(0.1)}
          className="space-y-10"
        >
          {skillCategories.map(({ category, items }) => (
            <motion.div key={category} variants={fadeUp}>
              <h3 className="font-mono text-sm uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
                {category}
              </h3>
              <motion.div
                variants={staggerContainer(0.04)}
                className="flex flex-wrap gap-3"
              >
                {items.map(({ name, icon: Icon }) => (
                  <motion.div
                    key={name}
                    variants={fadeUp}
                    className="flex items-center gap-2.5 px-4 py-2.5 card card-hover"
                  >
                    <Icon className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium text-ink dark:text-ink-dark">{name}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
