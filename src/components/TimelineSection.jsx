import { motion } from 'framer-motion'
import {
  MessageCircle,
  Coffee,
  Heart,
  Laugh,
  Cake,
} from 'lucide-react'
import { timelineEvents } from '../data/timeline'
import { useInView } from '../hooks/useAnimations'
import SectionHeader from './SectionHeader'

const iconMap = {
  MessageCircle,
  Coffee,
  Heart,
  Laugh,
  Cake,
}

function TimelineCard({ event }) {
  const [ref, isInView] = useInView({ threshold: 0.3 })
  const Icon = iconMap[event.icon] || MessageCircle

  return (
    <div ref={ref} className="relative flex w-full max-w-lg flex-col items-center text-center">
      <motion.div
        className="relative z-10 mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-rose-gold/40 bg-luxury-black glow-rose"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
      >
        <Icon className="h-6 w-6 text-rose-gold" />
      </motion.div>

      <motion.span
        className="mb-3 block font-poppins text-sm text-rose-gold/60"
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        {event.date}
      </motion.span>

      <motion.div
        className="w-full"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="glass rounded-2xl p-6 transition-all duration-500 hover:border-rose-gold/40 hover:glow-rose">
          <h3 className="mb-2 font-playfair text-xl font-semibold text-white">
            {event.title}
          </h3>
          <p className="font-poppins text-sm leading-relaxed text-white/60">
            {event.description}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default function TimelineSection() {
  const [ref, isInView] = useInView({ threshold: 0.1 })

  return (
    <section id="timeline" className="section">
      <div className="section-inner section-inner-medium">
        <SectionHeader
          refProp={ref}
          isInView={isInView}
          eyebrow="Our Journey"
          title="Our"
          highlight="Story"
        />

        <div className="relative flex w-full max-w-lg flex-col items-center gap-12 md:gap-16">
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-rose-gold/0 via-rose-gold/30 to-rose-gold/0" />

          {timelineEvents.map((event) => (
            <TimelineCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  )
}
