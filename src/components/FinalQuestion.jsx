import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart } from 'lucide-react'
import { farewellMessage } from '../data/content'

export default function FinalQuestion({ visible, onAnswer }) {
  const [answered, setAnswered] = useState(false)
  const [showFarewell, setShowFarewell] = useState(false)

  useEffect(() => {
    if (!visible) {
      setAnswered(false)
      setShowFarewell(false)
    }
  }, [visible])

  useEffect(() => {
    if (!answered) return

    const farewellTimer = setTimeout(() => setShowFarewell(true), 1800)
    const closeTimer = setTimeout(() => onAnswer(), 5000)

    return () => {
      clearTimeout(farewellTimer)
      clearTimeout(closeTimer)
    }
  }, [answered, onAnswer])

  const handleAnswer = () => {
    setAnswered(true)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-6 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="glass-strong w-full max-w-lg rounded-3xl p-8 text-center md:p-12"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            {!answered ? (
              <>
                <Heart className="mx-auto mb-6 h-10 w-10 fill-rose-gold text-rose-gold" />
                <h2 className="mb-8 font-playfair text-2xl text-white md:text-3xl">
                  Will you continue making memories with me?
                </h2>

                <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                  <motion.button
                    onClick={handleAnswer}
                    className="btn btn-primary overflow-hidden text-white"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="btn-primary-bg" />
                    <span className="relative">YES ❤️</span>
                  </motion.button>
                  <motion.button
                    onClick={handleAnswer}
                    className="btn btn-outline"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    ABSOLUTELY YES ❤️
                  </motion.button>
                </div>
              </>
            ) : (
              <div className="min-h-[180px]">
                <AnimatePresence mode="wait">
                  {!showFarewell ? (
                    <motion.div
                      key="best-answer"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 0.5 }}
                      >
                        <Heart className="mx-auto mb-4 h-16 w-16 fill-rose-gold text-rose-gold" />
                      </motion.div>
                      <h2 className="font-playfair text-3xl text-gradient">
                        Best Answer Ever ❤️
                      </h2>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="farewell"
                      initial={{ opacity: 0, y: 30, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                    >
                      <Heart className="mx-auto mb-6 h-12 w-12 fill-rose-gold text-rose-gold" />
                      <p className="mb-3 font-playfair text-2xl text-white/90 md:text-3xl">
                        {farewellMessage.line1}
                      </p>
                      <p className="font-playfair text-3xl text-gradient md:text-4xl">
                        {farewellMessage.line2}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
