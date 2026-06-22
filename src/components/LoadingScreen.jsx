import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { useTypewriter } from '../hooks/useAnimations'
import { config } from '../data/config'

export default function LoadingScreen({ onEnter }) {
  const [phase, setPhase] = useState(0)
  const [exiting, setExiting] = useState(false)

  const line1 = `Accessing ${config.hisName}'s Heart...`
  const line2 = 'Authorized User Detected ❤️'

  const [text1, done1] = useTypewriter(line1, 60, phase >= 0)
  const [text2, done2] = useTypewriter(line2, 50, phase >= 1)

  useEffect(() => {
    if (done1 && phase === 0) {
      const timer = setTimeout(() => setPhase(1), 800)
      return () => clearTimeout(timer)
    }
  }, [done1, phase])

  const handleEnter = () => {
    setExiting(true)
    setTimeout(() => onEnter(), 1200)
  }

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-luxury-black"
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-rose-gold/5 via-transparent to-soft-pink/5" />

          <motion.div
            className="relative z-10 flex flex-col items-center px-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="mb-8"
            >
              <Sparkles className="h-12 w-12 text-rose-gold" />
            </motion.div>

            <div className="mb-4 min-h-[2rem] font-poppins text-lg text-white/80 md:text-xl">
              {phase === 0 ? (
                <span>
                  {text1}
                  {!done1 && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="ml-1"
                    >
                      |
                    </motion.span>
                  )}
                </span>
              ) : (
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {text2}
                  {!done2 && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="ml-1"
                    >
                      |
                    </motion.span>
                  )}
                </motion.span>
              )}
            </div>

            <AnimatePresence>
              {done2 && (
                <motion.button
                  onClick={handleEnter}
                  className="btn btn-primary btn-lg group relative mt-8 overflow-hidden text-white"
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="btn-primary-bg opacity-90" />
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent shimmer" />
                  <span className="relative flex items-center gap-2">
                    Enter My Birthday Surprise
                    <Heart className="h-4 w-4 fill-white" />
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rose-gold/50 to-transparent"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </motion.div>
      ) : (
        <motion.div
          className="fixed inset-0 z-[200] bg-luxury-black"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />
      )}
    </AnimatePresence>
  )
}
