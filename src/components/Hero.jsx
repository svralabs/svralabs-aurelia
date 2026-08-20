import { motion } from 'framer-motion'
import { Sun, Compass, ArrowUpRight, ChevronRight } from 'lucide-react'
import { MotionSection, fadeScaleIn, fadeIn, fadeUpIn, fadeRightIn } from '../lib/motion.jsx'

const HERO_IMAGES = {
  journey:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDUv7ebbxz3t91wDdvFLxTOS3mad1tCsHzgfSkVnOVr8bYRtWx8tMRCWsYTo03rua9Tam_Fd41D2fWa0GEYgFf_jMUK4MGC60HsxetwCM25mvoU_-EhW-tkDoKPH21fCz8izV272mUOQsFdX87mwCQrtH0ufHCni8JKq_htmXc2_mXFyruPPoXhJhfxkARPGidBj107R2JebeId05mbFIUh6ZBWJBpbY4ykmNkAT2-aiknOQejP8f4kmA',
  horizon:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCBsm7b71tZRzWIUp2xy0NhtDDdTUr7GS0ZX6qMpcTY9CKlM6QfReYUmdgsLWokl6G8XX3GgDxyLLmPI5fAXiwe5O9J7Vqbvpqz4D4YZVgJU4BowE33UAPMcz-pqgA7qxCWnvac4owYXk9Q2aYyvZG3pA74kr9OCSkBOQKTs-fAV7j36WwcB0R7LUcFQ5MAnEOshFATEtPSzbU0XBrG20JT0J3n5Orsn-JUcjpjvqLqqF6WBG4rNpvTUw',
}

export default function Hero({ variant = 'journey', navbar }) {
  const bgImage = HERO_IMAGES[variant] || HERO_IMAGES.journey

  return (
    <div className="w-full h-screen flex items-center justify-center p-3 md:p-5">
      <section className="relative w-full max-w-[1536px] h-full rounded-[1.5rem] md:rounded-[3rem] overflow-hidden flex flex-col items-center group shadow-2xl shadow-stone-400/20">
        {/* Background */}
        <img
          alt="Golden sand dunes at sunset representing a slow desert escape"
          className="absolute inset-0 w-full h-full object-cover object-center z-0 scale-105 group-hover:scale-100 transition-transform duration-[3s] ease-out"
          src={bgImage}
        />
        {/* Overlay */}
        <div
          className="absolute inset-0 z-[5]"
          style={{
            background:
              'linear-gradient(180deg, rgba(59,38,20,0.2) 0%, rgba(40,24,12,0.1) 50%, rgba(30,17,8,0.55) 100%)',
          }}
        />

        <div className="relative z-10 w-full h-full flex flex-col items-center">
          {/* Nav */}
          {navbar}

          {/* Hero Text */}
          <div className="w-full flex flex-col items-center pt-16 md:pt-24 px-6 text-center max-w-4xl">
            <motion.div
              variants={fadeUpIn}
              initial="hidden"
              animate="show"
              className="flex items-center gap-2 px-4 py-2 rounded-full mb-6 w-fit"
              style={{
                backgroundColor: 'rgba(255,249,240,0.15)',
                backdropFilter: 'blur(12px)',
                border: '1px solid var(--color-border)',
              }}
            >
              <Sun className="w-4 h-4 text-cream" />
              <span className="text-[11px] uppercase tracking-widest font-medium text-cream">
                Handpicked desert stays
              </span>
            </motion.div>

            <motion.h1
              variants={fadeScaleIn}
              initial="hidden"
              animate="show"
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[88px] mb-6 tracking-tight leading-[1.02] text-cream"
            >
              Where the horizon
              <br className="hidden sm:block" /> slows down
            </motion.h1>

            <motion.p
              variants={fadeIn}
              initial="hidden"
              animate="show"
              className="text-base md:text-lg leading-relaxed max-w-xl text-cream/80 font-light"
            >
              Private camps, dune retreats and quiet journeys across the world's most striking
              deserts — planned around your pace, not a schedule.
            </motion.p>
          </div>

          {/* Stats Card */}
          <motion.div
            variants={fadeRightIn}
            initial="hidden"
            animate="show"
            className="absolute bottom-32 left-6 right-auto md:right-8 md:left-auto md:bottom-8 lg:bottom-12 lg:right-12 p-5 md:p-6 rounded-[1.8rem] flex flex-col gap-4 min-w-[180px] w-fit"
            style={{
              backgroundColor: 'var(--color-card-glass)',
              backdropFilter: 'blur(24px)',
              border: '1px solid var(--color-border)',
            }}
          >
            <div className="flex flex-col">
              <span className="font-display text-3xl md:text-4xl text-cream">27</span>
              <span className="text-[11px] uppercase tracking-[0.15em] text-cream/70 font-medium">
                Camps Worldwide
              </span>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center rounded-full pl-2 pr-5 py-2 gap-3 self-start"
              style={{ backgroundColor: 'rgba(255,249,240,0.95)', color: 'var(--color-heading)' }}
            >
              <div className="p-1.5 rounded-full flex items-center justify-center bg-clay/10">
                <Compass className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider">View map</span>
            </motion.button>
          </motion.div>

          {/* Bottom-Left Notch */}
          <motion.div
            variants={fadeUpIn}
            initial="hidden"
            animate="show"
            className="absolute bottom-0 left-0 p-5 pt-8 pr-10 md:p-8 md:pt-10 md:pr-16 rounded-tr-[2.5rem] md:rounded-tr-[4rem] flex items-center gap-5 md:gap-8"
            style={{ backgroundColor: 'var(--color-bg)' }}
          >
            {/* SVG curve masks */}
            <div className="absolute -top-[2.5rem] md:-top-[4rem] left-0 w-[2.5rem] md:w-[4rem] h-[2.5rem] md:h-[4rem] pointer-events-none">
              <svg fill="none" height="100%" viewBox="0 0 64 64" width="100%" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 64V0C0 35.3462 28.6538 64 64 64H0Z" fill="#F5F1E8" />
              </svg>
            </div>
            <div className="absolute bottom-0 -right-[2.5rem] md:-right-[4rem] w-[2.5rem] md:w-[4rem] h-[2.5rem] md:h-[4rem] pointer-events-none">
              <svg fill="none" height="100%" viewBox="0 0 64 64" width="100%" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 64H64C28.6538 64 0 35.3462 0 0V64Z" fill="#F5F1E8" />
              </svg>
            </div>

            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center bg-clay/5 border border-clay/10">
              <ArrowUpRight className="w-6 h-6" style={{ color: 'var(--color-accent)' }} />
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-medium" style={{ color: 'var(--color-heading)' }}>
                Journal
              </span>
              <div
                className="flex items-center gap-1.5 cursor-pointer group/link"
                style={{ color: 'var(--color-gold)' }}
              >
                <span className="text-xs md:text-sm font-medium">Read the field notes</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
