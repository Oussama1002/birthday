import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView, useTypewriter } from '../hooks/useAnimations'
import { loveLetter } from '../data/content'
import SectionHeader from './SectionHeader'

export default function LetterSection() {
  const [ref, isInView] = useInView({ threshold: 0.3 })
  const [startTyping, setStartTyping] = useState(false)

  const fullText = [
    loveLetter.greeting,
    ...loveLetter.paragraphs,
    loveLetter.closing,
    loveLetter.signature,
  ].join('\n\n')

  const [displayed, done] = useTypewriter(fullText, 25, startTyping)

  useEffect(() => {
    if (isInView && !startTyping) {
      const timer = setTimeout(() => setStartTyping(true), 500)
      return () => clearTimeout(timer)
    }
  }, [isInView, startTyping])

  return (
    <section className="section">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-rose-gold/3 to-transparent" />

      <div className="section-inner section-inner-medium relative">
        <SectionHeader
          refProp={ref}
          isInView={isInView}
          eyebrow="From My Heart"
          title="A Love"
          highlight="Letter"
          className="mb-12"
        />

        <motion.div
          className="glass-strong relative w-full max-w-3xl overflow-hidden rounded-3xl p-8 md:p-12"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="absolute left-8 top-0 h-full w-px bg-rose-gold/10 md:left-12" />

          <div className="relative whitespace-pre-wrap text-center font-playfair text-base leading-[2] text-white/80 md:text-left md:text-lg">
            {startTyping ? (
              <>
                {displayed.split('\n\n').map((paragraph, i) => (
                  <p
                    key={i}
                    className={`mb-6 ${i === 0 ? 'text-xl text-rose-gold-light' : ''} ${
                      i >= loveLetter.paragraphs.length + 1 ? 'text-center md:text-right' : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
                {!done && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="text-rose-gold"
                  >
                    |
                  </motion.span>
                )}
              </>
            ) : (
              <div className="flex items-center justify-center py-12">
                <motion.div
                  className="h-8 w-8 rounded-full border-2 border-rose-gold/30 border-t-rose-gold"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
              </div>
            )}
          </div>

          <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-rose-gold/5 blur-2xl" />
          <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-soft-pink/5 blur-2xl" />
        </motion.div>
      </div>
    </section>
  )
}
