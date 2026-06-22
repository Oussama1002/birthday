import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { reasons } from '../data/reasons'
import { useInView } from '../hooks/useAnimations'
import SectionHeader from './SectionHeader'

function ReasonCard({ reason, index }) {
  return (
    <motion.div
      className="flex h-40 w-full max-w-[220px] flex-col items-center justify-center rounded-2xl border border-rose-gold/20 bg-gradient-to-br from-rose-gold/10 to-soft-pink/5 p-4 md:h-44"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ scale: 1.03 }}
    >
      <Heart className="mb-2 h-6 w-6 shrink-0 fill-rose-gold/30 text-rose-gold" />
      <p className="text-center font-poppins text-sm leading-relaxed text-white/90">
        {reason}
      </p>
    </motion.div>
  )
}

export default function ReasonsSection() {
  const [ref, isInView] = useInView({ threshold: 0.1 })

  return (
    <section className="section">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-rose-gold/5 to-transparent" />

      <div className="section-inner relative">
        <SectionHeader
          refProp={ref}
          isInView={isInView}
          eyebrow="Countless Reasons"
          title="20 Reasons I"
          highlight="Love You"
        />

        <div className="grid w-full max-w-5xl grid-cols-2 place-items-center gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-5">
          {reasons.map((reason, index) => (
            <ReasonCard key={index} reason={reason} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
