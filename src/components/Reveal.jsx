import { motion } from 'framer-motion'
import { fadeUp } from '../utils/animations'

export function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ eyebrow, title, highlight, description }) {
  return (
    <Reveal className="mb-14 text-center md:mb-16">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary dark:text-blue-400">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
        {title}{' '}
        <span className="text-primary dark:text-blue-400">{highlight}</span>
      </h2>

      <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-gradient-to-r from-primary to-accent" />

      {description && (
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400">
          {description}
        </p>
      )}
    </Reveal>
  )
}
