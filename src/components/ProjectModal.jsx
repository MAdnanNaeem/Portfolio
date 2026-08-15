import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, ExternalLink, Github, Maximize2 } from 'lucide-react'
import Lightbox from './Lightbox'

export default function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  useEffect(() => {
    closeButtonRef.current?.focus()

    // scrollbar-gutter (index.css) already reserves the scrollbar's space in supporting
    // browsers, so overflow:hidden alone causes no shift there. Only compensate manually
    // as a fallback where scrollbar-gutter isn't supported.
    const supportsStableGutter = CSS.supports('scrollbar-gutter', 'stable')
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (!supportsStableGutter && scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && lightboxIndex === null) onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose, lightboxIndex])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-surface dark:bg-surface-dark border border-border dark:border-border-dark"
      >
        <button
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative`}>
          <div className="absolute inset-0 bg-black/20" />
          <div className="text-center text-white relative z-10 px-4">
            <project.icon className="h-16 w-16 mx-auto mb-2" />
            <h3 className="text-2xl font-heading font-bold">{project.title}</h3>
            <p className="text-sm opacity-90 mt-1">{project.tagline}</p>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="mb-6 text-muted dark:text-muted-dark">{project.description}</p>

          {project.gallery && project.gallery.length > 0 && (
            <div className="mb-6">
              <h4 className="font-semibold mb-3 text-ink dark:text-ink-dark">Screenshots</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {project.gallery.map(({ src, caption }, i) => (
                  <button
                    key={src}
                    onClick={() => setLightboxIndex(i)}
                    className="group relative rounded-lg overflow-hidden border border-border dark:border-border-dark"
                    aria-label={`Expand screenshot${caption ? ': ' + caption : ''}`}
                  >
                    <img
                      src={src}
                      alt={caption || project.title}
                      loading="lazy"
                      className="w-full h-28 sm:h-32 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <Maximize2 className="h-5 w-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mb-6 p-4 rounded-lg bg-surface-hover dark:bg-surface-hover-dark">
            <h4 className="font-semibold mb-3 text-ink dark:text-ink-dark">Work Completed:</h4>
            <ul className="text-sm space-y-2 text-muted dark:text-muted-dark">
              {project.highlights.map((point) => (
                <li key={point} className="flex items-start">
                  <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-green-500 flex-shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="text-sm text-muted dark:text-muted-dark mb-6">
            <span className="font-semibold text-ink dark:text-ink-dark">Key Features: </span>
            {project.keyFeatures}
          </p>

          {(project.links.live || project.links.repo) && (
            <div className="flex gap-3 pt-4 border-t border-border dark:border-border-dark">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-brand-gradient text-white rounded-lg text-sm font-medium"
                >
                  <ExternalLink className="h-4 w-4" /> Live Demo
                </a>
              )}
              {project.links.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 card card-hover text-sm font-medium text-ink dark:text-ink-dark"
                >
                  <Github className="h-4 w-4" /> Source Code
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {lightboxIndex !== null && project.gallery && (
          <Lightbox
            images={project.gallery}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNavigate={setLightboxIndex}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
