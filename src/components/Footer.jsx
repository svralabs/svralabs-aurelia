import { motion } from 'framer-motion'
import { BRAND, FOOTER_LINKS } from '../data/site.js'
import { fadeUpIn } from '../lib/motion.jsx'

export default function Footer() {
  return (
    <footer className="pt-24 pb-12 px-6 md:px-10 max-w-[1536px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
        <div className="lg:col-span-5 flex flex-col gap-8">
          <span
            className="font-display text-3xl tracking-tight"
            style={{ color: 'var(--color-heading)' }}
          >
            {BRAND.name}
          </span>
          <p className="max-w-sm text-sm leading-relaxed opacity-70">
            Receive our seasonal field notes on quiet places and the art of slowing down. No noise, just
            inspiration.
          </p>
          <form className="flex gap-2 max-w-md" onSubmit={(e) => e.preventDefault()}>
            <input
              className="flex-1 bg-white/50 border border-stone-200 rounded-full px-6 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#C1652F]/30 placeholder:text-stone-400 backdrop-blur-sm"
              placeholder="Your email address"
              type="email"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#3B2E22] text-cream px-6 py-3 rounded-full text-sm font-medium"
            >
              Join
            </motion.button>
          </form>
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
          {FOOTER_LINKS.map((group) => (
            <div key={group.heading} className="flex flex-col gap-5">
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">
                {group.heading}
              </span>
              <ul
                className="flex flex-col gap-3 text-sm font-medium"
                style={{ color: 'var(--color-heading)' }}
              >
                {group.links.map((link) => (
                  <li
                    key={link}
                    className="hover:text-[#C1652F] cursor-pointer transition-colors"
                  >
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        variants={fadeUpIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-stone-200 gap-6"
      >
        <span className="text-[10px] uppercase tracking-widest font-medium opacity-40">
          © 2024 {BRAND.name} Travel Group
        </span>
        <div className="flex items-center gap-8">
          <span className="text-[10px] uppercase tracking-widest font-medium opacity-40 hover:opacity-100 cursor-pointer transition-opacity">
            Privacy
          </span>
          <span className="text-[10px] uppercase tracking-widest font-medium opacity-40 hover:opacity-100 cursor-pointer transition-opacity">
            Terms
          </span>
          <span className="text-[10px] uppercase tracking-widest font-medium opacity-40 hover:opacity-100 cursor-pointer transition-opacity">
            Cookies
          </span>
        </div>
      </motion.div>
    </footer>
  )
}
