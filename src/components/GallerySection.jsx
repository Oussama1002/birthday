import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import { galleryImages } from '../data/gallery'
import { useInView } from '../hooks/useAnimations'
import SectionHeader from './SectionHeader'

function GalleryImage({ image, onClick }) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <motion.div
      className="group relative w-full max-w-sm cursor-pointer overflow-hidden rounded-2xl"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onClick={() => onClick(image)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-luxury-dark">
        {!loaded && !error && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-rose-gold/10 to-transparent" />
        )}
        {error ? (
          <div className="flex h-full flex-col items-center justify-center p-4 text-center">
            <ZoomIn className="mb-2 h-8 w-8 text-rose-gold/40" />
            <p className="font-poppins text-xs text-white/40">{image.caption}</p>
          </div>
        ) : (
          <img
            src={image.src}
            alt={image.alt}
            loading="eager"
            className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="text-center font-poppins text-sm text-white/90">{image.caption}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function GallerySection() {
  const [selected, setSelected] = useState(null)
  const [ref, isInView] = useInView({ threshold: 0.1 })

  return (
    <section className="section">
      <div className="section-inner">
        <SectionHeader
          refProp={ref}
          isInView={isInView}
          eyebrow="Memories"
          title="Our"
          highlight="Gallery"
        />

        <div className="grid w-full max-w-4xl grid-cols-1 place-items-center gap-6 sm:grid-cols-2">
          {galleryImages.map((image) => (
            <GalleryImage key={image.id} image={image} onClick={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.button
              className="btn btn-icon absolute right-6 top-6 glass"
              onClick={() => setSelected(null)}
              whileHover={{ scale: 1.1 }}
            >
              <X className="h-6 w-6 text-white" />
            </motion.button>

            <motion.div
              className="relative max-h-[85vh] max-w-4xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selected.src}
                alt={selected.alt}
                className="max-h-[80vh] rounded-2xl object-contain glow-rose"
              />
              <p className="mt-4 text-center font-playfair text-lg text-rose-gold-light">
                {selected.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
