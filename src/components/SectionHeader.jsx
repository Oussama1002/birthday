import { motion } from 'framer-motion'

export default function SectionHeader({
  refProp,
  isInView = true,
  eyebrow,
  title,
  highlight,
  subtitle,
  className = 'mb-16',
}) {
  return (
    <motion.div
      ref={refProp}
      className={`section-header ${className}`}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      <p className="mb-3 font-poppins text-sm uppercase tracking-[0.3em] text-rose-gold/60">
        {eyebrow}
      </p>
      <h2 className="font-playfair text-3xl font-bold text-white md:text-5xl">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-xl font-poppins text-sm text-white/50">{subtitle}</p>
      )}
    </motion.div>
  )
}
