import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Heart } from 'lucide-react'
import { config } from '../data/config'

export default function HeroSection() {
  const scrollToTimeline = () => {
    document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-luxury-dark to-luxury-black" />
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            'radial-gradient(ellipse at 20% 50%, rgba(232,180,184,0.15) 0%, transparent 50%)',
            'radial-gradient(ellipse at 80% 50%, rgba(255,214,224,0.15) 0%, transparent 50%)',
            'radial-gradient(ellipse at 50% 80%, rgba(232,180,184,0.15) 0%, transparent 50%)',
            'radial-gradient(ellipse at 20% 50%, rgba(232,180,184,0.15) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.p
          className="mb-6 font-poppins text-sm font-light uppercase tracking-[0.3em] text-rose-gold/80 md:text-base"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          For The Most Beautiful Woman In My Life
        </motion.p>

        <motion.h1
          className="font-playfair text-4xl font-bold leading-tight md:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.6, type: 'spring' }}
        >
          <span className="text-gradient glow-text">Happy Birthday</span>
          <br />
          <span className="text-white">
            {config.herName}{' '}
            <Heart className="inline h-8 w-8 fill-rose-gold text-rose-gold md:h-12 md:w-12" />
          </span>
        </motion.h1>

        <motion.p
          className="mx-auto mt-8 max-w-2xl font-poppins text-base font-light leading-relaxed text-white/70 md:text-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          Today the world celebrates your birthday.
          <br />
          <span className="text-rose-gold-light">I celebrate you.</span>
        </motion.p>

        <motion.button
          onClick={scrollToTimeline}
          className="btn btn-outline group relative mt-12 overflow-hidden backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="absolute inset-0 border border-rose-gold/40 bg-white/5 backdrop-blur-sm transition-colors group-hover:bg-rose-gold/10" />
          <span className="relative text-rose-gold-light">Start The Journey</span>
        </motion.button>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="h-6 w-6 text-rose-gold/50" />
      </motion.div>
    </section>
  )
}
