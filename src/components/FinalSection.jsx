import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { finalMessage } from '../data/content'
import { coupleImage } from '../data/gallery'
import { useInView } from '../hooks/useAnimations'

export default function FinalSection({ onFinalClick }) {
  const [ref, isInView] = useInView({ threshold: 0.3 })

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden py-24">
      <div className="absolute inset-0">
        <img
          src={coupleImage}
          alt="Us together"
          className="h-full w-full object-cover opacity-30"
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/80 to-luxury-black/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          {finalMessage.lines.map((line, index) => (
            <motion.p
              key={index}
              className={`font-playfair leading-relaxed ${
                index === finalMessage.lines.length - 1
                  ? 'mt-8 text-3xl font-bold text-gradient md:text-5xl'
                  : 'text-xl text-white/80 md:text-2xl lg:text-3xl'
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.6 }}
            >
              {line}
            </motion.p>
          ))}

          <motion.button
            onClick={onFinalClick}
            className="btn btn-primary btn-lg group relative mt-16 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: finalMessage.lines.length * 0.6 + 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="btn-primary-bg" />
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent shimmer" />
            <span className="relative flex items-center justify-center gap-2 text-white">
              One Last Click
              <Sparkles className="h-5 w-5" />
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
