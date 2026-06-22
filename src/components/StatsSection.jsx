import { motion } from 'framer-motion'
import { useInView, useCounter } from '../hooks/useAnimations'
import { config } from '../data/config'
import SectionHeader from './SectionHeader'

function StatCard({ icon, label, value, delay }) {
  const [ref, isInView] = useInView({ threshold: 0.5 })
  const count = useCounter(value, 2500, isInView)

  return (
    <motion.div
      ref={ref}
      className="glass w-full max-w-[220px] rounded-2xl p-8 text-center transition-all duration-500 hover:glow-rose"
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay, type: 'spring' }}
    >
      <div className="mb-4 text-4xl">{icon}</div>
      <motion.p
        className="mb-2 font-playfair text-4xl font-bold text-gradient md:text-5xl"
        key={count}
      >
        {count.toLocaleString()}+
      </motion.p>
      <p className="font-poppins text-sm uppercase tracking-wider text-white/50">{label}</p>
    </motion.div>
  )
}

export default function StatsSection() {
  const [ref, isInView] = useInView({ threshold: 0.1 })

  const stats = [
    { icon: '❤️', label: 'Days Together', value: config.daysTogether },
    { icon: '💬', label: 'Messages', value: config.messagesCount },
    { icon: '😊', label: 'Smiles', value: config.smilesCount },
    { icon: '🌎', label: 'Happy Moments', value: config.happyMoments },
  ]

  return (
    <section className="section">
      <div className="absolute inset-0 bg-gradient-to-b from-rose-gold/5 via-transparent to-rose-gold/5" />

      <div className="section-inner relative">
        <SectionHeader
          refProp={ref}
          isInView={isInView}
          eyebrow="By The Numbers"
          title="Love"
          highlight="Statistics"
        />

        <div className="grid w-full max-w-4xl grid-cols-2 place-items-center gap-4 md:grid-cols-4 md:gap-6">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              icon={stat.icon}
              label={stat.label}
              value={stat.value}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
