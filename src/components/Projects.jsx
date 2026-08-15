import { useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Image as ImageIcon } from 'lucide-react'
import { projects } from '../data/projects'
import ProjectModal from './ProjectModal'
import TiltCard from './TiltCard'
import { fadeUp } from '../lib/motionVariants'

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)
  const [filter, setFilter] = useState('All')

  const categories = useMemo(
    () => ['All', ...new Set(projects.map((p) => p.category))],
    []
  )

  const filteredProjects = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  )

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="eyebrow mb-3">04 / Work</p>
          <h2 className="section-heading mb-4">Featured Projects</h2>
          <p className="text-lg max-w-2xl mx-auto text-muted dark:text-muted-dark">
            Selected work showcasing my expertise and technical range
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                filter === cat
                  ? 'bg-brand-gradient text-white'
                  : 'card card-hover text-muted dark:text-muted-dark'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <TiltCard
              key={project.id}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              onClick={() => setActiveProject(project)}
              className="text-left card card-hover overflow-hidden group"
            >
              <div className="h-48 relative overflow-hidden">
                {project.gallery && project.gallery.length > 0 ? (
                  <>
                    <img
                      src={project.gallery[0].src}
                      alt={project.gallery[0].caption || project.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/10" />
                    <div className={`absolute top-3 left-3 w-9 h-9 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center shadow-md`}>
                      <project.icon className="h-4 w-4 text-white" />
                    </div>
                    <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/50 text-white text-xs backdrop-blur-sm">
                      <ImageIcon className="h-3.5 w-3.5" />
                      {project.gallery.length}
                    </div>
                  </>
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${project.gradient} flex items-center justify-center relative`}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    <project.icon className="h-16 w-16 text-white relative z-10 transition-transform group-hover:scale-110" />
                  </div>
                )}
              </div>
              <div className="p-6" style={{ transform: 'translateZ(20px)' }}>
                <h3 className="text-lg font-bold mb-2 text-ink dark:text-ink-dark">{project.title}</h3>
                <p className="text-sm mb-4 text-muted dark:text-muted-dark line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
