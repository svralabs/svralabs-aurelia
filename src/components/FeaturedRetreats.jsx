import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { RETREATS } from '../data/site.js'
import { MotionSection, fadeUpIn, stagger } from '../lib/motion.jsx'

export default function FeaturedRetreats() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-10 max-w-[1536px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="max-w-2xl">
          <span
            className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-4 block"
            style={{ color: 'var(--color-accent)' }}
          >
            Curated Sanctuaries
          </span>
          <motion.h2
            variants={fadeUpIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight"
            style={{ color: 'var(--color-heading)' }}
          >
            Exceptional stays for the intentional traveler
          </motion.h2>
        </div>
        <div className="flex items-center gap-4 group cursor-pointer">
          <span
            className="text-sm font-medium border-b border-stone-300 pb-1"
            style={{ color: 'var(--color-heading)' }}
          >
            Explore all retreats
          </span>
          <ArrowRight
            className="w-5 h-5 transition-transform group-hover:translate-x-1"
            style={{ color: 'var(--color-heading)' }}
          />
        </div>
      </div>

      <MotionSection className="grid grid-cols-1 md:grid-cols-3 gap-8" variants={stagger}>
        {RETREATS.map((retreat) => (
          <motion.div
            key={retreat.title}
            variants={fadeUpIn}
            whileHover={{ y: -4 }}
            className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-xl shadow-stone-200/50"
          >
            <img
              alt={retreat.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              src={retreat.image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div
                className="p-6 rounded-[2rem] backdrop-blur-xl border border-white/20 flex flex-col gap-2"
                style={{ backgroundColor: 'var(--color-card-glass-strong)' }}
              >
                <span
                  className="text-[10px] uppercase tracking-widest font-semibold"
                  style={{ color: 'var(--color-accent)' }}
                >
                  {retreat.tag}
                </span>
                <h3 className="font-display text-2xl text-[#3B2E22]">{retreat.title}</h3>
                <p className="text-xs leading-relaxed text-[#3B2E22]/70">{retreat.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </MotionSection>
    </section>
  )
}
