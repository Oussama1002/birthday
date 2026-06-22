import { useState, useCallback, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, X } from 'lucide-react'
import LoadingScreen from './components/LoadingScreen'
import HeroSection from './components/HeroSection'
import FloatingHearts from './components/FloatingHearts'
import Confetti from './components/Confetti'
import FinalQuestion from './components/FinalQuestion'
import { secretMessage } from './data/content'

const TimelineSection = lazy(() => import('./components/TimelineSection'))
const ReasonsSection = lazy(() => import('./components/ReasonsSection'))
const GallerySection = lazy(() => import('./components/GallerySection'))
const StatsSection = lazy(() => import('./components/StatsSection'))
const QuizSection = lazy(() => import('./components/QuizSection'))
const LetterSection = lazy(() => import('./components/LetterSection'))
const FinalSection = lazy(() => import('./components/FinalSection'))

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-24">
      <motion.div
        className="h-8 w-8 rounded-full border-2 border-rose-gold/30 border-t-rose-gold"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

function SecretHeart({ onClick }) {
  return (
    <motion.button
      onClick={onClick}
      className="btn btn-icon fixed bottom-6 left-6 z-40 !p-3 opacity-[0.08] transition-opacity hover:opacity-40"
      whileHover={{ scale: 1.3 }}
      aria-label="Hidden heart"
    >
      <Heart className="h-4 w-4 fill-rose-gold text-rose-gold" />
    </motion.button>
  )
}

function SecretModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-6 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="glass-strong relative w-full max-w-md rounded-3xl p-8 text-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="btn btn-icon absolute right-4 top-4 !p-2 text-white/40 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <Heart className="mx-auto mb-4 h-10 w-10 fill-rose-gold text-rose-gold" />
            <h3 className="mb-4 font-playfair text-xl text-gradient">{secretMessage.title}</h3>
            <p className="font-poppins text-sm leading-relaxed text-white/70">{secretMessage.body}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  const [entered, setEntered] = useState(false)
  const [showFinalQuestion, setShowFinalQuestion] = useState(false)
  const [confetti, setConfetti] = useState(false)
  const [secretOpen, setSecretOpen] = useState(false)

  const handleEnter = () => {
    setEntered(true)
  }

  const handleFinalClick = () => {
    setConfetti(true)
    setTimeout(() => setShowFinalQuestion(true), 1000)
  }

  const handleAnswer = useCallback(() => {
    setConfetti(true)
    setTimeout(() => {
      setShowFinalQuestion(false)
    }, 1500)
  }, [])

  return (
    <>
      {!entered && <LoadingScreen onEnter={handleEnter} />}

      <AnimatePresence>
        {entered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            <FloatingHearts count={12} />
            <Confetti active={confetti} />
            <SecretHeart onClick={() => setSecretOpen(true)} />
            <SecretModal open={secretOpen} onClose={() => setSecretOpen(false)} />

            <HeroSection />

            <Suspense fallback={<SectionLoader />}>
              <TimelineSection />
              <ReasonsSection />
              <GallerySection />
              <StatsSection />
              <QuizSection />
              <LetterSection />
              <FinalSection onFinalClick={handleFinalClick} />
            </Suspense>

            <FinalQuestion
              visible={showFinalQuestion}
              onAnswer={handleAnswer}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
