import { motion } from 'framer-motion'
import { fadeUpIn } from '../lib/motion.jsx'

export default function Philosophy() {
  return (
    <section className="bg-stone-50 py-32 px-6 md:px-10 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        <motion.div
          variants={fadeUpIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="w-12 h-[1px] mb-12"
          style={{ backgroundColor: 'var(--color-accent)' }}
        />
        <motion.h2
          variants={fadeUpIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="font-display text-3xl md:text-5xl lg:text-6xl leading-tight mb-16"
          style={{ color: 'var(--color-heading)' }}
        >
          "The desert is a place of <span style={{ color: 'var(--color-accent)' }}>subtraction</span>,
          where everything that is not essential falls away until only the{' '}
          <span className="italic">horizon</span> remains."
        </motion.h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left max-w-3xl mx-auto">
        <motion.p
          variants={fadeUpIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-base md:text-lg leading-relaxed opacity-80"
        >
          At Aurelia, we believe travel shouldn't be about the number of destinations visited, but the
          depth of the presence found. We curate journeys that prioritize stillness over schedules and
          connection over checklists.
        </motion.p>
        <motion.p
          variants={fadeUpIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-base md:text-lg leading-relaxed opacity-80"
        >
          Our philosophy of <span className="font-semibold" style={{ color: 'var(--color-accent)' }}>slow travel</span> invites
          you to linger. To watch the light change across a dune for three hours. To listen to the silence
          of a desert night. To truly arrive.
        </motion.p>
      </div>
    </section>
  )
}
