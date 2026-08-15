import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ images, index, onClose, onNavigate }) {
  const image = images[index]

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && images.length > 1) onNavigate((index + 1) % images.length)
      if (e.key === 'ArrowLeft' && images.length > 1) onNavigate((index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [index, images.length, onClose, onNavigate])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8 bg-black/90"
      onClick={(e) => { e.stopPropagation(); onClose() }}
      role="dialog"
      aria-modal="true"
      aria-label={image.caption || 'Project screenshot'}
    >
      <button
        onClick={onClose}
        aria-label="Close image"
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
      >
        <X className="h-6 w-6" />
      </button>

      {images.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); onNavigate((index - 1 + images.length) % images.length) }}
            aria-label="Previous image"
            className="absolute left-2 sm:left-6 z-10 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onNavigate((index + 1) % images.length) }}
            aria-label="Next image"
            className="absolute right-2 sm:right-6 z-10 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <motion.div
        key={image.src}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col items-center max-w-5xl w-full"
      >
        <img
          src={image.src}
          alt={image.caption || 'Project screenshot'}
          className="max-h-[75vh] w-auto max-w-full object-contain rounded-lg"
        />
        <div className="flex items-center gap-3 mt-4 text-white/80">
          {image.caption && <p className="text-sm">{image.caption}</p>}
          {images.length > 1 && (
            <span className="text-xs font-mono text-white/50">
              {index + 1} / {images.length}
            </span>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
