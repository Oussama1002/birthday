import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, RotateCcw } from 'lucide-react'
import { quizQuestions } from '../data/quiz'
import { useInView } from '../hooks/useAnimations'
import SectionHeader from './SectionHeader'

export default function QuizSection() {
  const [ref, isInView] = useInView({ threshold: 0.1 })
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = quizQuestions[currentQ]

  const handleAnswer = (index) => {
    if (selected !== null) return
    setSelected(index)

    if (index === question.correctAnswer) {
      setFeedback('correct')
      setScore((s) => s + 1)
    } else {
      setFeedback('wrong')
    }
  }

  const nextQuestion = () => {
    if (currentQ < quizQuestions.length - 1) {
      setCurrentQ((q) => q + 1)
      setSelected(null)
      setFeedback(null)
    } else {
      setFinished(true)
    }
  }

  const reset = () => {
    setCurrentQ(0)
    setSelected(null)
    setFeedback(null)
    setScore(0)
    setFinished(false)
  }

  return (
    <section className="section">
      <div className="section-inner section-inner-narrow">
        <SectionHeader
          refProp={ref}
          isInView={isInView}
          eyebrow="Test Your Love"
          title="Love"
          highlight="Quiz"
          className="mb-12"
        />

        <motion.div
          className="glass-strong w-full rounded-3xl p-8 md:p-10"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {!finished ? (
            <>
              <div className="mb-6 flex items-center justify-between">
                <span className="font-poppins text-xs text-rose-gold/60">
                  Question {currentQ + 1} of {quizQuestions.length}
                </span>
                <div className="flex gap-1">
                  {quizQuestions.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 w-6 rounded-full transition-colors ${
                        i <= currentQ ? 'bg-rose-gold' : 'bg-white/10'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="mb-8 text-center font-playfair text-xl text-white md:text-2xl">
                {question.question}
              </h3>

              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={selected !== null}
                    className={`btn-block border transition-all ${
                      selected === null
                        ? 'border-white/10 hover:border-rose-gold/40 hover:bg-rose-gold/5'
                        : index === question.correctAnswer
                          ? 'border-rose-gold bg-rose-gold/10 text-rose-gold-light'
                          : selected === index
                            ? 'border-red-400/40 bg-red-400/5 text-red-300'
                            : 'border-white/5 opacity-50'
                    }`}
                    whileHover={selected === null ? { x: 4 } : {}}
                    whileTap={selected === null ? { scale: 0.98 } : {}}
                  >
                    {option}
                  </motion.button>
                ))}
              </div>

              <AnimatePresence>
                {feedback && (
                  <motion.div
                    className="mt-6 text-center"
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <p className="mb-4 font-playfair text-2xl">
                      {feedback === 'correct' ? (
                        <span className="text-gradient">Correct ❤️</span>
                      ) : (
                        <span className="text-soft-pink">Try Again 😊</span>
                      )}
                    </p>
                    <motion.button
                      onClick={nextQuestion}
                      className="btn btn-outline"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {currentQ < quizQuestions.length - 1 ? 'Next Question' : 'See Results'}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Heart className="mx-auto mb-4 h-12 w-12 fill-rose-gold text-rose-gold" />
              <h3 className="mb-2 font-playfair text-2xl text-gradient">
                Quiz Complete!
              </h3>
              <p className="mb-6 font-poppins text-white/60">
                You got {score} out of {quizQuestions.length} — but you already know I love you
                infinitely more ❤️
              </p>
              <button onClick={reset} className="btn btn-outline">
                <RotateCcw className="h-4 w-4" />
                Play Again
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
